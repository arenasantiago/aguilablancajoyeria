import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { verifyMetaWhatsAppSignature } from "@/lib/whatsapp/cloud-api";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");
  const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode === "subscribe" && token && expectedToken && token === expectedToken) {
    return new NextResponse(challenge || "", { status: 200 });
  }

  return NextResponse.json(
    { error: { code: "FORBIDDEN", message: "Verificación de webhook WhatsApp rechazada." } },
    { status: 403 }
  );
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-hub-signature-256");

    if (!verifyMetaWhatsAppSignature(rawBody, signature)) {
      return NextResponse.json(
        { error: { code: "INVALID_SIGNATURE", message: "Firma HMAC-SHA256 inválida." } },
        { status: 401 }
      );
    }

    const payloadHash = crypto.createHash("sha256").update(rawBody).digest("hex");
    const body = JSON.parse(rawBody) as {
      entry?: Array<{
        id?: string;
        changes?: Array<{
          value?: {
            messages?: Array<{
              id: string;
              from: string;
              text?: { body?: string };
            }>;
          };
        }>;
      }>;
    };

    const messages =
      body.entry?.flatMap((e) =>
        e.changes?.flatMap((c) => c.value?.messages || []) || []
      ) || [];

    for (const msg of messages) {
      const existing = await prisma.webhookEvent.findUnique({
        where: {
          provider_externalEventId: {
            provider: "WHATSAPP_META",
            externalEventId: msg.id,
          },
        },
      });
      if (existing) continue;

      await prisma.webhookEvent.create({
        data: {
          provider: "WHATSAPP_META",
          externalEventId: msg.id,
          eventType: "message.inbound",
          signatureValid: true,
          payloadHash,
          processingStatus: "PROCESSED",
          processedAt: new Date(),
        },
      });

      // Cumplimiento Ley 1581: revocación inmediata de marketing ante STOP / BAJA
      const textBody = (msg.text?.body || "").trim().toUpperCase();
      if (["STOP", "BAJA", "NO MAS", "NO MÁS", "CANCELAR"].includes(textBody)) {
        await prisma.leadConsent.create({
          data: {
            email: `whatsapp-${msg.from}@optout.local`,
            phone: `+${msg.from}`,
            purpose: "NEWSLETTER",
            policyVersion: "2026-v1",
            granted: false,
            source: "FOOTER",
          },
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("[POST /api/v1/webhooks/whatsapp]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error procesando webhook WhatsApp." } },
      { status: 500 }
    );
  }
}
