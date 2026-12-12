"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { useCart } from "@/components/store/CartProvider";
import { ProductCard, ProductCardData } from "@/components/store/ProductCard";
import { SizeGuideModal } from "@/components/store/SizeGuideModal";
import { formatCop } from "@/lib/format";
import { breakdownIvaIncludedCop } from "@/lib/tax";
import { trackEvent } from "@/lib/analytics";

export interface PdpVariant {
  id: string;
  sku: string;
  silverPurity: string;
  weightGrams: number | null;
  dimensionsMm: string | null;
  sizeOrLength: string;
  finish: string;
  stone: string | null;
  priceCop: number;
  compareAtCop: number | null;
  availableStock: number;
  lowStockWarning: boolean;
}

export interface PdpProduct {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  careInstructions: string;
  warrantySummary: string;
  category: { name: string; slug: string };
  images: Array<{ id: string; url: string; alt: string }>;
  variants: PdpVariant[];
}

interface ProductDetailClientProps {
  product: PdpProduct;
  relatedProducts: ProductCardData[];
  whatsappNumber: string;
}

export function ProductDetailClient({
  product,
  relatedProducts,
  whatsappNumber,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants.find((v) => v.availableStock > 0)?.id ||
      product.variants[0]?.id ||
      ""
  );
  const [activeImage, setActiveImage] = useState(
    product.images[0]?.url || "/img/15-macro-plata.jpeg"
  );
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [backInStockEmail, setBackInStockEmail] = useState("");
  const [backInStockDone, setBackInStockDone] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ||
    product.variants[0];

  useEffect(() => {
    if (!selectedVariant) return;
    trackEvent("view_item", {
      value: selectedVariant.priceCop,
      items: [
        {
          item_id: selectedVariant.sku,
          item_name: product.name,
          item_category: product.category.name,
          item_variant: `${selectedVariant.silverPurity} / ${selectedVariant.sizeOrLength}`,
          price: selectedVariant.priceCop,
        },
      ],
    });
  }, [product.category.name, product.name, selectedVariant]);

  if (!selectedVariant) return null;

  const tax = breakdownIvaIncludedCop(selectedVariant.priceCop);
  const isAvailable = selectedVariant.availableStock > 0;
  const waDigits = whatsappNumber.replace(/\D/g, "") || "573000000000";
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hola Águila Blanca Joyería, tengo una consulta sobre ${product.name} (SKU: ${selectedVariant.sku}, Plata Ley ${selectedVariant.silverPurity}, ${selectedVariant.sizeOrLength}).`
  )}`;

  function handleAddToCart() {
    if (!isAvailable) return;
    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      sku: selectedVariant.sku,
      silverPurity: selectedVariant.silverPurity,
      sizeOrLength: selectedVariant.sizeOrLength,
      priceCop: selectedVariant.priceCop,
      imageUrl: activeImage,
      maxStock: selectedVariant.availableStock,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  }

  async function handleBackInStock(e: React.FormEvent) {
    e.preventDefault();
    if (!backInStockEmail.trim()) return;
    const res = await fetch("/api/v1/leads/welcome-coupon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: backInStockEmail.trim(),
        purpose: "BACK_IN_STOCK",
        source: `pdp_${selectedVariant.sku}`,
        variantSku: selectedVariant.sku,
        consentAccepted: true,
      }),
    });
    if (res.ok) {
      setBackInStockDone(true);
      trackEvent("notify_back_in_stock", { sku: selectedVariant.sku });
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Ruta de navegación"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#555B61]"
      >
        <Link href="/" className="hover:text-[#17191C]">
          Inicio
        </Link>
        <span>/</span>
        <Link href="/catalogo" className="hover:text-[#17191C]">
          Catálogo
        </Link>
        <span>/</span>
        <Link
          href={`/catalogo/${product.category.slug}`}
          className="hover:text-[#17191C]"
        >
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="font-medium text-[#17191C]">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Galería */}
        <div className="space-y-3 lg:col-span-6">
          <div className="overflow-hidden rounded-lg border border-[#C7CBD0]/50 bg-[#E8EEF1]">
            <img
              src={activeImage}
              alt={product.name}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveImage(img.url)}
                  className={`overflow-hidden rounded-md border-2 transition ${
                    activeImage === img.url
                      ? "border-[#17191C]"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Detalle y compra */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-sm bg-[#17191C] px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase">
                Plata Ley {selectedVariant.silverPurity}
              </span>
              <span className="text-xs text-[#555B61]">
                SKU: {selectedVariant.sku}
              </span>
            </div>
            <h1 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#555B61]">
              {product.shortDescription}
            </p>
          </div>

          {/* Precio con IVA 19% incluido */}
          <div className="rounded-lg border border-[#C7CBD0]/50 bg-white p-4">
            <div className="flex items-baseline gap-3">
              <span className="tabular-cop text-3xl font-semibold text-[#17191C]">
                {formatCop(selectedVariant.priceCop)}
              </span>
              <span className="text-xs font-medium text-[#555B61]">
                COP · IVA incluido (19%)
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#555B61]">
              Base gravable: {formatCop(tax.subtotalBaseCop)} · IVA (19%):{" "}
              {formatCop(tax.ivaCop)} · Pagos con Wompi (PSE, Nequi y Tarjetas)
            </p>
          </div>

          {/* Selector de variantes */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                Talla / Largo / Pureza
              </span>
              <button
                type="button"
                onClick={() => {
                  setSizeGuideOpen(true);
                  trackEvent("open_size_guide", { product_slug: product.slug });
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#17191C] underline underline-offset-4 hover:text-[#B7A18A]"
              >
                <Ruler className="h-3.5 w-3.5" /> Guía de tallas
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.variants.map((v) => {
                const active = v.id === selectedVariant.id;
                const soldOut = v.availableStock <= 0;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`rounded-md border px-3.5 py-2 text-xs font-medium transition ${
                      active
                        ? "border-[#17191C] bg-[#17191C] text-[#F7F6F2]"
                        : "border-[#C7CBD0] bg-white text-[#17191C] hover:border-[#17191C]"
                    } ${soldOut ? "opacity-55 line-through" : ""}`}
                  >
                    {v.sizeOrLength} · Ley {v.silverPurity}
                  </button>
                );
              })}
            </div>

            {/* Disponibilidad real (sin falsa escasez) */}
            <div className="mt-3 text-xs">
              {!isAvailable ? (
                <p className="font-medium text-red-700">
                  Variante agotada temporalmente.
                </p>
              ) : selectedVariant.lowStockWarning ? (
                <p className="font-medium text-amber-800">
                  Disponibilidad limitada: {selectedVariant.availableStock}{" "}
                  unidades en inventario real.
                </p>
              ) : (
                <p className="text-emerald-800">
                  Disponible para despacho ({selectedVariant.availableStock}{" "}
                  unidades).
                </p>
              )}
            </div>
          </div>

          {/* Botones de acción */}
          {isAvailable ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#17191C] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase transition hover:bg-[#555B61]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" /> Añadido a tu bolsa
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" /> Añadir a la bolsa
                  </>
                )}
              </button>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_whatsapp_assist", {
                    source: "pdp",
                    sku: selectedVariant.sku,
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#17191C] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#17191C] uppercase transition hover:bg-[#E8EEF1]"
              >
                <MessageCircle className="h-4 w-4 text-[#B7A18A]" /> Consultar
              </a>
            </div>
          ) : (
            <div className="rounded-lg border border-[#C7CBD0] bg-[#E8EEF1]/60 p-4">
              {backInStockDone ? (
                <p className="text-xs font-medium text-emerald-800">
                  Listo. Te avisaremos por correo cuando repongamos esta
                  variante.
                </p>
              ) : (
                <form onSubmit={handleBackInStock} className="space-y-2.5">
                  <p className="text-xs font-semibold">
                    Avísame cuando vuelva a estar disponible
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={backInStockEmail}
                      onChange={(e) => setBackInStockEmail(e.target.value)}
                      placeholder="Tu correo electrónico"
                      className="flex-1 rounded-md border border-[#C7CBD0] bg-white px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="rounded-md bg-[#17191C] px-4 py-2 text-xs font-semibold text-[#F7F6F2]"
                    >
                      Avisarme
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Especificaciones técnicas */}
          <div className="rounded-lg border border-[#C7CBD0]/50 bg-white p-5">
            <h2 className="text-xs font-semibold tracking-[0.16em] uppercase">
              Especificaciones de la pieza
            </h2>
            <dl className="mt-3 grid grid-cols-2 gap-y-2.5 text-xs">
              <dt className="text-[#555B61]">Metal y pureza</dt>
              <dd className="font-medium">
                Plata sólida Ley {selectedVariant.silverPurity}
              </dd>
              <dt className="text-[#555B61]">Acabado</dt>
              <dd className="font-medium">{selectedVariant.finish}</dd>
              {selectedVariant.weightGrams && (
                <>
                  <dt className="text-[#555B61]">Peso aproximado</dt>
                  <dd className="font-medium">
                    {selectedVariant.weightGrams} g
                  </dd>
                </>
              )}
              {selectedVariant.dimensionsMm && (
                <>
                  <dt className="text-[#555B61]">Dimensiones</dt>
                  <dd className="font-medium">{selectedVariant.dimensionsMm}</dd>
                </>
              )}
              {selectedVariant.stone && (
                <>
                  <dt className="text-[#555B61]">Detalle / Piedra</dt>
                  <dd className="font-medium">{selectedVariant.stone}</dd>
                </>
              )}
            </dl>
            <p className="mt-4 border-t border-[#E8EEF1] pt-3 text-xs leading-relaxed text-[#555B61]">
              {product.description}
            </p>
          </div>

          {/* Garantía, cuidado y envíos */}
          <div className="space-y-3 text-xs text-[#555B61]">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B7A18A]" />
              <p>
                <strong className="text-[#17191C]">Garantía:</strong>{" "}
                {product.warrantySummary}
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#B7A18A]" />
              <p>
                <strong className="text-[#17191C]">Cuidado:</strong>{" "}
                {product.careInstructions}
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#B7A18A]" />
              <p>
                <strong className="text-[#17191C]">Envíos Colombia:</strong>{" "}
                Despacho manual coordinado con número de guía rastreable y
                notificación por WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Venta cruzada / Piezas relacionadas */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#C7CBD0]/50 pt-12">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            También puede interesarte
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
