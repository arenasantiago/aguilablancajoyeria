import { prisma } from "@/lib/prisma";
import type { ShippingConfig } from "@/lib/colombia-geo";

export interface PublicStoreSettings {
  taxRegime: {
    regime: string;
    ivaRate: number;
    label: string;
  };
  shippingConfig: ShippingConfig & {
    estimatedDaysPrincipal: string;
    estimatedDaysIntermediate: string;
    dispatchCity: string;
  };
  warrantyPolicy: {
    enabled: boolean;
    durationDays: number;
    summary: string;
  };
  whatsappConfig: {
    businessNumber: string;
    defaultGreeting: string;
    cloudApiEnabled: boolean;
  };
  welcomeCouponConfig: {
    enabled: boolean;
    code: string;
    discountPercent: number;
    policyVersion: string;
  };
}

const DEFAULTS: PublicStoreSettings = {
  taxRegime: {
    regime: "IVA_INCLUDED_19",
    ivaRate: 0.19,
    label: "Precios en COP con IVA incluido (19%)",
  },
  shippingConfig: {
    principalCityRateCop: 14000,
    intermediateCityRateCop: 18000,
    specialZoneRateCop: 24000,
    freeShippingThresholdCop: 200000,
    estimatedDaysPrincipal: "2 a 4 días hábiles",
    estimatedDaysIntermediate: "3 a 6 días hábiles",
    dispatchCity: "Colombia",
  },
  warrantyPolicy: {
    enabled: true,
    durationDays: 90,
    summary:
      "Garantía de autenticidad en plata ley 925 y 950 y 90 días por defectos de fabricación. Derecho de Retracto (5 días hábiles, Ley 1480 de 2011).",
  },
  whatsappConfig: {
    businessNumber: process.env.WHATSAPP_BUSINESS_NUMBER || "573000000000",
    defaultGreeting:
      "Hola Águila Blanca Joyería, quisiera asesoría sobre sus piezas en plata ley 925 y 950.",
    cloudApiEnabled: Boolean(
      process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_ACCESS_TOKEN
    ),
  },
  welcomeCouponConfig: {
    enabled: true,
    code: "BIENVENIDA",
    discountPercent: 10,
    policyVersion: "2026-v1",
  },
};

function safeParse<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export async function getPublicStoreSettings(): Promise<PublicStoreSettings> {
  const rows = await prisma.storeSetting.findMany();
  const map = new Map(rows.map((r) => [r.key, r.value]));

  return {
    taxRegime: safeParse(map.get("tax_regime"), DEFAULTS.taxRegime),
    shippingConfig: safeParse(
      map.get("shipping_config"),
      DEFAULTS.shippingConfig
    ),
    warrantyPolicy: safeParse(
      map.get("warranty_policy"),
      DEFAULTS.warrantyPolicy
    ),
    whatsappConfig: safeParse(
      map.get("whatsapp_config"),
      DEFAULTS.whatsappConfig
    ),
    welcomeCouponConfig: safeParse(
      map.get("welcome_coupon_config"),
      DEFAULTS.welcomeCouponConfig
    ),
  };
}
