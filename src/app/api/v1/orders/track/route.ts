import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

/**
 * Rastreo público de pedidos protegido contra enumeración:
 * Requiere orderNumber + email (o últimos 4 dígitos del celular).
 * Nunca expone dirección exacta ni número de documento.
 */
export async function GET(req: NextRequest) {
  const rl = checkRateLimit(req, {
    namespace: "order-track",
    limit: 12,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) return rl.response;

  try {
    const { searchParams } = new URL(req.url);
    const orderNumber = searchParams.get("orderNumber")?.trim().toUpperCase();
    const verification = searchParams.get("verification")?.trim().toLowerCase();

    if (!orderNumber || !verification) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message:
              "Debes ingresar el número de pedido y tu correo electrónico (o últimos 4 dígitos de tu celular).",
          },
        },
        { status: 400 }
      );
    }

    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: {
          select: {
            sku: true,
            productName: true,
            silverPurity: true,
            sizeOrLength: true,
            quantity: true,
            lineTotalCop: true,
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        {
          error: {
            code: "ORDER_NOT_FOUND",
            message: "No encontramos un pedido con los datos suministrados.",
          },
        },
        { status: 404 }
      );
    }

    const emailMatch = order.customerEmail.toLowerCase() === verification;
    const phoneDigits = order.customerPhone.replace(/\D/g, "");
    const last4Match =
      verification.length === 4 && phoneDigits.endsWith(verification);

    if (!emailMatch && !last4Match) {
      return NextResponse.json(
        {
          error: {
            code: "ORDER_NOT_FOUND",
            message: "No encontramos un pedido con los datos suministrados.",
          },
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      order: {
        orderNumber: order.orderNumber,
        status: order.status,
        paymentStatus: order.paymentStatus,
        shippingStatus: order.shippingStatus,
        city: order.city,
        department: order.department,
        carrier: order.carrier,
        trackingNumber: order.trackingNumber,
        trackingUrl: order.trackingUrl,
        dispatchedAt: order.dispatchedAt,
        deliveredAt: order.deliveredAt,
        subtotalBaseCop: order.subtotalBaseCop,
        ivaCop: order.ivaCop,
        shippingCop: order.shippingCop,
        discountCop: order.discountCop,
        totalCop: order.totalCop,
        createdAt: order.createdAt,
        items: order.items,
      },
    });
  } catch (err) {
    console.error("[GET /api/v1/orders/track]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error consultando el pedido." } },
      { status: 500 }
    );
  }
}
