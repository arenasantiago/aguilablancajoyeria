"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Sparkles } from "lucide-react";

interface WelcomeCouponSectionProps {
  discountPercent?: number;
  codeHint?: string;
}

export function WelcomeCouponSection({
  discountPercent = 10,
}: WelcomeCouponSectionProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [issuedCode, setIssuedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!consent) {
      setError(
        "Debes autorizar expresamente el tratamiento de tus datos (Ley 1581) para recibir el cupón."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/v1/leads/welcome-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim() || undefined,
          email: email.trim(),
          phone: phone.trim() || undefined,
          purpose: "WELCOME_COUPON",
          source: "home_welcome_section",
          consentAccepted: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          data.error?.message || "No fue posible registrar tu solicitud."
        );
      } else {
        setIssuedCode(data.couponCode || "BIENVENIDA");
      }
    } catch {
      setError("Error de conexión. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!issuedCode) return;
    try {
      await navigator.clipboard.writeText(issuedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  }

  return (
    <section className="border-y border-[#C7CBD0]/40 bg-[#17191C] py-16 text-[#F7F6F2]">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#B7A18A]/40 bg-white/5 px-3.5 py-1 text-[11px] font-medium tracking-[0.18em] text-[#B7A18A] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Beneficio de Primera Compra</span>
        </div>

        <h2 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
          Recibe {discountPercent}% de bienvenida en tu primera pieza
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#C7CBD0]">
          Únete a la comunidad Águila Blanca. Al autorizar nuestras
          comunicaciones recibirás acceso a lanzamientos de plata 925 y 950,
          guías de cuidado y tu código de bienvenida.
        </p>

        {issuedCode ? (
          <div className="mx-auto mt-8 max-w-md rounded-lg border border-[#B7A18A]/60 bg-white/5 p-6">
            <p className="text-xs tracking-[0.16em] text-[#B7A18A] uppercase">
              Tu cupón de primera compra está activo
            </p>
            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="font-mono text-2xl font-bold tracking-[0.2em] text-[#F7F6F2]">
                {issuedCode}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#F7F6F2] px-3 py-1.5 text-xs font-semibold text-[#17191C] transition hover:bg-[#E8EEF1]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copiar
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 text-xs text-[#C7CBD0]">
              Aplícalo en tu bolsa o checkout. Válido para primera compra según
              términos vigentes.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-2xl space-y-4 text-left"
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Tu nombre (opcional)"
                className="rounded-md border border-white/20 bg-white/5 px-4 py-3 text-sm text-[#F7F6F2] placeholder-[#C7CBD0]/60 focus:border-[#B7A18A] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Correo electrónico *"
                className="rounded-md border border-white/20 bg-white/5 px-4 py-3 text-sm text-[#F7F6F2] placeholder-[#C7CBD0]/60 focus:border-[#B7A18A] focus:outline-none"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp (ej. 3001234567)"
                className="rounded-md border border-white/20 bg-white/5 px-4 py-3 text-sm text-[#F7F6F2] placeholder-[#C7CBD0]/60 focus:border-[#B7A18A] focus:outline-none"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#C7CBD0]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#B7A18A]"
              />
              <span>
                Autorizo de manera previa, expresa e informada a Águila Blanca
                Joyería para el tratamiento de mis datos personales (correo y
                WhatsApp) conforme a la Ley 1581 de 2012 y la{" "}
                <Link
                  href="/legal/privacidad"
                  className="text-[#B7A18A] underline hover:text-[#F7F6F2]"
                >
                  Política de Privacidad
                </Link>
                . Puedo cancelar mi suscripción en cualquier momento.
              </span>
            </label>

            {error && (
              <p className="text-xs font-medium text-red-300">{error}</p>
            )}

            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center rounded-md bg-[#F7F6F2] px-8 py-3 text-xs font-semibold tracking-[0.16em] text-[#17191C] uppercase transition hover:bg-[#B7A18A] disabled:opacity-50"
              >
                {loading
                  ? "Generando tu cupón..."
                  : `Obtener mi ${discountPercent}% de Bienvenida`}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
