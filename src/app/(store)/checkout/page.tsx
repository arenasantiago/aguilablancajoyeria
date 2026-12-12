"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Lock, ShieldCheck, Tag } from "lucide-react";
import { useCart } from "@/components/store/CartProvider";
import {
  COLOMBIA_DEPARTMENTS,
  calculateShippingCop,
  ShippingConfig,
} from "@/lib/colombia-geo";
import { formatCop } from "@/lib/format";
import { breakdownIvaIncludedCop } from "@/lib/tax";
import { trackEvent } from "@/lib/analytics";

const DEFAULT_SHIPPING: ShippingConfig = {
  principalCityRateCop: 14000,
  intermediateCityRateCop: 18000,
  specialZoneRateCop: 24000,
  freeShippingThresholdCop: 200000,
};

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotalCop,
    coupon,
    setCoupon,
    isGift,
    setIsGift,
    giftMessage,
    setGiftMessage,
    clearCart,
  } = useCart();

  const [shippingConfig, setShippingConfig] =
    useState<ShippingConfig>(DEFAULT_SHIPPING);

  // Cliente & Facturación DIAN
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [documentType, setDocumentType] = useState<"CC" | "CE" | "NIT" | "PAS">(
    "CC"
  );
  const [documentNumber, setDocumentNumber] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyNit, setCompanyNit] = useState("");

  // Envío Colombia
  const [department, setDepartment] = useState("Bogotá D.C.");
  const [city, setCity] = useState("Bogotá D.C.");
  const [neighborhood, setNeighborhood] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [addressComplement, setAddressComplement] = useState("");

  // Cupón & Consentimientos
  const [couponCodeInput, setCouponCodeInput] = useState(coupon?.code || "");
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingOrderResult, setPendingOrderResult] = useState<{
    orderNumber: string;
    totalCop: number;
    configured: boolean;
    message?: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/v1/settings/public")
      .then((r) => r.json())
      .then((data) => {
        if (data?.settings?.shippingConfig) {
          setShippingConfig(data.settings.shippingConfig);
        }
      })
      .catch(() => {});

    if (items.length > 0) {
      trackEvent("begin_checkout", { value: subtotalCop });
    }
  }, [items.length, subtotalCop]);

  const availableCities = useMemo(() => {
    const found = COLOMBIA_DEPARTMENTS.find((d) => d.name === department);
    return found ? found.cities : ["Bogotá D.C."];
  }, [department]);

  function handleDepartmentChange(nextDept: string) {
    setDepartment(nextDept);
    const found = COLOMBIA_DEPARTMENTS.find((d) => d.name === nextDept);
    setCity(found?.cities[0] || "");
  }

  const discountCop = coupon ? coupon.discountCop : 0;
  const netMerchandiseCop = Math.max(0, subtotalCop - discountCop);
  const shippingCalc = useMemo(
    () =>
      calculateShippingCop(
        department,
        city,
        netMerchandiseCop,
        shippingConfig
      ),
    [department, city, netMerchandiseCop, shippingConfig]
  );
  const shippingCop = coupon?.freeShipping ? 0 : shippingCalc.shippingCop;
  const totalCop = netMerchandiseCop + shippingCop;
  const tax = breakdownIvaIncludedCop(netMerchandiseCop);

  async function handleValidateCoupon() {
    if (!couponCodeInput.trim()) return;
    setCouponFeedback(null);
    const res = await fetch("/api/v1/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: couponCodeInput.trim().toUpperCase(),
        subtotalCop,
        customerEmail: email || undefined,
        documentNumber: documentNumber || undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.valid) {
      setCoupon(null);
      setCouponFeedback(data.error?.message || "Cupón inválido.");
    } else {
      setCoupon(data.coupon);
      setCouponFeedback(
        `Cupón ${data.coupon.code} aplicado (-${formatCop(
          data.coupon.discountCop
        )}).`
      );
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!consentAccepted) {
      setError(
        "Debes aceptar los Términos y la Política de Tratamiento de Datos (Ley 1581)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            variantId: i.variantId,
            quantity: i.quantity,
          })),
          customer: {
            fullName: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            documentType,
            documentNumber: documentNumber.trim(),
            companyName:
              documentType === "NIT" ? companyName.trim() || undefined : undefined,
            companyNit:
              documentType === "NIT" ? companyNit.trim() || documentNumber.trim() : undefined,
          },
          shipping: {
            department,
            city,
            neighborhood: neighborhood.trim(),
            addressLine: addressLine.trim(),
            addressComplement: addressComplement.trim() || undefined,
          },
          gift: {
            isGift,
            giftMessage: isGift ? giftMessage.trim() || undefined : undefined,
            hidePriceOnReceipt: isGift,
          },
          couponCode: coupon?.code || undefined,
          consentAccepted: true,
          marketingOptIn,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(
          data.error?.message ||
            "No fue posible procesar el pedido. Verifica tus datos."
        );
        return;
      }

      trackEvent("add_payment_info", {
        value: data.order.totalCop,
        payment_type: "wompi",
      });

      clearCart();

      if (data.payment?.configured && data.payment?.checkoutUrl) {
        window.location.href = data.payment.checkoutUrl;
        return;
      }

      setPendingOrderResult({
        orderNumber: data.order.orderNumber,
        totalCop: data.order.totalCop,
        configured: false,
        message:
          "Pedido registrado con inventario reservado por 15 minutos. Configura tus llaves reales de Wompi en .env para redirigir automáticamente a PSE, Nequi y Tarjetas.",
      });
    } catch {
      setError("Error de red al crear el pedido. Intenta nuevamente.");
    } finally {
      setSubmitting(false);
    }
  }

  if (pendingOrderResult) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
        <h1 className="font-display mt-4 text-3xl font-semibold">
          Pedido {pendingOrderResult.orderNumber} creado
        </h1>
        <p className="mt-3 text-sm text-[#555B61]">
          {pendingOrderResult.message}
        </p>
        <p className="tabular-cop mt-4 text-xl font-semibold">
          Total: {formatCop(pendingOrderResult.totalCop)} (IVA 19% incluido)
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              router.push(`/pedido/${pendingOrderResult.orderNumber}`)
            }
            className="rounded-md bg-[#17191C] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#F7F6F2] uppercase"
          >
            Ver Resumen del Pedido
          </button>
          <Link
            href="/catalogo"
            className="rounded-md border border-[#C7CBD0] px-6 py-3 text-xs font-semibold tracking-[0.15em] uppercase"
          >
            Seguir Explorando
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-semibold">
          Tu bolsa está vacía
        </h1>
        <p className="mt-2 text-sm text-[#555B61]">
          Agrega al menos una joya en plata ley 925 o 950 para continuar al
          checkout.
        </p>
        <Link
          href="/catalogo"
          className="mt-6 inline-flex rounded-md bg-[#17191C] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase"
        >
          Explorar Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#C7CBD0]/50 pb-5">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#B7A18A] uppercase">
          Checkout Seguro · Colombia
        </p>
        <h1 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">
          Finalizar Compra
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-10 lg:grid-cols-12"
      >
        {/* Formulario */}
        <div className="space-y-8 lg:col-span-7">
          {/* 1. Datos personales y facturación */}
          <section className="rounded-lg border border-[#C7CBD0]/50 bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">
              1. Datos de contacto y facturación (DIAN)
            </h2>
            <p className="mt-1 text-xs text-[#555B61]">
              Responsable de IVA (19%). Requerimos tu documento para emitir
              factura electrónica.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#555B61]">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm focus:border-[#17191C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#555B61]">
                  Correo electrónico *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm focus:border-[#17191C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#555B61]">
                  Celular / WhatsApp Colombia *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="3001234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm focus:border-[#17191C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#555B61]">
                  Tipo de documento *
                </label>
                <select
                  value={documentType}
                  onChange={(e) =>
                    setDocumentType(
                      e.target.value as "CC" | "CE" | "NIT" | "PAS"
                    )
                  }
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] bg-white px-3.5 py-2.5 text-sm focus:border-[#17191C] focus:outline-none"
                >
                  <option value="CC">Cédula de Ciudadanía (CC)</option>
                  <option value="CE">Cédula de Extranjería (CE)</option>
                  <option value="NIT">NIT (Empresa)</option>
                  <option value="PAS">Pasaporte</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#555B61]">
                  Número de documento *
                </label>
                <input
                  type="text"
                  required
                  value={documentNumber}
                  onChange={(e) => setDocumentNumber(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm focus:border-[#17191C] focus:outline-none"
                />
              </div>
              {documentType === "NIT" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[#555B61]">
                      Razón social
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#555B61]">
                      NIT con dígito de verificación
                    </label>
                    <input
                      type="text"
                      value={companyNit}
                      onChange={(e) => setCompanyNit(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </>
              )}
            </div>
          </section>

          {/* 2. Dirección de envío Colombia */}
          <section className="rounded-lg border border-[#C7CBD0]/50 bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">
              2. Envío en Colombia
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#555B61]">
                  Departamento *
                </label>
                <select
                  value={department}
                  onChange={(e) => handleDepartmentChange(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] bg-white px-3.5 py-2.5 text-sm"
                >
                  {COLOMBIA_DEPARTMENTS.map((d) => (
                    <option key={d.code} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#555B61]">
                  Ciudad / Municipio *
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] bg-white px-3.5 py-2.5 text-sm"
                >
                  {availableCities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#555B61]">
                  Barrio *
                </label>
                <input
                  type="text"
                  required
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Ej. Chapinero, El Poblado..."
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#555B61]">
                  Dirección exacta *
                </label>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Ej. Calle 85 # 12-34"
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#555B61]">
                  Complemento (Apto, Torre, Oficina, indicaciones)
                </label>
                <input
                  type="text"
                  value={addressComplement}
                  onChange={(e) => setAddressComplement(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="mt-4 border-t border-[#E8EEF1] pt-4">
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={isGift}
                  onChange={(e) => setIsGift(e.target.checked)}
                  className="h-4 w-4 accent-[#17191C]"
                />
                <span>Es un regalo (ocultar precio en el recibo físico)</span>
              </label>
              {isGift && (
                <textarea
                  rows={2}
                  maxLength={240}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Dedicatoria para la tarjeta..."
                  className="mt-2 w-full rounded-md border border-[#C7CBD0] px-3 py-2 text-xs"
                />
              )}
            </div>
          </section>

          {/* 3. Pago Wompi y Consentimiento */}
          <section className="rounded-lg border border-[#C7CBD0]/50 bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">
              3. Pago Seguro con Wompi
            </h2>
            <div className="mt-3 rounded-md border border-[#C7CBD0]/60 bg-[#E8EEF1]/50 p-4 text-xs text-[#555B61]">
              <p className="flex items-center gap-2 font-semibold text-[#17191C]">
                <Lock className="h-4 w-4 text-[#B7A18A]" />
                <span>Wompi Bancolombia — PSE, Nequi y Tarjetas</span>
              </p>
              <p className="mt-1">
                Al confirmar serás redirigido al checkout cifrado de Wompi para
                pagar con PSE, Nequi, Visa, Mastercard, American Express o botón
                Bancolombia. Nunca almacenamos datos de tu tarjeta.
              </p>
            </div>

            <div className="mt-5 space-y-3 text-xs text-[#555B61]">
              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#17191C]"
                />
                <span>
                  Acepto los{" "}
                  <Link
                    href="/legal/terminos"
                    className="text-[#17191C] underline"
                  >
                    Términos y Condiciones
                  </Link>
                  , la{" "}
                  <Link
                    href="/legal/garantia-y-cambios"
                    className="text-[#17191C] underline"
                  >
                    Política de Garantía y Retracto (Ley 1480)
                  </Link>{" "}
                  y autorizo el tratamiento de mis datos personales conforme a
                  la{" "}
                  <Link
                    href="/legal/privacidad"
                    className="text-[#17191C] underline"
                  >
                    Ley 1581 de 2012
                  </Link>
                  . *
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={marketingOptIn}
                  onChange={(e) => setMarketingOptIn(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#17191C]"
                />
                <span>
                  (Opcional) Deseo recibir novedades, lanzamientos y beneficios
                  por correo y WhatsApp Business.
                </span>
              </label>
            </div>

            {error && (
              <p className="mt-4 rounded-md bg-red-50 p-3 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#17191C] px-6 py-4 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase transition hover:bg-[#555B61] disabled:opacity-50"
            >
              <ShieldCheck className="h-4 w-4 text-[#B7A18A]" />
              {submitting
                ? "Creando pedido y firma Wompi..."
                : `Pagar ${formatCop(totalCop)} con Wompi`}
            </button>
          </section>
        </div>

        {/* Resumen del pedido */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-lg border border-[#C7CBD0]/50 bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">
              Resumen de tu compra
            </h2>
            <ul className="mt-4 divide-y divide-[#E8EEF1]">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-3 py-3">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-16 w-16 rounded object-cover"
                  />
                  <div className="flex-1 text-xs">
                    <p className="font-semibold text-[#17191C]">{item.name}</p>
                    <p className="text-[#555B61]">
                      Ley {item.silverPurity} · {item.sizeOrLength} · Cant:{" "}
                      {item.quantity}
                    </p>
                  </div>
                  <span className="tabular-cop text-xs font-semibold">
                    {formatCop(item.priceCop * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Cupón */}
            <div className="mt-4 border-t border-[#E8EEF1] pt-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#555B61]" />
                  <input
                    type="text"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    placeholder="Cupón (ej. BIENVENIDA)"
                    className="w-full rounded-md border border-[#C7CBD0] py-2 pr-3 pl-9 text-xs uppercase"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleValidateCoupon}
                  className="rounded-md border border-[#17191C] px-4 py-2 text-xs font-semibold uppercase hover:bg-[#17191C] hover:text-white"
                >
                  Aplicar
                </button>
              </div>
              {couponFeedback && (
                <p className="mt-1.5 text-xs text-[#555B61]">
                  {couponFeedback}
                </p>
              )}
            </div>

            {/* Desglose financiero */}
            <div className="mt-5 space-y-2 border-t border-[#E8EEF1] pt-4 text-sm">
              <div className="flex justify-between text-[#555B61]">
                <span>Subtotal (IVA incluido)</span>
                <span className="tabular-cop">{formatCop(subtotalCop)}</span>
              </div>
              {discountCop > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <span>Descuento ({coupon?.code})</span>
                  <span className="tabular-cop">-{formatCop(discountCop)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#555B61]">
                <span>Envío ({city})</span>
                <span className="tabular-cop">
                  {shippingCop === 0 ? "Gratis" : formatCop(shippingCop)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#555B61]">
                <span>Base gravable mercancía</span>
                <span className="tabular-cop">{formatCop(tax.subtotalBaseCop)}</span>
              </div>
              <div className="flex justify-between text-xs text-[#555B61]">
                <span>IVA (19%)</span>
                <span className="tabular-cop">{formatCop(tax.ivaCop)}</span>
              </div>
              <div className="flex justify-between border-t border-[#C7CBD0]/60 pt-3 text-lg font-semibold">
                <span>Total a pagar (COP)</span>
                <span className="tabular-cop">{formatCop(totalCop)}</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
