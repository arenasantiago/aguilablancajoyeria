import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { expandSearchTerms, parseBadgesCsv } from "@/lib/format";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category")?.trim() || undefined;
    const collection = searchParams.get("collection")?.trim() || undefined;
    const purity = searchParams.get("purity")?.trim() || undefined; // "925" | "950"
    const finish = searchParams.get("finish")?.trim() || undefined;
    const size = searchParams.get("size")?.trim() || undefined;
    const minPrice = Number(searchParams.get("minPrice") || 0) || undefined;
    const maxPrice = Number(searchParams.get("maxPrice") || 0) || undefined;
    const inStockOnly = searchParams.get("inStockOnly") === "true";
    const featured = searchParams.get("featured") === "true";
    const q = searchParams.get("q")?.trim() || "";
    const sort = searchParams.get("sort") || "featured"; // featured | newest | price_asc | price_desc

    const searchTerms = expandSearchTerms(q);

    const [categories, collections, products] = await Promise.all([
      prisma.category.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.collection.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.product.findMany({
        where: {
          status: "PUBLISHED",
          ...(category ? { category: { slug: category } } : {}),
          ...(collection
            ? { collections: { some: { collection: { slug: collection } } } }
            : {}),
          ...(purity === "925" || purity === "950"
            ? { silverPurity: purity }
            : {}),
          ...(finish ? { finish } : {}),
          ...(featured ? { isFeatured: true } : {}),
          ...(searchTerms.length > 0
            ? {
                OR: searchTerms.flatMap((term) => [
                  { name: { contains: term } },
                  { shortDescription: { contains: term } },
                  { category: { name: { contains: term } } },
                  { silverPurity: { contains: term } },
                ]),
              }
            : {}),
        },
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
        orderBy:
          sort === "newest"
            ? { createdAt: "desc" }
            : [{ isFeatured: "desc" }, { createdAt: "desc" }],
      }),
    ]);

    const mapped = products
      .map((p) => {
        const variants = p.variants.map((v) => ({
          id: v.id,
          sku: v.sku,
          silverPurity: v.silverPurity,
          weightGrams: v.weightGrams,
          sizeOrLength: v.sizeOrLength,
          finish: v.finish,
          priceCop: v.priceCop,
          compareAtPriceCop: v.compareAtPriceCop,
          availableStock: Math.max(0, v.stock - v.reservedStock),
          lowStockThreshold: v.lowStockThreshold,
        }));

        const prices = variants.map((v) => v.priceCop);
        const minVariantPrice = prices.length ? Math.min(...prices) : 0;
        const maxVariantPrice = prices.length ? Math.max(...prices) : 0;
        const totalAvailableStock = variants.reduce(
          (acc, v) => acc + v.availableStock,
          0
        );

        return {
          id: p.id,
          name: p.name,
          slug: p.slug,
          shortDescription: p.shortDescription,
          silverPurity: p.silverPurity,
          finish: p.finish,
          hasStone: p.hasStone,
          sizeGuideType: p.sizeGuideType,
          badges: parseBadgesCsv(p.badges),
          isFeatured: p.isFeatured,
          category: p.category,
          collections: p.collections.map((c) => c.collection),
          primaryImage:
            p.images.find((i) => i.isPrimary) || p.images[0] || null,
          images: p.images,
          minPriceCop: minVariantPrice,
          maxPriceCop: maxVariantPrice,
          totalAvailableStock,
          inStock: totalAvailableStock > 0,
          variants,
        };
      })
      .filter((p) => {
        if (inStockOnly && !p.inStock) return false;
        if (minPrice !== undefined && p.maxPriceCop < minPrice) return false;
        if (maxPrice !== undefined && p.minPriceCop > maxPrice) return false;
        if (
          size &&
          !p.variants.some((v) =>
            v.sizeOrLength.toLowerCase().includes(size.toLowerCase())
          )
        ) {
          return false;
        }
        return true;
      });

    if (sort === "price_asc") {
      mapped.sort((a, b) => a.minPriceCop - b.minPriceCop);
    } else if (sort === "price_desc") {
      mapped.sort((a, b) => b.minPriceCop - a.minPriceCop);
    } else {
      // Productos agotados al final sin ocultarlos (protege SEO)
      mapped.sort((a, b) => Number(b.inStock) - Number(a.inStock));
    }

    return NextResponse.json({
      categories,
      collections,
      total: mapped.length,
      products: mapped,
    });
  } catch (err) {
    console.error("[GET /api/v1/catalog]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error consultando catálogo." } },
      { status: 500 }
    );
  }
}
