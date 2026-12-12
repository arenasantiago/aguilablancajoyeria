import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { hashForAudit, normalizeColombianPhone } from "@/lib/format";
import { getPublicStoreSettings } from "@/lib/settings";

const leadSchema = z.object({
  email: z.string().trim().email("Ingresa un correo electrónico válido."),
  phone: z.string().trim().optional(),
  fullName: z.string().trim().max(100).optional(),
  purpose: z
    .enum(["WELCOME_COUPON", "NEWSLETTER", "BACK_IN_STOCK"])
    .default("WELCOME_COUPON"),
  source: z
    .enum(["POPUP_WELCOME", "FOOTER", "PDP_BACK_IN_STOCK"])
    .default("POPUP_WELCOME"),
  variantSku: z.string().trim().max(50).optional(),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message:
        "Debes aceptar expresamente la Política de Tratamiento de Datos (Ley 1581 de 2012).",
    }),
  }),
  policyVersion: z.string().trim().default("2026-v1"),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(req, {
    namespace: "lead-welcome",
    limit: 10,
    windowMs: 10 * 60 * 1000,
  });
  if (!rl.allowed) return rl.response;

  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0]?.message || "Datos inválidos.",
            details: parsed.error.issues,
          },
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const settings = await getPublicStoreSettings();
    const couponCode =
      data.purpose === "WELCOME_COUPON" && settings.welcomeCouponConfig.enabled
        ? settings.welcomeCouponConfig.code
        : null;

    await prisma.leadConsent.create({
      data: {
        email: data.email.toLowerCase(),
        phone: data.phone ? normalizeColombianPhone(data.phone) : null,
        fullName: data.fullName || null,
        purpose: data.purpose,
        policyVersion: data.policyVersion,
        granted: true,
        source: data.source,
        couponCode,
        variantSku: data.variantSku || null,
        ipHash: hashForAudit(getClientIp(req)),
      },
    });

    return NextResponse.json(
      {
        registered: true,
        couponCode,
        discountPercent: couponCode
          ? settings.welcomeCouponConfig.discountPercent
          : null,
        message: couponCode
          ? `Gracias por registrarte. Usa el código ${couponCode} en tu primera compra.`
          : "Registro guardado con tu consentimiento Ley 1581.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/v1/leads/welcome-coupon]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "No se pudo registrar el consentimiento." } },
      { status: 500 }
    );
  }
}
