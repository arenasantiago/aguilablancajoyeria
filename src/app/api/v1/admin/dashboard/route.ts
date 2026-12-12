import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdmin(["SUPER_ADMIN", "ORDER_OPERATOR", "CATALOG_EDITOR"]);
  if (!auth.ok) return auth.response;

  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      paidOrders,
      monthOrders,
      pendingDispatchCount,
      totalProducts,
      variants,
      recentOrders,
      leadsCount,
    ] = await Promise.all([
      prisma.order.findMany({
        where: { paymentStatus: "APPROVED" },
        select: { totalCop: true, ivaCop: true, subtotalBaseCop: true },
      }),
      prisma.order.findMany({
        where: { paymentStatus: "APPROVED", createdAt: { gte: startOfMonth } },
        select: { totalCop: true },
      }),
      prisma.order.count({
        where: { status: { in: ["PAID", "IN_PREPARATION"] } },
      }),
      prisma.product.count({ where: { status: "PUBLISHED" } }),
      prisma.productVariant.findMany({
        where: { isActive: true },
        include: { product: { select: { name: true, slug: true } } },
      }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 8,
        select: {
          id: true,
          orderNumber: true,
          customerName: true,
          city: true,
          totalCop: true,
          status: true,
          paymentStatus: true,
          shippingStatus: true,
          createdAt: true,
        },
      }),
      prisma.leadConsent.count({ where: { granted: true } }),
    ]);

    const totalRevenueCop = paidOrders.reduce((acc, o) => acc + o.totalCop, 0);
    const totalIvaCop = paidOrders.reduce((acc, o) => acc + o.ivaCop, 0);
    const monthRevenueCop = monthOrders.reduce((acc, o) => acc + o.totalCop, 0);
    const avgTicketCop =
      paidOrders.length > 0 ? Math.round(totalRevenueCop / paidOrders.length) : 0;

    const lowStockVariants = variants
      .map((v) => ({
        id: v.id,
        sku: v.sku,
        productName: v.product.name,
        sizeOrLength: v.sizeOrLength,
        silverPurity: v.silverPurity,
        availableStock: Math.max(0, v.stock - v.reservedStock),
        lowStockThreshold: v.lowStockThreshold,
      }))
      .filter((v) => v.availableStock <= v.lowStockThreshold)
      .sort((a, b) => a.availableStock - b.availableStock);

    return NextResponse.json({
      kpis: {
        totalRevenueCop,
        monthRevenueCop,
        totalIvaCop,
        paidOrdersCount: paidOrders.length,
        avgTicketCop,
        pendingDispatchCount,
        publishedProductsCount: totalProducts,
        lowStockCount: lowStockVariants.length,
        consentedLeadsCount: leadsCount,
      },
      lowStockVariants: lowStockVariants.slice(0, 12),
      recentOrders,
    });
  } catch (err) {
    console.error("[GET /api/v1/admin/dashboard]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error cargando dashboard." } },
      { status: 500 }
    );
  }
}
