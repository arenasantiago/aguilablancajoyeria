import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { calculateOrderTotalsCop } from "@/lib/tax";
import { calculateShippingCop } from "@/lib/colombia-geo";
import { getPublicStoreSettings } from "@/lib/settings";
import {
  generateOrderNumber,
  hashForAudit,
  normalizeColombianPhone,
} from "@/lib/format";
import { buildWompiCheckoutPayload } from "@/lib/payments/wompi";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, "El carrito está vacío."),
  customer: z.object({
    fullName: z.string().trim().min(3, "Ingresa tu nombre completo.").max(120),
    email: z.string().trim().email("Correo electrónico inválido."),
    phone: z.string().trim().min(7, "Número celular inválido.").max(20),
    documentType: z.enum(["CC", "CE", "NIT", "PAS"]),
    documentNumber: z.string().trim().min(5, "Documento inválido.").max(30),
    companyName: z.string().trim().max(120).optional().nullable(),
    companyNit: z.string().trim().max(30).optional().nullable(),
  }),
  shipping: z.object({
    department: z.string().trim().min(2),
    city: z.string().trim().min(2),
    addressLine: z.string().trim().min(5, "Ingresa una dirección válida.").max(180),
    addressComplement: z.string().trim().max(120).optional().nullable(),
    neighborhood: z.string().trim().min(2, "Ingresa el barrio.").max(100),
    recipientName: z.string().trim().max(120).optional().nullable(),
    recipientPhone: z.string().trim().max(20).optional().nullable(),
  }),
  gift: z
    .object({
      isGift: z.boolean().default(false),
      giftMessage: z.string().trim().max(200).optional().nullable(),
      hidePriceOnReceipt: z.boolean().default(false),
    })
    .optional(),
  couponCode: z.string().trim().max(40).optional().nullable(),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message:
        "Debes aceptar la Política de Tratamiento de Datos (Ley 1581 de 2012) para continuar.",
    }),
  }),
  marketingOptIn: z.boolean().optional().default(false),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(req, {
    namespace: "checkout-create",
    limit: 8,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) return rl.response;

  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0]?.message || "Datos de checkout inválidos.",
            details: parsed.error.issues,
          },
        },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const settings = await getPublicStoreSettings();
    const customerEmail = input.customer.email.toLowerCase();
    const customerPhone = normalizeColombianPhone(input.customer.phone);

    // Consolidar cantidades por variantId (evitar duplicados en el array)
    const qtyByVariant = new Map<string, number>();
    for (const item of input.items) {
      qtyByVariant.set(
        item.variantId,
        (qtyByVariant.get(item.variantId) || 0) + item.quantity
      );
    }
    const variantIds = Array.from(qtyByVariant.keys());

    // Liberar reservas vencidas antes de validar disponibilidad
    const now = new Date();
    const expiredReservations = await prisma.stockReservation.findMany({
      where: { status: "ACTIVE", expiresAt: { lte: now } },
    });
    if (expiredReservations.length > 0) {
      await prisma.$transaction(async (tx) => {
        for (const resv of expiredReservations) {
          await tx.stockReservation.update({
            where: { id: resv.id },
            data: { status: "EXPIRED" },
          });
          await tx.productVariant.update({
            where: { id: resv.variantId },
            data: { reservedStock: { decrement: resv.quantity } },
          });
        }
      });
    }

    // Consultar variantes desde DB (precios SIEMPRE calculados en backend)
    const variants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds }, isActive: true },
      include: { product: { select: { name: true, status: true } } },
    });

    if (variants.length !== variantIds.length) {
      return NextResponse.json(
        {
          error: {
            code: "VARIANT_NOT_FOUND",
            message: "Una o más piezas seleccionadas ya no están disponibles.",
          },
        },
        { status: 400 }
      );
    }

    let itemsGrossCop = 0;
    const insufficient: Array<{ variantId: string; sku: string; available: number }> = [];

    for (const v of variants) {
      if (v.product.status !== "PUBLISHED") {
        return NextResponse.json(
          {
            error: {
              code: "PRODUCT_UNAVAILABLE",
              message: `La pieza ${v.product.name} no está disponible actualmente.`,
            },
          },
          { status: 400 }
        );
      }
      const requested = qtyByVariant.get(v.id) || 0;
      const available = Math.max(0, v.stock - v.reservedStock);
      if (requested > available) {
        insufficient.push({ variantId: v.id, sku: v.sku, available });
      }
      itemsGrossCop += v.priceCop * requested;
    }

    if (insufficient.length > 0) {
      return NextResponse.json(
        {
          error: {
            code: "INSUFFICIENT_STOCK",
            message: "Stock insuficiente para una o más variantes.",
            details: insufficient,
          },
        },
        { status: 409 }
      );
    }

    // Validar cupón en servidor si fue enviado
    let discountCop = 0;
    let appliedCouponCode: string | null = null;
    let couponFreeShipping = false;

    if (input.couponCode && input.couponCode.trim().length > 0) {
      const code = input.couponCode.trim().toUpperCase();
      const coupon = await prisma.coupon.findUnique({ where: { code } });
      if (
        !coupon ||
        !coupon.isActive ||
        (coupon.startsAt && coupon.startsAt > now) ||
        (coupon.endsAt && coupon.endsAt < now) ||
        (coupon.maxUsesTotal !== null && coupon.usedCount >= coupon.maxUsesTotal) ||
        itemsGrossCop < coupon.minOrderCop
      ) {
        return NextResponse.json(
          {
            error: {
              code: "INVALID_COUPON",
              message: "El cupón ingresado no es válido o no cumple el monto mínimo.",
            },
          },
          { status: 400 }
        );
      }

      if (coupon.onePerCustomer) {
        const prior = await prisma.order.findFirst({
          where: {
            couponCode: coupon.code,
            status: { not: "CANCELLED" },
            OR: [
              { customerEmail },
              { documentNumber: input.customer.documentNumber },
            ],
          },
        });
        if (prior) {
          return NextResponse.json(
            {
              error: {
                code: "COUPON_ALREADY_USED",
                message: "Este cupón ya fue utilizado anteriormente.",
              },
            },
            { status: 400 }
          );
        }
      }

      appliedCouponCode = coupon.code;
      if (coupon.type === "PERCENTAGE") {
        discountCop = Math.round((itemsGrossCop * coupon.value) / 100);
      } else if (coupon.type === "FIXED_COP") {
        discountCop = Math.min(itemsGrossCop, coupon.value);
      } else if (coupon.type === "FREE_SHIPPING") {
        couponFreeShipping = true;
      }
    }

    const netBeforeShipping = Math.max(0, itemsGrossCop - discountCop);
    const shippingCalc = calculateShippingCop(
      input.shipping.department,
      input.shipping.city,
      netBeforeShipping,
      settings.shippingConfig
    );
    const finalShippingCop = couponFreeShipping ? 0 : shippingCalc.shippingCop;

    const totals = calculateOrderTotalsCop({
      itemsGrossCop,
      discountCop,
      shippingCop: finalShippingCop,
    });

    const orderNumber = generateOrderNumber();
    const paymentReference = `${orderNumber}-WMP`;
    const reservationExpiresAt = new Date(now.getTime() + 15 * 60 * 1000);

    // Transacción atómica: crear orden, ítems, reservas de stock y transacción de pago
    const createdOrder = await prisma.$transaction(async (tx) => {
      // Incrementar stock reservado por cada variante
      for (const v of variants) {
        const qty = qtyByVariant.get(v.id) || 0;
        const fresh = await tx.productVariant.findUniqueOrThrow({
          where: { id: v.id },
        });
        if (fresh.stock - fresh.reservedStock < qty) {
          throw new Error("CONCURRENT_STOCK_CONFLICT");
        }
        await tx.productVariant.update({
          where: { id: v.id },
          data: { reservedStock: { increment: qty } },
        });
      }

      const order = await tx.order.create({
        data: {
          orderNumber,
          customerName: input.customer.fullName,
          customerEmail,
          customerPhone,
          documentType: input.customer.documentType,
          documentNumber: input.customer.documentNumber,
          companyName: input.customer.companyName || null,
          companyNit: input.customer.companyNit || null,
          department: input.shipping.department,
          city: input.shipping.city,
          addressLine: input.shipping.addressLine,
          addressComplement: input.shipping.addressComplement || null,
          neighborhood: input.shipping.neighborhood,
          recipientName: input.shipping.recipientName || input.customer.fullName,
          recipientPhone: input.shipping.recipientPhone
            ? normalizeColombianPhone(input.shipping.recipientPhone)
            : customerPhone,
          isGift: input.gift?.isGift ?? false,
          giftMessage: input.gift?.giftMessage || null,
          hidePriceOnReceipt: input.gift?.hidePriceOnReceipt ?? false,
          couponCode: appliedCouponCode,
          subtotalBaseCop: totals.subtotalBaseCop,
          ivaCop: totals.ivaCop,
          shippingCop: totals.shippingCop,
          discountCop: totals.discountCop,
          totalCop: totals.totalCop,
          status: "PENDING_PAYMENT",
          paymentStatus: "PENDING",
          shippingStatus: "PENDING_DISPATCH",
          consentAccepted: true,
          consentVersion: "2026-v1",
          items: {
            create: variants.map((v) => {
              const qty = qtyByVariant.get(v.id) || 1;
              return {
                variantId: v.id,
                sku: v.sku,
                productName: v.product.name,
                silverPurity: v.silverPurity,
                sizeOrLength: v.sizeOrLength,
                quantity: qty,
                unitPriceCop: v.priceCop,
                lineTotalCop: v.priceCop * qty,
              };
            }),
          },
          reservations: {
            create: variants.map((v) => ({
              variantId: v.id,
              quantity: qtyByVariant.get(v.id) || 1,
              status: "ACTIVE",
              expiresAt: reservationExpiresAt,
            })),
          },
          payments: {
            create: {
              provider: "WOMPI",
              reference: paymentReference,
              amountCop: totals.totalCop,
              status: "PENDING",
            },
          },
        },
        include: { items: true },
      });

      if (appliedCouponCode) {
        await tx.coupon.update({
          where: { code: appliedCouponCode },
          data: { usedCount: { increment: 1 } },
        });
      }

      // Registro auditable de consentimiento Ley 1581
      await tx.leadConsent.create({
        data: {
          email: customerEmail,
          phone: customerPhone,
          fullName: input.customer.fullName,
          purpose: "CHECKOUT_DATA_PROCESSING",
          policyVersion: "2026-v1",
          granted: true,
          source: "CHECKOUT",
          ipHash: hashForAudit(getClientIp(req)),
        },
      });

      if (input.marketingOptIn) {
        await tx.leadConsent.create({
          data: {
            email: customerEmail,
            phone: customerPhone,
            fullName: input.customer.fullName,
            purpose: "NEWSLETTER",
            policyVersion: "2026-v1",
            granted: true,
            source: "CHECKOUT",
            ipHash: hashForAudit(getClientIp(req)),
          },
        });
      }

      return order;
    });

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://aguilablancajoyeria.store";
    const redirectUrl = `${siteUrl}/confirmacion?order=${encodeURIComponent(
      createdOrder.orderNumber
    )}`;

    const wompi = buildWompiCheckoutPayload({
      reference: paymentReference,
      amountCop: createdOrder.totalCop,
      customerEmail,
      redirectUrl,
    });

    return NextResponse.json(
      {
        order: {
          id: createdOrder.id,
          orderNumber: createdOrder.orderNumber,
          status: createdOrder.status,
          paymentStatus: createdOrder.paymentStatus,
          reservationExpiresAt: reservationExpiresAt.toISOString(),
          totals: {
            subtotalBaseCop: createdOrder.subtotalBaseCop,
            ivaCop: createdOrder.ivaCop,
            discountCop: createdOrder.discountCop,
            shippingCop: createdOrder.shippingCop,
            totalCop: createdOrder.totalCop,
          },
          items: createdOrder.items,
        },
        payment: wompi,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "CONCURRENT_STOCK_CONFLICT") {
      return NextResponse.json(
        {
          error: {
            code: "INSUFFICIENT_STOCK",
            message:
              "Otra compra reservó las últimas unidades de esta pieza. Actualiza tu carrito.",
          },
        },
        { status: 409 }
      );
    }
    console.error("[POST /api/v1/checkout]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error procesando el checkout." } },
      { status: 500 }
    );
  }
}
