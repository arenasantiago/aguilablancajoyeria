import crypto from "crypto";

/**
 * Adaptador real de pagos Wompi Colombia (PSE, Nequi, Tarjetas, Botón Bancolombia).
 * - Nunca hardcodea secretos ni simula transacciones aprobadas.
 * - Firma de integridad SHA-256: reference + amountInCents + currency + integritySecret.
 * - Verificación de webhooks mediante checksum SHA-256 con comparación timingSafeEqual.
 */

export interface WompiCheckoutParams {
  reference: string;
  amountCop: number;
  customerEmail: string;
  redirectUrl: string;
}

export interface WompiCheckoutPayload {
  configured: boolean;
  provider: "WOMPI";
  publicKey: string | null;
  reference: string;
  amountInCents: number;
  currency: "COP";
  integritySignature: string | null;
  checkoutUrl: string | null;
  redirectUrl: string;
  supportedMethods: string[];
  message?: string;
}

export function isWompiConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY &&
      process.env.WOMPI_INTEGRITY_SECRET
  );
}

/**
 * Genera la firma de integridad oficial de Wompi:
 * SHA256("<reference><amount_in_cents><currency><integrity_secret>")
 */
export function generateWompiIntegritySignature(
  reference: string,
  amountInCents: number,
  currency: "COP",
  integritySecret: string
): string {
  const concatenated = `${reference}${amountInCents}${currency}${integritySecret}`;
  return crypto.createHash("sha256").update(concatenated).digest("hex");
}

export function buildWompiCheckoutPayload(
  params: WompiCheckoutParams
): WompiCheckoutPayload {
  const amountInCents = Math.round(params.amountCop) * 100;
  const publicKey = process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY || "";
  const integritySecret = process.env.WOMPI_INTEGRITY_SECRET || "";
  const baseCheckoutUrl =
    process.env.WOMPI_CHECKOUT_URL || "https://checkout.wompi.co/p/";

  if (!publicKey || !integritySecret) {
    return {
      configured: false,
      provider: "WOMPI",
      publicKey: null,
      reference: params.reference,
      amountInCents,
      currency: "COP",
      integritySignature: null,
      checkoutUrl: null,
      redirectUrl: params.redirectUrl,
      supportedMethods: ["PSE", "NEQUI", "CARD", "BANCOLOMBIA_TRANSFER"],
      message:
        "Credenciales de Wompi pendientes de configuración en variables de entorno (.env).",
    };
  }

  const integritySignature = generateWompiIntegritySignature(
    params.reference,
    amountInCents,
    "COP",
    integritySecret
  );

  const url = new URL(baseCheckoutUrl);
  url.searchParams.set("public-key", publicKey);
  url.searchParams.set("currency", "COP");
  url.searchParams.set("amount-in-cents", String(amountInCents));
  url.searchParams.set("reference", params.reference);
  url.searchParams.set("signature:integrity", integritySignature);
  url.searchParams.set("redirect-url", params.redirectUrl);
  url.searchParams.set("customer-data:email", params.customerEmail);

  return {
    configured: true,
    provider: "WOMPI",
    publicKey,
    reference: params.reference,
    amountInCents,
    currency: "COP",
    integritySignature,
    checkoutUrl: url.toString(),
    redirectUrl: params.redirectUrl,
    supportedMethods: ["PSE", "NEQUI", "CARD", "BANCOLOMBIA_TRANSFER"],
  };
}

export interface WompiWebhookBody {
  event: string;
  data: {
    transaction?: {
      id: string;
      reference: string;
      status: "APPROVED" | "DECLINED" | "VOIDED" | "ERROR" | "PENDING" | string;
      amount_in_cents: number;
      currency: string;
      payment_method_type?: string;
      status_message?: string | null;
    };
  };
  signature?: {
    checksum?: string;
    properties?: string[];
  };
  timestamp?: number;
  sent_at?: string;
}

function getNestedValue(obj: unknown, path: string): string {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return "";
    }
  }
  return current === null || current === undefined ? "" : String(current);
}

/**
 * Verifica el checksum criptográfico oficial de webhooks de Wompi.
 * Concatena los valores de `signature.properties` + `timestamp` + `WOMPI_EVENTS_SECRET`
 * y compara el SHA-256 en tiempo constante.
 */
export function verifyWompiWebhookSignature(
  body: WompiWebhookBody,
  headerChecksum?: string | null,
  eventsSecretOverride?: string
): boolean {
  const secret = eventsSecretOverride ?? process.env.WOMPI_EVENTS_SECRET;
  if (!secret) return false;

  const providedChecksum = (
    headerChecksum ||
    body.signature?.checksum ||
    ""
  ).toLowerCase();
  const properties = body.signature?.properties;
  const timestamp = body.timestamp;

  if (!providedChecksum || !Array.isArray(properties) || !timestamp) {
    return false;
  }

  const values = properties.map((prop) => getNestedValue(body.data, prop));
  const rawString = `${values.join("")}${timestamp}${secret}`;
  const expectedChecksum = crypto
    .createHash("sha256")
    .update(rawString)
    .digest("hex")
    .toLowerCase();

  const a = Buffer.from(providedChecksum, "utf8");
  const b = Buffer.from(expectedChecksum, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function fetchWompiTransactionStatus(
  providerTxId: string
): Promise<{ status: string; reference?: string; paymentMethod?: string } | null> {
  const apiUrl = process.env.WOMPI_API_URL || "https://sandbox.wompi.co/v1";
  const privateKey = process.env.WOMPI_PRIVATE_KEY;
  if (!privateKey) return null;

  const res = await fetch(`${apiUrl}/transactions/${encodeURIComponent(providerTxId)}`, {
    headers: {
      Authorization: `Bearer ${privateKey}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const json = (await res.json()) as {
    data?: {
      status?: string;
      reference?: string;
      payment_method_type?: string;
    };
  };

  if (!json.data?.status) return null;
  return {
    status: json.data.status,
    reference: json.data.reference,
    paymentMethod: json.data.payment_method_type,
  };
}
