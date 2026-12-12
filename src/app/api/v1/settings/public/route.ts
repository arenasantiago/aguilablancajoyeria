import { NextResponse } from "next/server";
import { getPublicStoreSettings } from "@/lib/settings";
import { COLOMBIA_DEPARTMENTS } from "@/lib/colombia-geo";
import { isWompiConfigured } from "@/lib/payments/wompi";

export async function GET() {
  try {
    const settings = await getPublicStoreSettings();
    return NextResponse.json({
      settings,
      payments: {
        provider: "WOMPI",
        configured: isWompiConfigured(),
        methods: ["PSE", "NEQUI", "CARD", "BANCOLOMBIA_TRANSFER"],
      },
      colombiaDepartments: COLOMBIA_DEPARTMENTS,
    });
  } catch (err) {
    console.error("[GET /api/v1/settings/public]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error leyendo configuración." } },
      { status: 500 }
    );
  }
}
