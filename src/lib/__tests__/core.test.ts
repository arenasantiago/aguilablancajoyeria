import { describe, it, expect } from "vitest";
import crypto from "crypto";
import { breakdownIvaIncludedCop, calculateOrderTotalsCop } from "../tax";
import {
  generateWompiIntegritySignature,
  verifyWompiWebhookSignature,
} from "../payments/wompi";
import { verifyMetaWhatsAppSignature } from "../whatsapp/cloud-api";

describe("Motor fiscal IVA 19% Colombia (COP)", () => {
  it("desglosa correctamente base gravable + IVA 19% manteniendo suma exacta", () => {
    const res = breakdownIvaIncludedCop(119000);
    expect(res.subtotalBaseCop).toBe(100000);
    expect(res.ivaCop).toBe(19000);
    expect(res.subtotalBaseCop + res.ivaCop).toBe(119000);
  });

  it("calcula totales de pedido con descuento y envío sin negativos", () => {
    const totals = calculateOrderTotalsCop({
      itemsGrossCop: 200000,
      discountCop: 20000,
      shippingCop: 14000,
    });
    expect(totals.netMerchandiseCop).toBe(180000);
    expect(totals.subtotalBaseCop + totals.ivaCop).toBe(180000);
    expect(totals.totalCop).toBe(194000);
  });
});

describe("Seguridad Wompi (firma integridad y webhook checksum)", () => {
  it("genera firma de integridad SHA-256 oficial", () => {
    const sig = generateWompiIntegritySignature(
      "AB-2026-001",
      18500000,
      "COP",
      "test_secret"
    );
    const expected = crypto
      .createHash("sha256")
      .update("AB-2026-00118500000COPtest_secret")
      .digest("hex");
    expect(sig).toBe(expected);
  });

  it("valida checksum de webhook correcto y rechaza alterado", () => {
    const secret = "events_secret_test";
    const ts = 1733700000;
    const raw = `tx-123APPROVED18500000${ts}${secret}`;
    const checksum = crypto.createHash("sha256").update(raw).digest("hex");

    const body = {
      event: "transaction.updated",
      data: {
        transaction: {
          id: "tx-123",
          reference: "AB-2026-001-WMP",
          status: "APPROVED",
          amount_in_cents: 18500000,
          currency: "COP",
        },
      },
      signature: {
        properties: [
          "transaction.id",
          "transaction.status",
          "transaction.amount_in_cents",
        ],
        checksum,
      },
      timestamp: ts,
    };

    expect(verifyWompiWebhookSignature(body, checksum, secret)).toBe(true);
    expect(verifyWompiWebhookSignature(body, "0000badchecksum", secret)).toBe(
      false
    );
  });
});

describe("Seguridad Meta WhatsApp Webhook (HMAC-SHA256)", () => {
  it("verifica X-Hub-Signature-256 válida y rechaza alterada", () => {
    const appSecret = "meta_app_secret_test";
    const rawBody = JSON.stringify({ object: "whatsapp_business_account" });
    const sig = `sha256=${crypto
      .createHmac("sha256", appSecret)
      .update(rawBody)
      .digest("hex")}`;

    expect(verifyMetaWhatsAppSignature(rawBody, sig, appSecret)).toBe(true);
    expect(verifyMetaWhatsAppSignature(rawBody, "sha256=invalid", appSecret)).toBe(
      false
    );
  });
});
