import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const auth = await requireAdmin(["SUPER_ADMIN", "ORDER_OPERATOR"]);
  if (!auth.ok) return auth.response;

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status")?.trim() || undefined;
    const q = searchParams.get("q")?.trim() || undefined;

    const orders = await prisma.order.findMany({
      where: {
        ...(status && status !== "ALL" ? { status } : {}),
        ...(q
          ? {
              OR: [
                { orderNumber: { contains: q } },
                { customerName: { contains: q } },
                { customerEmail: { contains: q } },
                { trackingNumber: { contains: q } },
              ],
            }
          : {}),
      },
      include: {
        items: true,
        payments: { orderBy: { createdAt: "desc" }, take: 1 },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return NextResponse.json({ orders });
  } catch (err) {
    console.error("[GET /api/v1/admin/orders]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error listando pedidos." } },
      { status: 500 }
    );
  }
}
