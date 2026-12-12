"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Package, TrendingUp, Users } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatCop } from "@/lib/format";

interface DashboardData {
  kpis: {
    totalRevenueCop: number;
    monthRevenueCop: number;
    totalIvaCop: number;
    paidOrdersCount: number;
    avgTicketCop: number;
    pendingDispatchCount: number;
    publishedProductsCount: number;
    lowStockCount: number;
    consentedLeadsCount: number;
  };
  lowStockVariants: Array<{
    id: string;
    sku: string;
    productName: string;
    sizeOrLength: string;
    silverPurity: string;
    availableStock: number;
    lowStockThreshold: number;
  }>;
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    city: string;
    totalCop: number;
    status: string;
    paymentStatus: string;
    shippingStatus: string;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/admin/dashboard")
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminShell
      title="Dashboard Operativo"
      subtitle="Métricas reales de ventas en COP, IVA (19%), pedidos, inventario y leads con consentimiento Ley 1581."
    >
      {loading || !data?.kpis ? (
        <p className="text-sm text-[#555B61]">Cargando métricas...</p>
      ) : (
        <div className="space-y-8">
          {/* KPIs */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-[#555B61]">
                <span>Ventas aprobadas (Total)</span>
                <TrendingUp className="h-4 w-4 text-[#B7A18A]" />
              </div>
              <p className="tabular-cop mt-2 text-2xl font-bold">
                {formatCop(data.kpis.totalRevenueCop)}
              </p>
              <p className="mt-1 text-[11px] text-[#555B61]">
                IVA 19% incluido: {formatCop(data.kpis.totalIvaCop)}
              </p>
            </div>

            <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-[#555B61]">
                <span>Pedidos por despachar</span>
                <Package className="h-4 w-4 text-[#B7A18A]" />
              </div>
              <p className="tabular-cop mt-2 text-2xl font-bold">
                {data.kpis.pendingDispatchCount}
              </p>
              <p className="mt-1 text-[11px] text-[#555B61]">
                Ticket promedio: {formatCop(data.kpis.avgTicketCop)}
              </p>
            </div>

            <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-[#555B61]">
                <span>Variantes stock bajo real</span>
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              </div>
              <p className="tabular-cop mt-2 text-2xl font-bold">
                {data.kpis.lowStockCount}
              </p>
              <p className="mt-1 text-[11px] text-[#555B61]">
                Productos publicados: {data.kpis.publishedProductsCount}
              </p>
            </div>

            <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5">
              <div className="flex items-center justify-between text-xs text-[#555B61]">
                <span>Leads opt-in (Ley 1581)</span>
                <Users className="h-4 w-4 text-[#B7A18A]" />
              </div>
              <p className="tabular-cop mt-2 text-2xl font-bold">
                {data.kpis.consentedLeadsCount}
              </p>
              <p className="mt-1 text-[11px] text-[#555B61]">
                Cupón BIENVENIDA y newsletter
              </p>
            </div>
          </div>

          {/* Pedidos recientes + Alertas stock */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold">
                  Pedidos recientes
                </h2>
                <Link
                  href="/admin/pedidos"
                  className="text-xs font-semibold text-[#17191C] underline"
                >
                  Ver todos →
                </Link>
              </div>
              {data.recentOrders.length === 0 ? (
                <p className="mt-4 text-xs text-[#555B61]">
                  Aún no hay pedidos registrados.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E8EEF1] text-[#555B61]">
                      <tr>
                        <th className="py-2">Pedido</th>
                        <th className="py-2">Cliente</th>
                        <th className="py-2">Ciudad</th>
                        <th className="py-2">Total</th>
                        <th className="py-2">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8EEF1]">
                      {data.recentOrders.map((o) => (
                        <tr key={o.id}>
                          <td className="py-2.5 font-mono font-semibold">
                            {o.orderNumber}
                          </td>
                          <td className="py-2.5">{o.customerName}</td>
                          <td className="py-2.5 text-[#555B61]">{o.city}</td>
                          <td className="tabular-cop py-2.5 font-semibold">
                            {formatCop(o.totalCop)}
                          </td>
                          <td className="py-2.5">{o.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold">
                  Alertas de inventario
                </h2>
                <Link
                  href="/admin/productos"
                  className="text-xs font-semibold text-[#17191C] underline"
                >
                  Gestionar →
                </Link>
              </div>
              {data.lowStockVariants.length === 0 ? (
                <p className="mt-4 text-xs text-emerald-800">
                  Todo el inventario está por encima del umbral mínimo.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[#E8EEF1] text-xs">
                  {data.lowStockVariants.map((v) => (
                    <li
                      key={v.id}
                      className="flex items-center justify-between py-2.5"
                    >
                      <div>
                        <p className="font-semibold">{v.productName}</p>
                        <p className="text-[#555B61]">
                          {v.sku} · Ley {v.silverPurity} · {v.sizeOrLength}
                        </p>
                      </div>
                      <span className="rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">
                        {v.availableStock} disp.
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
