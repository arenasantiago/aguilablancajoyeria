import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { buildCarrierTrackingUrl } from "@/lib/colombia-geo";
import {
  buildWhatsAppConsultLink,
  sendWhatsAppTemplate,
} from "@/lib/whatsapp/cloud-api";

const updateOrderSchema = z.object({
  status: z
    .enum([
      "PENDING_PAYMENT",
      "PAID",
      "IN_PREPARATION",
      "DISPATCHED",
      "DELIVERED",
      "CANCELLED",
      "REFUNDED",
      "EXCHANGE_IN_PROGRESS",
    ])
    .optional(),
  shippingStatus: z
    .enum(["PENDING_DISPATCH", "DISPATCHED", "IN_TRANSIT", "DELIVERED", "ISSUE"])
    .optional(),
  carrier: z.string().trim().max(80).optional().nullable(),
  trackingNumber: z.string().trim().max(80).optional().nullable(),
  trackingUrl: z.string().trim().url().optional().nullable().or(z.literal("")),
  internalNotes: z.string().trim().max(1000).optional().nullable(),
  notifyWhatsApp: z.boolean().optional().default(true),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin(["SUPER_ADMIN", "ORDER_OPERATOR"]);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0]?.message || "Datos de pedido inválidos.",
          },
        },
        { status: 400 }
      );
    }

    const existing = await prisma.order.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Pedido no encontrado." } },
        { status: 404 }
      );
    }

    const data = parsed.data;

    // Validar que no se despache un pedido sin pago aprobado ni sin guía
    const nextStatus = data.status ?? existing.status;
    const nextCarrier =
      data.carrier !== undefined ? data.carrier : existing.carrier;
    const nextTrackingNumber =
      data.trackingNumber !== undefined
        ? data.trackingNumber
        : existing.trackingNumber;

    if (
      ["IN_PREPARATION", "DISPATCHED", "DELIVERED"].includes(nextStatus) &&
      existing.paymentStatus !== "APPROVED"
    ) {
      return NextResponse.json(
        {
          error: {
            code: "PAYMENT_NOT_APPROVED",
            message:
              "No se puede preparar o despachar un pedido sin pago aprobado.",
          },
        },
        { status: 400 }
      );
    }

    if (nextStatus === "DISPATCHED" && (!nextCarrier || !nextTrackingNumber)) {
      return NextResponse.json(
        {
          error: {
            code: "TRACKING_REQUIRED",
            message:
              "Debes ingresar la transportadora y el número de guía para marcar el pedido como despachado.",
          },
        },
        { status: 400 }
      );
    }

    const computedTrackingUrl =
      data.trackingUrl && data.trackingUrl.length > 0
        ? data.trackingUrl
        : buildCarrierTrackingUrl(nextCarrier, nextTrackingNumber) ||
          existing.trackingUrl;

    const nextShippingStatus =
      data.shippingStatus ??
      (nextStatus === "DISPATCHED"
        ? "DISPATCHED"
        : nextStatus === "DELIVERED"
        ? "DELIVERED"
        : existing.shippingStatus);

    const updated = await prisma.$transaction(async (tx) => {
      const order = await tx.order.update({
        where: { id },
        data: {
          status: nextStatus,
          shippingStatus: nextShippingStatus,
          carrier: nextCarrier,
          trackingNumber: nextTrackingNumber,
          trackingUrl: computedTrackingUrl,
          internalNotes:
            data.internalNotes !== undefined
              ? data.internalNotes
              : existing.internalNotes,
          dispatchedAt:
            nextStatus === "DISPATCHED" && !existing.dispatchedAt
              ? new Date()
              : existing.dispatchedAt,
          deliveredAt:
            nextStatus === "DELIVERED" && !existing.deliveredAt
              ? new Date()
              : existing.deliveredAt,
        },
        include: { items: true, payments: true },
      });

      await tx.auditLog.create({
        data: {
          actorUserId: auth.session.userId,
          actorRole: auth.session.role,
          action: "ORDER_UPDATED",
          resourceType: "Order",
          resourceId: order.id,
          details: JSON.stringify({
            fromStatus: existing.status,
            toStatus: order.status,
            carrier: order.carrier,
            trackingNumber: order.trackingNumber,
          }),
        },
      });

      return order;
    });

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://aguilablancajoyeria.store";
    const trackPageUrl = `${siteUrl}/rastrear-pedido?orderNumber=${updated.orderNumber}`;

    let whatsappResult: { sent: boolean; wamid?: string; reason?: string } | null =
      null;
    if (
      data.notifyWhatsApp &&
      nextStatus === "DISPATCHED" &&
      updated.carrier &&
      updated.trackingNumber
    ) {
      whatsappResult = await sendWhatsAppTemplate({
        toPhone: updated.customerPhone,
        templateName: "ab_pedido_despachado_v1",
        bodyParameters: [
          updated.customerName,
          updated.orderNumber,
          updated.carrier,
          updated.trackingNumber,
          updated.trackingUrl || trackPageUrl,
        ],
      }).catch((e) => ({ sent: false, reason: String(e) }));
    }

    const manualWhatsAppMessage = updated.trackingNumber
      ? `Hola ${updated.customerName}, tu pedido ${updated.orderNumber} de Águila Blanca Joyería fue despachado por ${updated.carrier}. Número de guía: ${updated.trackingNumber}. Rastrea tu envío aquí: ${updated.trackingUrl || trackPageUrl}`
      : `Hola ${updated.customerName}, te escribimos de Águila Blanca Joyería respecto a tu pedido ${updated.orderNumber}.`;

    return NextResponse.json({
      order: updated,
      whatsapp: {
        cloudApiResult: whatsappResult,
        manualNotifyUrl: buildWhatsAppConsultLink({
          businessNumber: updated.customerPhone,
          message: manualWhatsAppMessage,
        }),
      },
    });
  } catch (err) {
    console.error("[PATCH /api/v1/admin/orders/[id]]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error actualizando pedido." } },
      { status: 500 }
    );
  }
}
