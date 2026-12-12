"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, Truck } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { COLOMBIA_CARRIERS } from "@/lib/colombia-geo";
import { formatCop } from "@/lib/format";

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  documentType: string;
  documentNumber: string;
  department: string;
  city: string;
  neighborhood: string;
  addressLine: string;
  subtotalBaseCop: number;
  ivaCop: number;
  shippingCop: number;
  discountCop: number;
  totalCop: number;
  status: string;
  paymentStatus: string;
  shippingStatus: string;
  carrier: string | null;
  trackingNumber: string | null;
  internalNotes: string | null;
  createdAt: string;
  items: Array<{
    id: string;
    productName: string;
    sku: string;
    silverPurity: string;
    sizeOrLength: string;
    quantity: number;
    lineTotalCop: number;
  }>;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selected, setSelected] = useState<AdminOrder | null>(null);
  const [carrier, setCarrier] = useState("Servientrega");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [orderStatus, setOrderStatus] = useState("IN_PREPARATION");
  const [shippingStatus, setShippingStatus] = useState("PREPARING");
  const [notifyWhatsApp, setNotifyWhatsApp] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [manualWaUrl, setManualWaUrl] = useState<string | null>(null);

  async function loadOrders() {
    const params = new URLSearchParams();
    if (statusFilter !== "ALL") params.set("status", statusFilter);
    const res = await fetch(`/api/v1/admin/orders?${params.toString()}`);
    const data = await res.json();
    setOrders(data.orders || []);
  }

  useEffect(() => {
    loadOrders();
  }, [statusFilter]);

  function openOrder(order: AdminOrder) {
    setSelected(order);
    setCarrier(order.carrier || "Servientrega");
    setTrackingNumber(order.trackingNumber || "");
    setOrderStatus(order.status);
    setShippingStatus(order.shippingStatus);
    setFeedback(null);
    setManualWaUrl(null);
  }

  async function handleUpdateOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setFeedback(null);
    setManualWaUrl(null);

    try {
      const res = await fetch(`/api/v1/admin/orders/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: orderStatus,
          shippingStatus,
          carrier,
          trackingNumber: trackingNumber.trim() || undefined,
          notifyWhatsApp,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error?.message || "Error actualizando pedido.");
      } else {
        setFeedback("Pedido y datos de envío actualizados.");
        if (data.whatsapp?.manualNotifyUrl) {
          setManualWaUrl(data.whatsapp.manualNotifyUrl);
        }
        await loadOrders();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell
      title="Pedidos y Coordinación Manual de Envíos"
      subtitle="Consulta pagos Wompi, facturación DIAN (IVA 19%), asigna transportadora y número de guía, y notifica por WhatsApp Business."
    >
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border border-[#C7CBD0] bg-white px-3 py-2 text-xs"
        >
          <option value="ALL">Todos los estados</option>
          <option value="PENDING_PAYMENT">Pendiente de pago</option>
          <option value="PAID">Pagado</option>
          <option value="IN_PREPARATION">En preparación</option>
          <option value="SHIPPED">Despachado</option>
          <option value="DELIVERED">Entregado</option>
          <option value="CANCELLED">Cancelado</option>
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Listado */}
        <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-4 lg:col-span-7">
          {orders.length === 0 ? (
            <p className="p-4 text-xs text-[#555B61]">
              No hay pedidos para este filtro.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E8EEF1] text-[#555B61]">
                  <tr>
                    <th className="py-2">Pedido</th>
                    <th className="py-2">Cliente</th>
                    <th className="py-2">Ciudad</th>
                    <th className="py-2">Total COP</th>
                    <th className="py-2">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EEF1]">
                  {orders.map((o) => (
                    <tr
                      key={o.id}
                      onClick={() => openOrder(o)}
                      className={`cursor-pointer transition hover:bg-[#F7F6F2] ${
                        selected?.id === o.id ? "bg-[#E8EEF1]/70" : ""
                      }`}
                    >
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

        {/* Detalle y Despacho Manual */}
        <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5 lg:col-span-5">
          {!selected ? (
            <p className="text-xs text-[#555B61]">
              Selecciona un pedido de la tabla para ver el detalle de
              facturación y coordinar el envío manual.
            </p>
          ) : (
            <div className="space-y-5 text-xs">
              <div className="border-b border-[#E8EEF1] pb-3">
                <p className="font-mono text-base font-bold">
                  {selected.orderNumber}
                </p>
                <p className="text-[#555B61]">
                  {selected.customerName} · {selected.documentType}{" "}
                  {selected.documentNumber}
                </p>
                <p className="text-[#555B61]">
                  {selected.customerEmail} · {selected.customerPhone}
                </p>
                <p className="mt-1 text-[#17191C]">
                  {selected.addressLine}, {selected.neighborhood},{" "}
                  {selected.city} ({selected.department})
                </p>
              </div>

              <div>
                <p className="font-semibold">Piezas y Desglose IVA 19%</p>
                <ul className="mt-1 space-y-1 text-[#555B61]">
                  {selected.items.map((i) => (
                    <li key={i.id}>
                      {i.quantity}x {i.productName} ({i.sku}) —{" "}
                      {formatCop(i.lineTotalCop)}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[#555B61]">
                  Base: {formatCop(selected.subtotalBaseCop)} · IVA 19%:{" "}
                  {formatCop(selected.ivaCop)} · Envío:{" "}
                  {formatCop(selected.shippingCop)} ·{" "}
                  <strong className="text-[#17191C]">
                    Total: {formatCop(selected.totalCop)}
                  </strong>
                </p>
              </div>

              <form
                onSubmit={handleUpdateOrder}
                className="space-y-3 border-t border-[#E8EEF1] pt-4"
              >
                <p className="flex items-center gap-1.5 font-semibold text-[#17191C]">
                  <Truck className="h-4 w-4 text-[#B7A18A]" /> Coordinación
                  Manual de Envío
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] text-[#555B61]">
                      Estado Pedido
                    </label>
                    <select
                      value={orderStatus}
                      onChange={(e) => setOrderStatus(e.target.value)}
                      className="mt-1 w-full rounded border border-[#C7CBD0] px-2 py-1.5"
                    >
                      <option value="PENDING_PAYMENT">PENDING_PAYMENT</option>
                      <option value="PAID">PAID</option>
                      <option value="IN_PREPARATION">IN_PREPARATION</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] text-[#555B61]">
                      Estado Envío
                    </label>
                    <select
                      value={shippingStatus}
                      onChange={(e) => setShippingStatus(e.target.value)}
                      className="mt-1 w-full rounded border border-[#C7CBD0] px-2 py-1.5"
                    >
                      <option value="NOT_DISPATCHED">NOT_DISPATCHED</option>
                      <option value="PREPARING">PREPARING</option>
                      <option value="DISPATCHED">DISPATCHED</option>
                      <option value="DELIVERED">DELIVERED</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-[#555B61]">
                    Transportadora
                  </label>
                  <select
                    value={carrier}
                    onChange={(e) => setCarrier(e.target.value)}
                    className="mt-1 w-full rounded border border-[#C7CBD0] px-2 py-1.5"
                  >
                    {COLOMBIA_CARRIERS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] text-[#555B61]">
                    Número de guía
                  </label>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="Ej. 2194881023"
                    className="mt-1 w-full rounded border border-[#C7CBD0] px-2.5 py-1.5 font-mono"
                  />
                </div>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={notifyWhatsApp}
                    onChange={(e) => setNotifyWhatsApp(e.target.checked)}
                    className="accent-[#17191C]"
                  />
                  <span>Notificar al cliente por WhatsApp Business</span>
                </label>

                {feedback && (
                  <p className="rounded bg-[#E8EEF1] p-2 text-[#17191C]">
                    {feedback}
                  </p>
                )}

                {manualWaUrl && (
                  <a
                    href={manualWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#17191C] py-2 font-semibold uppercase hover:bg-[#E8EEF1]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#B7A18A]" /> Abrir
                    mensaje WhatsApp listo
                  </a>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full rounded-md bg-[#17191C] py-2.5 font-semibold tracking-wider text-[#F7F6F2] uppercase hover:bg-[#555B61]"
                >
                  {saving ? "Guardando..." : "Guardar Despacho"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
