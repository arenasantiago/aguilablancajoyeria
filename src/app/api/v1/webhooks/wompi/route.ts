import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import {
  verifyWompiWebhookSignature,
  type WompiWebhookBody,
} from "@/lib/payments/wompi";
import { sendWhatsAppTemplate } from "@/lib/whatsapp/cloud-api";
import { formatCop } from "@/lib/format";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    let body: WompiWebhookBody;
    try {
      body = JSON.parse(rawBody) as WompiWebhookBody;
    } catch {
      return NextResponse.json(
        { error: { code: "INVALID_JSON", message: "Payload JSON inválido." } },
        { status: 400 }
      );
    }

    const headerChecksum = req.headers.get("x-event-checksum");
    const signatureValid = verifyWompiWebhookSignature(body, headerChecksum);

    if (!signatureValid) {
      return NextResponse.json(
        {
          error: {
            code: "INVALID_SIGNATURE",
            message: "Firma criptográfica de webhook Wompi inválida.",
          },
        },
        { status: 401 }
      );
    }

    const txData = body.data?.transaction;
    if (!txData?.id || !txData?.reference) {
      return NextResponse.json({ received: true, ignored: true });
    }

    const externalEventId = `${body.event}:${txData.id}:${txData.status}:${body.timestamp || 0}`;
    const payloadHash = crypto.createHash("sha256").update(rawBody).digest("hex");

    // Idempotencia estricta: evitar reprocesar un evento ya registrado
    const existingEvent = await prisma.webhookEvent.findUnique({
      where: {
        provider_externalEventId: {
          provider: "WOMPI",
          externalEventId,
        },
      },
    });

    if (existingEvent) {
      return NextResponse.json({ received: true, duplicate: true });
    }

    const webhookRecord = await prisma.webhookEvent.create({
      data: {
        provider: "WOMPI",
        externalEventId,
        eventType: body.event || "transaction.updated",
        signatureValid: true,
        payloadHash,
        processingStatus: "RECEIVED",
      },
    });

    const paymentTx = await prisma.paymentTransaction.findUnique({
      where: { reference: txData.reference },
      include: {
        order: {
          include: {
            reservations: { where: { status: "ACTIVE" } },
          },
        },
      },
    });

    if (!paymentTx) {
      await prisma.webhookEvent.update({
        where: { id: webhookRecord.id },
        data: {
          processingStatus: "IGNORED",
          errorMessage: `Referencia ${txData.reference} no encontrada`,
          processedAt: new Date(),
        },
      });
      return NextResponse.json({ received: true, ignored: true });
    }

    const normalizedStatus = txData.status.toUpperCase();

    await prisma.$transaction(async (tx) => {
      await tx.paymentTransaction.update({
        where: { id: paymentTx.id },
        data: {
          providerTxId: txData.id,
          paymentMethod: txData.payment_method_type || paymentTx.paymentMethod,
          status: normalizedStatus,
          statusMessage: txData.status_message || null,
          sanitizedMetadata: JSON.stringify({
            currency: txData.currency,
            amountInCents: txData.amount_in_cents,
            event: body.event,
          }),
        },
      });

      if (normalizedStatus === "APPROVED" && paymentTx.order.paymentStatus !== "APPROVED") {
        await tx.order.update({
          where: { id: paymentTx.orderId },
          data: {
            status: "PAID",
            paymentStatus: "APPROVED",
          },
        });

        for (const resv of paymentTx.order.reservations) {
          const updatedVariant = await tx.productVariant.update({
            where: { id: resv.variantId },
            data: {
              stock: { decrement: resv.quantity },
              reservedStock: { decrement: resv.quantity },
            },
          });

          await tx.stockReservation.update({
            where: { id: resv.id },
            data: { status: "CONFIRMED" },
          });

          await tx.inventoryMovement.create({
            data: {
              variantId: resv.variantId,
              delta: -resv.quantity,
              stockAfter: updatedVariant.stock,
              reason: "ONLINE_SALE",
              orderId: paymentTx.orderId,
              note: `Venta aprobada Wompi (${txData.id})`,
            },
          });
        }
      } else if (
        ["DECLINED", "VOIDED", "ERROR"].includes(normalizedStatus) &&
        paymentTx.order.paymentStatus === "PENDING"
      ) {
        await tx.order.update({
          where: { id: paymentTx.orderId },
          data: {
            status: "CANCELLED",
            paymentStatus: normalizedStatus,
          },
        });

        for (const resv of paymentTx.order.reservations) {
          await tx.productVariant.update({
            where: { id: resv.variantId },
            data: { reservedStock: { decrement: resv.quantity } },
          });
          await tx.stockReservation.update({
            where: { id: resv.id },
            data: { status: "RELEASED" },
          });
        }
      }

      await tx.webhookEvent.update({
        where: { id: webhookRecord.id },
        data: { processingStatus: "PROCESSED", processedAt: new Date() },
      });
    });

    // Si el pago fue aprobado y WhatsApp Cloud API está configurado, enviar plantilla transaccional
    if (normalizedStatus === "APPROVED") {
      const siteUrl =
        process.env.NEXT_PUBLIC_SITE_URL || "https://aguilablancajoyeria.store";
      await sendWhatsAppTemplate({
        toPhone: paymentTx.order.customerPhone,
        templateName: "ab_pedido_confirmado_v1",
        bodyParameters: [
          paymentTx.order.customerName,
          paymentTx.order.orderNumber,
          formatCop(paymentTx.order.totalCop),
          `${siteUrl}/rastrear-pedido?orderNumber=${paymentTx.order.orderNumber}`,
        ],
      }).catch((e) => console.error("[WhatsApp template confirm error]", e));
    }

    return NextResponse.json({ received: true, processed: true });
  } catch (err) {
    console.error("[POST /api/v1/webhooks/wompi]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error procesando webhook Wompi." } },
      { status: 500 }
    );
  }
}
