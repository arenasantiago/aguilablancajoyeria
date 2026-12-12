import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const validateCouponSchema = z.object({
  code: z.string().trim().min(2).max(40),
  subtotalCop: z.number().int().nonnegative(),
  customerEmail: z.string().trim().email().optional(),
  documentNumber: z.string().trim().optional(),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(req, {
    namespace: "coupon-validate",
    limit: 15,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) return rl.response;

  try {
    const body = await req.json();
    const parsed = validateCouponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Datos de cupón inválidos." } },
        { status: 400 }
      );
    }

    const code = parsed.data.code.toUpperCase();
    const coupon = await prisma.coupon.findUnique({ where: { code } });
    const now = new Date();

    if (!coupon || !coupon.isActive) {
      return NextResponse.json(
        { valid: false, message: "El código de cupón no existe o no está activo." },
        { status: 404 }
      );
    }

    if (coupon.startsAt && coupon.startsAt > now) {
      return NextResponse.json(
        { valid: false, message: "Este cupón aún no se encuentra vigente." },
        { status: 400 }
      );
    }

    if (coupon.endsAt && coupon.endsAt < now) {
      return NextResponse.json(
        { valid: false, message: "Este cupón ha expirado." },
        { status: 400 }
      );
    }

    if (coupon.maxUsesTotal !== null && coupon.usedCount >= coupon.maxUsesTotal) {
      return NextResponse.json(
        { valid: false, message: "Este cupón alcanzó su límite máximo de usos." },
        { status: 400 }
      );
    }

    if (parsed.data.subtotalCop < coupon.minOrderCop) {
      return NextResponse.json(
        {
          valid: false,
          message: `El pedido mínimo para usar ${coupon.code} es de $${coupon.minOrderCop.toLocaleString("es-CO")} COP.`,
        },
        { status: 400 }
      );
    }

    if (coupon.onePerCustomer && (parsed.data.customerEmail || parsed.data.documentNumber)) {
      const prior = await prisma.order.findFirst({
        where: {
          couponCode: coupon.code,
          status: { not: "CANCELLED" },
          OR: [
            ...(parsed.data.customerEmail
              ? [{ customerEmail: parsed.data.customerEmail.toLowerCase() }]
              : []),
            ...(parsed.data.documentNumber
              ? [{ documentNumber: parsed.data.documentNumber }]
              : []),
          ],
        },
      });
      if (prior) {
        return NextResponse.json(
          {
            valid: false,
            message: "Este cupón ya fue utilizado anteriormente por este cliente.",
          },
          { status: 400 }
        );
      }
    }

    let discountCop = 0;
    let freeShipping = false;
    if (coupon.type === "PERCENTAGE") {
      discountCop = Math.round((parsed.data.subtotalCop * coupon.value) / 100);
    } else if (coupon.type === "FIXED_COP") {
      discountCop = Math.min(parsed.data.subtotalCop, coupon.value);
    } else if (coupon.type === "FREE_SHIPPING") {
      freeShipping = true;
    }

    return NextResponse.json({
      valid: true,
      coupon: {
        code: coupon.code,
        type: coupon.type,
        value: coupon.value,
        description: coupon.description,
        discountCop,
        freeShipping,
      },
    });
  } catch (err) {
    console.error("[POST /api/v1/coupons/validate]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error validando cupón." } },
      { status: 500 }
    );
  }
}
