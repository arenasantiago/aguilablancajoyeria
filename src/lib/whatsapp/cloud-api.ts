import crypto from "crypto";

/**
 * Cliente oficial Meta WhatsApp Business Cloud API + generador de enlaces wa.me.
 * - Verifica firma HMAC-SHA256 (X-Hub-Signature-256) en webhooks entrantes.
 * - Solo envía plantillas por Cloud API si WHATSAPP_PHONE_NUMBER_ID y WHATSAPP_ACCESS_TOKEN están configurados.
 */

export function isWhatsAppCloudConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_PHONE_NUMBER_ID && process.env.WHATSAPP_ACCESS_TOKEN
  );
}

export function buildWhatsAppConsultLink(params: {
  businessNumber?: string;
  message: string;
}): string {
  const cleanNumber = (
    params.businessNumber ||
    process.env.WHATSAPP_BUSINESS_NUMBER ||
    "573000000000"
  ).replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(params.message)}`;
}

export function verifyMetaWhatsAppSignature(
  rawBody: string,
  signatureHeader: string | null,
  appSecretOverride?: string
): boolean {
  const appSecret = appSecretOverride ?? process.env.WHATSAPP_APP_SECRET;
  if (!appSecret || !signatureHeader) return false;

  const expected = `sha256=${crypto
    .createHmac("sha256", appSecret)
    .update(rawBody, "utf8")
    .digest("hex")}`;

  const a = Buffer.from(signatureHeader, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export interface SendTemplateResult {
  sent: boolean;
  wamid?: string;
  reason?: string;
}

export async function sendWhatsAppTemplate(params: {
  toPhone: string;
  templateName: string;
  languageCode?: string;
  bodyParameters: string[];
}): Promise<SendTemplateResult> {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const apiVersion = process.env.WHATSAPP_API_VERSION || "v21.0";

  if (!phoneNumberId || !accessToken) {
    return {
      sent: false,
      reason:
        "WhatsApp Cloud API no configurado; usar enlace manual wa.me desde el panel.",
    };
  }

  const recipient = params.toPhone.replace(/\D/g, "");
  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: recipient,
      type: "template",
      template: {
        name: params.templateName,
        language: { code: params.languageCode || "es_CO" },
        components: [
          {
            type: "body",
            parameters: params.bodyParameters.map((text) => ({
              type: "text",
              text,
            })),
          },
        ],
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "Error desconocido");
    return { sent: false, reason: `Meta API ${res.status}: ${errText}` };
  }

  const data = (await res.json()) as { messages?: Array<{ id: string }> };
  return { sent: true, wamid: data.messages?.[0]?.id };
}
