import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const updateProductSchema = z.object({
  name: z.string().trim().min(3).max(120).optional(),
  shortDescription: z.string().trim().min(5).max(300).optional(),
  description: z.string().trim().min(10).optional(),
  silverPurity: z.enum(["925", "950"]).optional(),
  finish: z.string().trim().min(2).max(60).optional(),
  badges: z.string().trim().optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
  variantUpdates: z
    .array(
      z.object({
        id: z.string().min(1),
        priceCop: z.number().int().positive().optional(),
        compareAtPriceCop: z.number().int().positive().nullable().optional(),
        stock: z.number().int().nonnegative().optional(),
        lowStockThreshold: z.number().int().nonnegative().optional(),
        isActive: z.boolean().optional(),
        adjustmentReason: z.string().trim().optional(),
      })
    )
    .optional(),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin([
    "SUPER_ADMIN",
    "CATALOG_EDITOR",
    "ORDER_OPERATOR",
  ]);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      images: { orderBy: { sortOrder: "asc" } },
      variants: { orderBy: { sku: "asc" } },
    },
  });

  if (!product) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Producto no encontrado." } },
      { status: 404 }
    );
  }

  return NextResponse.json({ product });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin(["SUPER_ADMIN", "CATALOG_EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Datos de actualización inválidos." } },
        { status: 400 }
      );
    }

    const { variantUpdates, ...productFields } = parsed.data;

    const updated = await prisma.$transaction(async (tx) => {
      const product = await tx.product.update({
        where: { id },
        data: productFields,
      });

      if (variantUpdates && variantUpdates.length > 0) {
        for (const vu of variantUpdates) {
          const current = await tx.productVariant.findUnique({
            where: { id: vu.id },
          });
          if (!current || current.productId !== id) continue;

          await tx.productVariant.update({
            where: { id: vu.id },
            data: {
              ...(vu.priceCop !== undefined ? { priceCop: vu.priceCop } : {}),
              ...(vu.compareAtPriceCop !== undefined
                ? { compareAtPriceCop: vu.compareAtPriceCop }
                : {}),
              ...(vu.stock !== undefined ? { stock: vu.stock } : {}),
              ...(vu.lowStockThreshold !== undefined
                ? { lowStockThreshold: vu.lowStockThreshold }
                : {}),
              ...(vu.isActive !== undefined ? { isActive: vu.isActive } : {}),
            },
          });

          if (vu.stock !== undefined && vu.stock !== current.stock) {
            await tx.inventoryMovement.create({
              data: {
                variantId: current.id,
                delta: vu.stock - current.stock,
                stockAfter: vu.stock,
                reason: "MANUAL_ADJUSTMENT",
                actorUserId: auth.session.userId,
                note:
                  vu.adjustmentReason ||
                  "Ajuste manual desde panel administrativo",
              },
            });
          }
        }
      }

      await tx.auditLog.create({
        data: {
          actorUserId: auth.session.userId,
          actorRole: auth.session.role,
          action: "PRODUCT_UPDATED",
          resourceType: "Product",
          resourceId: id,
          details: JSON.stringify({ fields: Object.keys(productFields) }),
        },
      });

      return tx.product.findUnique({
        where: { id: product.id },
        include: { variants: true, images: true, category: true },
      });
    });

    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error("[PATCH /api/v1/admin/products/[id]]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error actualizando producto." } },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin(["SUPER_ADMIN", "CATALOG_EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    // Archivar en lugar de borrado duro si tiene pedidos asociados
    const itemCount = await prisma.orderItem.count({
      where: { variant: { productId: id } },
    });

    if (itemCount > 0) {
      await prisma.product.update({
        where: { id },
        data: { status: "ARCHIVED" },
      });
    } else {
      await prisma.product.delete({ where: { id } });
    }

    await prisma.auditLog.create({
      data: {
        actorUserId: auth.session.userId,
        actorRole: auth.session.role,
        action: itemCount > 0 ? "PRODUCT_ARCHIVED" : "PRODUCT_DELETED",
        resourceType: "Product",
        resourceId: id,
      },
    });

    return NextResponse.json({
      deleted: itemCount === 0,
      archived: itemCount > 0,
    });
  } catch (err) {
    console.error("[DELETE /api/v1/admin/products/[id]]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error eliminando producto." } },
      { status: 500 }
    );
  }
}
