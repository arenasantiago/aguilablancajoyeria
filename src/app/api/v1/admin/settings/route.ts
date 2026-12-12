import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { getPublicStoreSettings } from "@/lib/settings";

const ALLOWED_KEYS = [
  "tax_regime",
  "shipping_config",
  "warranty_policy",
  "whatsapp_config",
  "welcome_coupon_config",
] as const;

const patchSettingSchema = z.object({
  key: z.enum(ALLOWED_KEYS),
  value: z.record(z.unknown()),
});

export async function GET() {
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;

  const settings = await getPublicStoreSettings();
  return NextResponse.json({ settings });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = patchSettingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Clave o formato de configuración inválido." } },
        { status: 400 }
      );
    }

    await prisma.storeSetting.upsert({
      where: { key: parsed.data.key },
      update: { value: JSON.stringify(parsed.data.value) },
      create: {
        key: parsed.data.key,
        value: JSON.stringify(parsed.data.value),
      },
    });

    await prisma.auditLog.create({
      data: {
        actorUserId: auth.session.userId,
        actorRole: auth.session.role,
        action: "SETTING_UPDATED",
        resourceType: "StoreSetting",
        resourceId: parsed.data.key,
      },
    });

    const settings = await getPublicStoreSettings();
    return NextResponse.json({ settings });
  } catch (err) {
    console.error("[PATCH /api/v1/admin/settings]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error actualizando configuración." } },
      { status: 500 }
    );
  }
}
