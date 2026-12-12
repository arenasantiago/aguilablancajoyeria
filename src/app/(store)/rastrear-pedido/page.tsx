"use client";

import React, { useState } from "react";
import { ExternalLink, PackageSearch } from "lucide-react";
import { formatCop } from "@/lib/format";

interface TrackedOrder {
  orderNumber: string;
  status: string;
  paymentStatus: string;
  shippingStatus: string;
  carrier: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
  city: string;
  department: string;
  totalCop: number;
  createdAt: string;
  items: Array<{
    productName: string;
    silverPurity: string;
    sizeOrLength: string;
    quantity: number;
  }>;
}

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [verification, setVerification] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  async function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setOrder(null);
    setLoading(true);
    try {
      const params = new URLSearchParams({
        orderNumber: orderNumber.trim().toUpperCase(),
        verification: verification.trim(),
      });
      const res = await fetch(`/api/v1/orders/track?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(
          data.error?.message ||
            "No encontramos un pedido con esos datos. Verifica el número y tu correo."
        );
      } else {
        setOrder(data.order);
      }
    } catch {
      setError("Error consultando el pedido. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="text-center">
        <PackageSearch className="mx-auto h-10 w-10 text-[#B7A18A]" />
        <h1 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
          Rastrear mi Pedido
        </h1>
        <p className="mt-2 text-sm text-[#555B61]">
          Consulta el estado de preparación, pago y número de guía de tu envío
          en Colombia.
        </p>
      </div>

      <form
        onSubmit={handleTrack}
        className="mt-8 space-y-4 rounded-lg border border-[#C7CBD0]/50 bg-white p-6"
      >
        <div>
          <label className="block text-xs font-medium text-[#555B61]">
            Número de pedido (ej. AB-2026-XXXXXX) *
          </label>
          <input
            type="text"
            required
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm uppercase focus:border-[#17191C] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#555B61]">
            Correo electrónico o últimos 4 dígitos del documento *
          </label>
          <input
            type="text"
            required
            value={verification}
            onChange={(e) => setVerification(e.target.value)}
            className="mt-1 w-full rounded-md border border-[#C7CBD0] px-3.5 py-2.5 text-sm focus:border-[#17191C] focus:outline-none"
          />
        </div>
        {error && <p className="text-xs font-medium text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-[#17191C] py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase hover:bg-[#555B61] disabled:opacity-50"
        >
          {loading ? "Consultando..." : "Consultar Estado"}
        </button>
      </form>

      {order && (
        <div className="mt-8 rounded-lg border border-[#C7CBD0]/60 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EEF1] pb-4">
            <div>
              <p className="text-xs text-[#555B61]">Pedido</p>
              <p className="font-mono text-lg font-bold">{order.orderNumber}</p>
            </div>
            <span className="rounded-full bg-[#E8EEF1] px-3 py-1 text-xs font-semibold">
              {order.shippingStatus}
            </span>
          </div>

          <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-[#555B61]">Estado de pago</dt>
              <dd className="font-semibold">{order.paymentStatus}</dd>
            </div>
            <div>
              <dt className="text-[#555B61]">Destino</dt>
              <dd className="font-semibold">
                {order.city}, {order.department}
              </dd>
            </div>
            <div>
              <dt className="text-[#555B61]">Transportadora</dt>
              <dd className="font-semibold">
                {order.carrier || "En asignación"}
              </dd>
            </div>
            <div>
              <dt className="text-[#555B61]">Número de guía</dt>
              <dd className="font-mono font-semibold">
                {order.trackingNumber || "Pendiente de despacho"}
              </dd>
            </div>
          </dl>

          {order.trackingUrl && (
            <a
              href={order.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#17191C] px-4 py-2 text-xs font-semibold uppercase hover:bg-[#17191C] hover:text-white"
            >
              Rastrear en transportadora <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          <div className="mt-5 border-t border-[#E8EEF1] pt-4 text-xs">
            <p className="font-semibold">Piezas:</p>
            <ul className="mt-1 space-y-1 text-[#555B61]">
              {order.items.map((i, idx) => (
                <li key={idx}>
                  {i.quantity}x {i.productName} (Ley {i.silverPurity} ·{" "}
                  {i.sizeOrLength})
                </li>
              ))}
            </ul>
            <p className="tabular-cop mt-3 font-semibold text-[#17191C]">
              Total: {formatCop(order.totalCop)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
