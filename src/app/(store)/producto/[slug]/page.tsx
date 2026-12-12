import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getPublicStoreSettings } from "@/lib/settings";
import { parseBadgesCsv } from "@/lib/format";
import { ProductDetailClient } from "@/components/store/ProductDetailClient";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
  });
  if (!product) return { title: "Producto no encontrado" };
  return {
    title: product.seoTitle || `${product.name} | Plata Ley 925 / 950`,
    description: product.seoDescription || product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images[0] ? [{ url: product.images[0].url }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([
    prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" } },
        variants: { where: { isActive: true }, orderBy: { priceCop: "asc" } },
      },
    }),
    getPublicStoreSettings(),
  ]);

  if (!product || product.status !== "PUBLISHED") notFound();

  const relatedRaw = await prisma.product.findMany({
    where: {
      status: "PUBLISHED",
      id: { not: product.id },
      categoryId: product.categoryId,
    },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      variants: { where: { isActive: true }, orderBy: { priceCop: "asc" } },
    },
    take: 4,
  });

  const relatedProducts = relatedRaw.map((p) => {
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
      inStock: totalAvailableStock > 0,
      variants: p.variants.map((v) => ({ silverPurity: v.silverPurity })),
    };
  });

  const mappedVariants = product.variants.map((v) => {
    const availableStock = Math.max(0, v.stock - v.reservedStock);
    return {
      id: v.id,
      sku: v.sku,
      silverPurity: v.silverPurity,
      weightGrams: v.weightGrams,
      dimensionsMm: null,
      sizeOrLength: v.sizeOrLength,
      finish: v.finish,
      stone: null,
      priceCop: v.priceCop,
      compareAtCop: v.compareAtPriceCop,
      availableStock,
      lowStockWarning:
        availableStock > 0 && availableStock <= v.lowStockThreshold,
    };
  });

  const minPrice = mappedVariants.length
    ? Math.min(...mappedVariants.map((v) => v.priceCop))
    : 0;
  const anyStock = mappedVariants.some((v) => v.availableStock > 0);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: mappedVariants[0]?.sku,
    image: product.images.map(
      (img) => `https://aguilablancajoyeria.store${img.url}`
    ),
    brand: { "@type": "Brand", name: "Águila Blanca Joyería" },
    offers: {
      "@type": "Offer",
      priceCurrency: "COP",
      price: minPrice,
      availability: anyStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://aguilablancajoyeria.store/producto/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient
        product={{
          id: product.id,
          slug: product.slug,
          name: product.name,
          shortDescription: product.shortDescription,
          description: product.description,
          careInstructions:
            product.careInstructions ||
            "Limpiar con paño seco de microfibra y guardar de forma individual.",
          warrantySummary: settings.warrantyPolicy.summary,
          category: { name: product.category.name, slug: product.category.slug },
          images: product.images.map((i) => ({
            id: i.id,
            url: i.url,
            alt: i.alt,
          })),
          variants: mappedVariants,
        }}
        relatedProducts={relatedProducts}
        whatsappNumber={settings.whatsappConfig.businessNumber}
      />
    </>
  );
}
