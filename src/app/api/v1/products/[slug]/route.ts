import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { parseBadgesCsv } from "@/lib/format";
import { breakdownIvaIncludedCop } from "@/lib/tax";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const product = await prisma.product.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: {
        category: { select: { id: true, name: true, slug: true } },
        collections: {
          include: {
            collection: { select: { id: true, name: true, slug: true } },
          },
        },
        images: { orderBy: { sortOrder: "asc" } },
        variants: {
          where: { isActive: true },
          orderBy: { priceCop: "asc" },
        },
      },
    });

    if (!product) {
      return NextResponse.json(
        { error: { code: "NOT_FOUND", message: "Producto no encontrado." } },
        { status: 404 }
      );
    }

    // Venta cruzada contextual: si es un dije, recomendar cadenas compatibles por pasa-cadena
    const relatedProducts = await prisma.product.findMany({
      where: {
        status: "PUBLISHED",
        id: { not: product.id },
        ...(product.category.slug === "dijes" && product.bailDiameterMm
          ? {
              category: { slug: "cadenas" },
              caliberMm: { lte: product.bailDiameterMm },
            }
          : {
              silverPurity: product.silverPurity,
            }),
      },
      include: {
        category: { select: { name: true, slug: true } },
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
        variants: {
          where: { isActive: true },
          orderBy: { priceCop: "asc" },
          take: 1,
        },
      },
      take: 4,
    });

    const variants = product.variants.map((v) => {
      const availableStock = Math.max(0, v.stock - v.reservedStock);
      return {
        id: v.id,
        sku: v.sku,
        silverPurity: v.silverPurity,
        weightGrams: v.weightGrams,
        sizeOrLength: v.sizeOrLength,
        finish: v.finish,
        priceCop: v.priceCop,
        compareAtPriceCop: v.compareAtPriceCop,
        taxBreakdown: breakdownIvaIncludedCop(v.priceCop),
        availableStock,
        lowStockWarning:
          availableStock > 0 && availableStock <= v.lowStockThreshold,
      };
    });

    return NextResponse.json({
      product: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        shortDescription: product.shortDescription,
        description: product.description,
        silverPurity: product.silverPurity,
        finish: product.finish,
        hasStone: product.hasStone,
        stoneDetails: product.stoneDetails,
        dimensionsMm: product.dimensionsMm,
        caliberMm: product.caliberMm,
        bailDiameterMm: product.bailDiameterMm,
        claspType: product.claspType,
        includesChain: product.includesChain,
        sizeGuideType: product.sizeGuideType,
        careInstructions: product.careInstructions,
        packagingContent: product.packagingContent,
        badges: parseBadgesCsv(product.badges),
        category: product.category,
        collections: product.collections.map((c) => c.collection),
        images: product.images,
        variants,
      },
      relatedProducts: relatedProducts.map((rp) => ({
        id: rp.id,
        name: rp.name,
        slug: rp.slug,
        silverPurity: rp.silverPurity,
        category: rp.category,
        image: rp.images[0] || null,
        minPriceCop: rp.variants[0]?.priceCop ?? 0,
      })),
    });
  } catch (err) {
    console.error("[GET /api/v1/products/[slug]]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error cargando producto." } },
      { status: 500 }
    );
  }
}
