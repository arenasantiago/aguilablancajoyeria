"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/store/CartProvider";
import { formatCop } from "@/lib/format";
import { breakdownIvaIncludedCop } from "@/lib/tax";

export default function CartPage() {
  const { items, subtotalCop, coupon, updateQuantity, removeItem } = useCart();
  const discountCop = coupon ? coupon.discountCop : 0;
  const netCop = Math.max(0, subtotalCop - discountCop);
  const tax = breakdownIvaIncludedCop(netCop);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">
        Tu Bolsa de Compras
      </h1>

      {items.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[#C7CBD0]/50 bg-white p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#555B61]" />
          <h2 className="font-display mt-4 text-2xl font-semibold">
            Aún no has agregado piezas
          </h2>
          <p className="mt-2 text-sm text-[#555B61]">
            Explora nuestro catálogo en plata sólida ley 925 y 950.
          </p>
          <Link
            href="/catalogo"
            className="mt-6 inline-flex rounded-md bg-[#17191C] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase hover:bg-[#555B61]"
          >
            Ir al Catálogo
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <div
                key={item.variantId}
                className="flex flex-col gap-4 rounded-lg border border-[#C7CBD0]/50 bg-white p-5 sm:flex-row sm:items-center"
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-24 w-24 rounded-md object-cover"
                />
                <div className="flex-1">
                  <Link
                    href={`/producto/${item.slug}`}
                    className="font-display text-xl font-semibold hover:text-[#B7A18A]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs text-[#555B61]">
                    Plata Ley {item.silverPurity} · {item.sizeOrLength} · SKU:{" "}
                    {item.sku}
                  </p>
                  <p className="tabular-cop mt-2 text-sm font-semibold">
                    {formatCop(item.priceCop)} c/u (IVA incl.)
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="inline-flex items-center rounded-md border border-[#C7CBD0]">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.variantId, item.quantity - 1)
                      }
                      className="px-2.5 py-1.5"
                      aria-label="Restar"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="tabular-cop px-3 text-xs font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.variantId, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.maxStock}
                      className="px-2.5 py-1.5 disabled:opacity-40"
                      aria-label="Sumar"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="tabular-cop text-base font-semibold">
                      {formatCop(item.priceCop * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.variantId)}
                      className="text-[#555B61] hover:text-red-700"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-lg border border-[#C7CBD0]/50 bg-white p-6">
              <h2 className="font-display text-2xl font-semibold">Resumen</h2>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#555B61]">
                  <span>Subtotal (IVA incluido)</span>
                  <span className="tabular-cop">{formatCop(subtotalCop)}</span>
                </div>
                {discountCop > 0 && (
                  <div className="flex justify-between text-emerald-800">
                    <span>Cupón ({coupon?.code})</span>
                    <span className="tabular-cop">
                      -{formatCop(discountCop)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#555B61]">
                  <span>Base gravable</span>
                  <span className="tabular-cop">{formatCop(tax.subtotalBaseCop)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#555B61]">
                  <span>IVA (19%)</span>
                  <span className="tabular-cop">{formatCop(tax.ivaCop)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E8EEF1] pt-3 text-base font-semibold">
                  <span>Total sin envío</span>
                  <span className="tabular-cop">{formatCop(netCop)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#17191C] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase hover:bg-[#555B61]"
              >
                Continuar al Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
