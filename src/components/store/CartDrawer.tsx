"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Gift, Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useCart } from "@/components/store/CartProvider";
import { formatCop } from "@/lib/format";
import { breakdownIvaIncludedCop } from "@/lib/tax";

export function CartDrawer() {
  const {
    items,
    subtotalCop,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    coupon,
    setCoupon,
    isGift,
    setIsGift,
    giftMessage,
    setGiftMessage,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [validating, setValidating] = useState(false);

  if (!isOpen) return null;

  const discountCop = coupon ? coupon.discountCop : 0;
  const netCop = Math.max(0, subtotalCop - discountCop);
  const tax = breakdownIvaIncludedCop(netCop);

  async function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setValidating(true);
    setCouponError(null);
    try {
      const res = await fetch("/api/v1/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: couponInput.trim().toUpperCase(),
          subtotalCop,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setCouponError(data.error?.message || "Cupón no válido.");
        setCoupon(null);
      } else {
        setCoupon(data.coupon);
        setCouponInput("");
      }
    } catch {
      setCouponError("No fue posible validar el cupón. Intenta de nuevo.");
    } finally {
      setValidating(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#17191C]/60 backdrop-blur-[1px]"
        onClick={closeCart}
      />
      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-[#F7F6F2] text-[#17191C] shadow-2xl"
        aria-label="Bolsa de compras"
      >
        <div className="flex items-center justify-between border-b border-[#C7CBD0]/50 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#17191C]" />
            <h2 className="font-display text-xl font-semibold tracking-wide">
              Tu Bolsa
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-md p-2 text-[#555B61] hover:bg-[#E8EEF1] hover:text-[#17191C]"
            aria-label="Cerrar bolsa"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E8EEF1] text-[#555B61]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h3 className="font-display mt-5 text-2xl font-semibold">
              Tu bolsa está vacía
            </h3>
            <p className="mt-2 text-sm text-[#555B61]">
              Explora nuestras piezas en plata sólida ley 925 y 950 diseñadas
              para perdurar.
            </p>
            <Link
              href="/catalogo"
              onClick={closeCart}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-[#17191C] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase transition hover:bg-[#555B61]"
            >
              Explorar Catálogo
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {items.map((item) => (
                <div
                  key={item.variantId}
                  className="flex gap-4 border-b border-[#C7CBD0]/40 pb-4"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-20 w-20 rounded-md border border-[#C7CBD0]/40 object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/producto/${item.slug}`}
                          onClick={closeCart}
                          className="font-display text-base font-semibold leading-tight hover:text-[#B7A18A]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="text-[#555B61] hover:text-red-700"
                          aria-label={`Eliminar ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#555B61]">
                        Plata Ley {item.silverPurity} · {item.sizeOrLength}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-[#C7CBD0] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity - 1)
                          }
                          className="px-2 py-1 text-[#555B61] hover:text-[#17191C]"
                          aria-label="Disminuir cantidad"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-cop px-2.5 text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.variantId, item.quantity + 1)
                          }
                          disabled={item.quantity >= item.maxStock}
                          className="px-2 py-1 text-[#555B61] hover:text-[#17191C] disabled:opacity-40"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="tabular-cop text-sm font-semibold">
                        {formatCop(item.priceCop * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Opción de regalo */}
              <div className="rounded-lg border border-[#C7CBD0]/50 bg-[#E8EEF1]/50 p-3.5">
                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#17191C]">
                  <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => setIsGift(e.target.checked)}
                    className="h-4 w-4 accent-[#17191C]"
                  />
                  <Gift className="h-4 w-4 text-[#B7A18A]" />
                  <span>¿Es para regalo? Añadir nota personalizada</span>
                </label>
                {isGift && (
                  <textarea
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    maxLength={240}
                    rows={2}
                    placeholder="Escribe tu dedicatoria (máx. 240 caracteres)..."
                    className="mt-2.5 w-full rounded-md border border-[#C7CBD0] bg-white px-3 py-2 text-xs text-[#17191C] focus:border-[#17191C] focus:outline-none"
                  />
                )}
              </div>

              {/* Cupón */}
              <div>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#555B61]" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Código de cupón (ej. BIENVENIDA)"
                      className="w-full rounded-md border border-[#C7CBD0] bg-white py-2 pr-3 pl-9 text-xs uppercase focus:border-[#17191C] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={validating}
                    className="rounded-md border border-[#17191C] px-4 py-2 text-xs font-semibold tracking-wider uppercase transition hover:bg-[#17191C] hover:text-[#F7F6F2] disabled:opacity-50"
                  >
                    {validating ? "..." : "Aplicar"}
                  </button>
                </form>
                {couponError && (
                  <p className="mt-1.5 text-xs text-red-700">{couponError}</p>
                )}
                {coupon && (
                  <div className="mt-2 flex items-center justify-between rounded-md bg-[#E8EEF1] px-3 py-1.5 text-xs">
                    <span>
                      Cupón <strong>{coupon.code}</strong> aplicado (-
                      {formatCop(coupon.discountCop)})
                    </span>
                    <button
                      type="button"
                      onClick={() => setCoupon(null)}
                      className="text-[#555B61] underline hover:text-[#17191C]"
                    >
                      Quitar
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Totales y CTAs */}
            <div className="border-t border-[#C7CBD0]/60 bg-white px-6 py-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#555B61]">
                  <span>Subtotal (IVA 19% incluido)</span>
                  <span className="tabular-cop">{formatCop(subtotalCop)}</span>
                </div>
                {discountCop > 0 && (
                  <div className="flex justify-between text-emerald-800">
                    <span>Descuento ({coupon?.code})</span>
                    <span className="tabular-cop">
                      -{formatCop(discountCop)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#555B61]">
                  <span>Base gravable: {formatCop(tax.subtotalBaseCop)}</span>
                  <span>IVA (19%): {formatCop(tax.ivaCop)}</span>
                </div>
                <div className="flex justify-between border-t border-[#C7CBD0]/40 pt-2.5 text-base font-semibold">
                  <span>Total estimado (sin envío)</span>
                  <span className="tabular-cop">{formatCop(netCop)}</span>
                </div>
              </div>

              <p className="mt-2 text-[11px] text-[#555B61]">
                El envío se calcula en el checkout según tu departamento y
                ciudad en Colombia.
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="inline-flex w-full items-center justify-center rounded-md bg-[#17191C] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase transition hover:bg-[#555B61]"
                >
                  Finalizar Compra con Wompi
                </Link>
                <Link
                  href="/carrito"
                  onClick={closeCart}
                  className="inline-flex w-full items-center justify-center rounded-md border border-[#C7CBD0] px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[#17191C] uppercase transition hover:bg-[#E8EEF1]"
                >
                  Ver Bolsa Completa
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
