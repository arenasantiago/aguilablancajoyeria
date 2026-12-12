import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const createProductSchema = z.object({
  categoryId: z.string().min(1),
  name: z.string().trim().min(3).max(120),
  slug: z.string().trim().min(3).max(140),
  shortDescription: z.string().trim().min(5).max(300),
  description: z.string().trim().min(10),
  silverPurity: z.enum(["925", "950"]),
  finish: z.string().trim().min(2).max(60),
  hasStone: z.boolean().default(false),
  stoneDetails: z.string().trim().optional().nullable(),
  dimensionsMm: z.string().trim().optional().nullable(),
  caliberMm: z.number().optional().nullable(),
  bailDiameterMm: z.number().optional().nullable(),
  claspType: z.string().trim().optional().nullable(),
  includesChain: z.boolean().optional().nullable(),
  sizeGuideType: z
    .enum(["RINGS", "CHAINS_NECKLACES", "BRACELETS", "NONE"])
    .default("NONE"),
  careInstructions: z.string().trim().optional().nullable(),
  packagingContent: z.string().trim().optional(),
  badges: z.string().trim().optional().default(""),
  isFeatured: z.boolean().optional().default(false),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("PUBLISHED"),
  images: z
    .array(
      z.object({
        url: z.string().min(1),
        alt: z.string().min(1),
        isPrimary: z.boolean().optional().default(false),
      })
    )
    .optional()
    .default([]),
  variants: z
    .array(
      z.object({
        sku: z.string().trim().min(4).max(40),
        silverPurity: z.enum(["925", "950"]),
        weightGrams: z.number().positive(),
        sizeOrLength: z.string().trim().min(1).max(40),
        finish: z.string().trim().min(2).max(60),
        priceCop: z.number().int().positive(),
        compareAtPriceCop: z.number().int().positive().optional().nullable(),
        stock: z.number().int().nonnegative(),
        lowStockThreshold: z.number().int().nonnegative().optional().default(2),
      })
    )
    .min(1, "Debe incluir al menos una variante/SKU."),
});

export async function GET() {
  const auth = await requireAdmin([
    "SUPER_ADMIN",
    "CATALOG_EDITOR",
    "ORDER_OPERATOR",
  ]);
  if (!auth.ok) return auth.response;

  try {
    const [categories, products] = await Promise.all([
      prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.product.findMany({
        include: {
          category: { select: { id: true, name: true, slug: true } },
          images: { orderBy: { sortOrder: "asc" } },
          variants: { orderBy: { sku: "asc" } },
        },
        orderBy: { updatedAt: "desc" },
      }),
    ]);

    return NextResponse.json({ categories, products });
  } catch (err) {
    console.error("[GET /api/v1/admin/products]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error listando productos." } },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN", "CATALOG_EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0]?.message || "Datos de producto inválidos.",
            details: parsed.error.issues,
          },
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const product = await prisma.$transaction(async (tx) => {
      const created = await tx.product.create({
        data: {
          categoryId: data.categoryId,
          name: data.name,
          slug: data.slug.toLowerCase(),
          shortDescription: data.shortDescription,
          description: data.description,
          silverPurity: data.silverPurity,
          finish: data.finish,
          hasStone: data.hasStone,
          stoneDetails: data.stoneDetails ?? null,
          dimensionsMm: data.dimensionsMm ?? null,
          caliberMm: data.caliberMm ?? null,
          bailDiameterMm: data.bailDiameterMm ?? null,
          claspType: data.claspType ?? null,
          includesChain: data.includesChain ?? null,
          sizeGuideType: data.sizeGuideType,
          careInstructions: data.careInstructions ?? null,
          packagingContent:
            data.packagingContent ||
            "Caja rígida Águila Blanca y tarjeta de cuidado",
          badges: data.badges,
          isFeatured: data.isFeatured,
          status: data.status,
          images: {
            create: data.images.map((img, i) => ({
              url: img.url,
              alt: img.alt,
              sortOrder: i,
              isPrimary: img.isPrimary || i === 0,
            })),
          },
          variants: {
            create: data.variants.map((v) => ({
              sku: v.sku.toUpperCase(),
              silverPurity: v.silverPurity,
              weightGrams: v.weightGrams,
              sizeOrLength: v.sizeOrLength,
              finish: v.finish,
              priceCop: v.priceCop,
              compareAtPriceCop: v.compareAtPriceCop ?? null,
              stock: v.stock,
              lowStockThreshold: v.lowStockThreshold,
            })),
          },
        },
        include: { variants: true, images: true },
      });

      await tx.auditLog.create({
        data: {
          actorUserId: auth.session.userId,
          actorRole: auth.session.role,
          action: "PRODUCT_CREATED",
          resourceType: "Product",
          resourceId: created.id,
          details: JSON.stringify({ name: created.name, slug: created.slug }),
        },
      });

      return created;
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/v1/admin/products]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error creando producto (verifica slug/SKU único)." } },
      { status: 500 }
    );
  }
}
