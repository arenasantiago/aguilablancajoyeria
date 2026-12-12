import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdmin(["SUPER_ADMIN", "ORDER_OPERATOR"]);
  if (!auth.ok) return auth.response;

  try {
    const [orders, leads] = await Promise.all([
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          customerEmail: true,
          customerName: true,
          customerPhone: true,
          documentType: true,
          documentNumber: true,
          city: true,
          department: true,
          totalCop: true,
          paymentStatus: true,
          createdAt: true,
        },
      }),
      prisma.leadConsent.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
      }),
    ]);

    const customerMap = new Map<
      string,
      {
        email: string;
        fullName: string;
        phone: string;
        documentType: string;
        documentNumber: string;
        city: string;
        department: string;
        ordersCount: number;
        totalSpentCop: number;
        lastOrderAt: Date;
      }
    >();

    for (const o of orders) {
      const key = o.customerEmail.toLowerCase();
      const existing = customerMap.get(key);
      const paidAmount = o.paymentStatus === "APPROVED" ? o.totalCop : 0;

      if (!existing) {
        customerMap.set(key, {
          email: key,
          fullName: o.customerName,
          phone: o.customerPhone,
          documentType: o.documentType,
          documentNumber: o.documentNumber,
          city: o.city,
          department: o.department,
          ordersCount: 1,
          totalSpentCop: paidAmount,
          lastOrderAt: o.createdAt,
        });
      } else {
        existing.ordersCount += 1;
        existing.totalSpentCop += paidAmount;
      }
    }

    return NextResponse.json({
      customers: Array.from(customerMap.values()),
      consentedLeads: leads,
    });
  } catch (err) {
    console.error("[GET /api/v1/admin/customers]", err);
    return NextResponse.json(
      { error: { code: "INTERNAL_ERROR", message: "Error cargando clientes." } },
      { status: 500 }
    );
  }
}
