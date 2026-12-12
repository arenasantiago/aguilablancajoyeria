import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const createCouponSchema = z.object({
  code: z.string().trim().min(3).max(40),
  description: z.string().trim().max(240).optional().nullable(),
  type: z.enum(["PERCENTAGE", "FIXED_COP", "FREE_SHIPPING"]),
  value: z.number().int().nonnegative(),
  minOrderCop: z.number().int().nonnegative().default(0),
  maxUsesTotal: z.number().int().positive().optional().nullable(),
  onePerCustomer: z.boolean().default(true),
  isWelcomeCoupon: z.boolean().default(false),
  startsAt: z.string().datetime().optional().nullable(),
  endsAt: z.string().datetime().optional().nullable(),
  isActive: z.boolean().default(true),
});

const patchCouponSchema = z.object({
  id: z.string().min(1),
  description: z.string().trim().max(240).optional().nullable(),
  value: z.number().int().nonnegative().optional(),
  minOrderCop: z.number().int().nonnegative().optional(),
  maxUsesTotal: z.number().int().positive().nullable().optional(),
  isActive: z.boolean().optional(),
});

export async function GET() {
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;

  const coupons = await prisma.coupon.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ coupons });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = createCouponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Datos de cupón inválidos." } },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const coupon = await prisma.coupon.create({
      data: {
        code: d.code.toUpperCase(),
        description: d.description ?? null,
        type: d.type,
        value: d.value,
        minOrderCop: d.minOrderCop,
        maxUsesTotal: d.maxUsesTotal ?? null,
        onePerCustomer: d.onePerCustomer,
        isWelcomeCoupon: d.isWelcomeCoupon,
        startsAt: d.startsAt ? new Date(d.startsAt) : null,
        endsAt: d.endsAt ? new Date(d.endsAt) : null,
        isActive: d.isActive,
      },
    });

    await prisma.auditLog.create({
      data: {
        actorUserId: auth.session.userId,
        actorRole: auth.session.role,
        action: "COUPON_CREATED",
        resourceType: "Coupon",
        resourceId: coupon.id,
        details: JSON.stringify({ code: coupon.code, type: coupon.type }),
      },
    });

    return NextResponse.json({ coupon }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/v1/admin/coupons]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error creando cupón (verifica código único)." } },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = patchCouponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Datos inválidos." } },
        { status: 400 }
      );
    }

    const { id, ...fields } = parsed.data;
    const coupon = await prisma.coupon.update({
      where: { id },
      data: fields,
    });

    await prisma.auditLog.create({
      data: {
        actorUserId: auth.session.userId,
        actorRole: auth.session.role,
        action: "COUPON_UPDATED",
        resourceType: "Coupon",
        resourceId: coupon.id,
        details: JSON.stringify(fields),
      },
    });

    return NextResponse.json({ coupon });
  } catch (err) {
    console.error("[PATCH /api/v1/admin/coupons]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error actualizando cupón." } },
      { status: 500 }
    );
  }
}
