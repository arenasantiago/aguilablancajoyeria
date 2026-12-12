import React from "react";
import Link from "next/link";
import { Award, Gift, ShieldCheck, Truck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getPublicStoreSettings } from "@/lib/settings";
import { formatCop, parseBadgesCsv } from "@/lib/format";
import { ProductCard } from "@/components/store/ProductCard";
import { WelcomeCouponSection } from "@/components/store/WelcomeCouponSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, featuredProducts, settings] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.product.findMany({
      where: { status: "PUBLISHED", isFeatured: true },
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" } },
        variants: { where: { isActive: true }, orderBy: { priceCop: "asc" } },
      },
      take: 8,
      orderBy: { createdAt: "desc" },
    }),
    getPublicStoreSettings(),
  ]);

  const mappedFeatured = featuredProducts.map((p) => {
    const prices = p.variants.map((v) => v.priceCop);
    const totalAvailableStock = p.variants.reduce(
      (sum, v) => sum + Math.max(0, v.stock - v.reservedStock),
      0
    );
    return {
      id: p.id,
      slug: p.slug,
      name: p.name,
      shortDescription: p.shortDescription,
      category: { name: p.category.name, slug: p.category.slug },
      primaryImage:
        p.images[0]?.url || p.category.imageUrl || "/img/15-macro-plata.jpeg",
      badges: parseBadgesCsv(p.badges),
      minPriceCop: prices.length ? Math.min(...prices) : 0,
      maxPriceCop: prices.length ? Math.max(...prices) : 0,
      inStock: totalAvailableStock > 0,
      totalAvailableStock,
      variants: p.variants.map((v) => ({ silverPurity: v.silverPurity })),
    };
  });

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: "Águila Blanca Joyería",
    url: "https://aguilablancajoyeria.store",
    description:
      "Joyería contemporánea en plata sólida ley 925 y 950 en Colombia.",
    areaServed: "CO",
    currenciesAccepted: "COP",
    paymentAccepted: "PSE, Nequi, Tarjetas de Crédito y Débito vía Wompi",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* HERO COMERCIAL */}
      <section className="relative overflow-hidden bg-[#17191C] text-[#F7F6F2]">
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="z-10 space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#B7A18A] uppercase">
              Plata Sólida Ley 925 &amp; 950 · Colombia
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Pureza en plata.
              <br />
              Presencia atemporal.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#C7CBD0] sm:text-base">
              Piezas diseñadas en plata ley 925 y 950 con precisión, sobriedad y
              carácter duradero. Precios transparentes en COP con IVA incluido,
              garantía real y despacho a todo el país.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/catalogo"
                className="inline-flex items-center justify-center rounded-md bg-[#F7F6F2] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#17191C] uppercase transition hover:bg-[#B7A18A]"
              >
                Explorar Catálogo
              </Link>
              <Link
                href="/catalogo?purity=950"
                className="inline-flex items-center justify-center rounded-md border border-[#C7CBD0]/40 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase transition hover:border-[#B7A18A] hover:text-[#B7A18A]"
              >
                Ver Plata Ley 950
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-white/15 shadow-2xl">
              <img
                src="/img/04-hero-desktop.jpeg"
                alt="Colección de joyería en plata sólida Águila Blanca"
                className="hidden h-[430px] w-full object-cover sm:block"
              />
              <img
                src="/img/05-hero-mobile.jpeg"
                alt="Joyería en plata ley 925 y 950 Águila Blanca"
                className="block h-[340px] w-full object-cover sm:hidden"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFICIOS DE MARCA */}
      <section className="border-b border-[#C7CBD0]/40 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#B7A18A]" />
            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">
                Plata Sólida 925 y 950
              </h2>
              <p className="mt-1 text-xs text-[#555B61]">
                Metal noble genuino sin baños engañosos. Transparencia total de
                ley y peso.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#B7A18A]" />
            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">
                Garantía y Respaldo
              </h2>
              <p className="mt-1 text-xs text-[#555B61]">
                {settings.warrantyPolicy.durationDays} días por defectos de
                fabricación + retracto Ley 1480.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#B7A18A]" />
            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">
                Envíos a toda Colombia
              </h2>
              <p className="mt-1 text-xs text-[#555B61]">
                Despacho coordinado con guía rastreable.{" "}
                {settings.shippingConfig.freeShippingThresholdCop
                  ? `Envío sin costo desde ${formatCop(
                      settings.shippingConfig.freeShippingThresholdCop
                    )}.`
                  : "Tarifas claras por ciudad."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#B7A18A]" />
            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">
                Listo para Regalar
              </h2>
              <p className="mt-1 text-xs text-[#555B61]">
                Empaque protector de marca con opción de dedicatoria
                personalizada en tu bolsa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS OFICIALES (6) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B7A18A] uppercase">
              Categorías
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">
              Explora por tipo de pieza
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="text-xs font-semibold tracking-[0.16em] text-[#17191C] uppercase underline underline-offset-4 hover:text-[#B7A18A]"
          >
            Ver todo el catálogo →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalogo/${cat.slug}`}
              className="group relative overflow-hidden rounded-lg border border-[#C7CBD0]/40 bg-[#17191C]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={cat.imageUrl || "/img/15-macro-plata.jpeg"}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#17191C]/85 via-[#17191C]/20 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 p-5 text-[#F7F6F2]">
                <h3 className="font-display text-2xl font-semibold">
                  {cat.name}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-[#C7CBD0]">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section className="border-y border-[#C7CBD0]/40 bg-[#E8EEF1]/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#B7A18A] uppercase">
                Selección Curada
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">
                Piezas destacadas en plata 925 y 950
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="text-xs font-semibold tracking-[0.16em] text-[#17191C] uppercase underline underline-offset-4 hover:text-[#B7A18A]"
            >
              Ver catálogo completo →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mappedFeatured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* PLATA LEY 925 VS 950 */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#C7CBD0]/50">
              <img
                src="/img/15-macro-plata.jpeg"
                alt="Detalle macro de plata sólida ley 925 y 950"
                loading="lazy"
                className="h-[380px] w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B7A18A] uppercase">
              Conoce el metal
            </p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              ¿Plata Ley 925 o Plata Ley 950?
            </h2>
            <p className="text-sm leading-relaxed text-[#555B61]">
              En Águila Blanca trabajamos exclusivamente con plata sólida,
              indicando con claridad la pureza de cada pieza para que elijas
              según tu uso diario o momento especial.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5">
                <span className="inline-block rounded-sm bg-[#E8EEF1] px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase">
                  Plata Ley 925
                </span>
                <p className="mt-3 text-sm font-medium">
                  92,5% plata pura + 7,5% aleación estructural
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555B61]">
                  Mayor resistencia mecánica y firmeza. Ideal para cadenas,
                  broches, aretes y piezas de uso continuo todos los días.
                </p>
              </div>
              <div className="rounded-lg border border-[#17191C]/20 bg-[#17191C] p-5 text-[#F7F6F2]">
                <span className="inline-block rounded-sm bg-[#B7A18A] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#17191C] uppercase">
                  Plata Ley 950
                </span>
                <p className="mt-3 text-sm font-medium">
                  95,0% plata pura · Brillo superior
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C7CBD0]">
                  Mayor concentración de plata fina y luminosidad blanca
                  característica. Preferida para anillos protagonistas, esclavas
                  y piezas de colección.
                </p>
              </div>
            </div>
            <Link
              href="/cuidado-de-la-plata"
              className="inline-flex text-xs font-semibold tracking-[0.16em] text-[#17191C] uppercase underline underline-offset-4 hover:text-[#B7A18A]"
            >
              Leer guía completa de cuidado y mantenimiento →
            </Link>
          </div>
        </div>
      </section>

      {/* HISTORIA + EMPAQUE DE REGALO */}
      <section className="border-t border-[#C7CBD0]/40 bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-lg border border-[#C7CBD0]/50 bg-[#F7F6F2]">
            <img
              src="/img/19-historia-aguila.jpeg"
              alt="Simbolismo del Águila Blanca"
              loading="lazy"
              className="h-64 w-full object-cover"
            />
            <div className="p-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B7A18A] uppercase">
                Nuestro Símbolo
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold">
                El carácter del Águila Blanca
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555B61]">
                Representa claridad, altura y precisión. Cada joya está pensada
                para acompañar tu historia sin excesos, con líneas limpias y
                materiales honestos.
              </p>
              <Link
                href="/nosotros"
                className="mt-4 inline-flex text-xs font-semibold tracking-[0.15em] text-[#17191C] uppercase underline underline-offset-4 hover:text-[#B7A18A]"
              >
                Conocer la marca →
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#C7CBD0]/50 bg-[#F7F6F2]">
            <img
              src="/img/16-empaque-marca.jpeg"
              alt="Presentación y empaque de Águila Blanca Joyería"
              loading="lazy"
              className="h-64 w-full object-cover"
            />
            <div className="p-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B7A18A] uppercase">
                Experiencia de Entrega
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold">
                Presentación pensada para regalar
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555B61]">
                Empaque sobrio y protegido para envíos nacionales en Colombia.
                Puedes agregar una dedicatoria personalizada directamente desde
                tu bolsa de compras.
              </p>
              <Link
                href="/catalogo?collection=para-regalar"
                className="mt-4 inline-flex text-xs font-semibold tracking-[0.15em] text-[#17191C] uppercase underline underline-offset-4 hover:text-[#B7A18A]"
              >
                Explorar piezas para regalar →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CUPÓN DE BIENVENIDA CON OPT-IN LEY 1581 */}
      {settings.welcomeCouponConfig.enabled && (
        <WelcomeCouponSection
          discountPercent={settings.welcomeCouponConfig.discountPercent}
        />
      )}
    </>
  );
}
