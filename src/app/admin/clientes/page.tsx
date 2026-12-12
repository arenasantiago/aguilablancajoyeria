"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatCop } from "@/lib/format";

interface CustomerRow {
  email: string;
  fullName: string;
  phone: string;
  city: string;
  ordersCount: number;
  totalSpentCop: number;
}

interface LeadRow {
  id: string;
  email: string;
  phone: string | null;
  fullName: string | null;
  purpose: string;
  source: string;
  granted: boolean;
  createdAt: string;
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [tab, setTab] = useState<"customers" | "leads">("customers");

  useEffect(() => {
    fetch("/api/v1/admin/customers")
      .then((r) => r.json())
      .then((d) => {
        setCustomers(d.customers || []);
        setLeads(d.consentedLeads || []);
      })
      .catch(() => {});
  }, []);

  return (
    <AdminShell
      title="Clientes y Leads (Ley 1581)"
      subtitle="Historial de compradores y registro auditable de consentimientos para cupón BIENVENIDA y comunicaciones."
    >
      <div className="mb-4 flex gap-2">
        <button
          type="button"
          onClick={() => setTab("customers")}
          className={`rounded-md px-4 py-2 text-xs font-semibold uppercase ${
            tab === "customers"
              ? "bg-[#17191C] text-white"
              : "border border-[#C7CBD0] bg-white"
          }`}
        >
          Clientes ({customers.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("leads")}
          className={`rounded-md px-4 py-2 text-xs font-semibold uppercase ${
            tab === "leads"
              ? "bg-[#17191C] text-white"
              : "border border-[#C7CBD0] bg-white"
          }`}
        >
          Leads con Opt-in ({leads.length})
        </button>
      </div>

      <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5">
        {tab === "customers" ? (
          customers.length === 0 ? (
            <p className="text-xs text-[#555B61]">
              Aún no hay clientes con pedidos registrados.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E8EEF1] text-[#555B61]">
                  <tr>
                    <th className="py-2">Nombre</th>
                    <th className="py-2">Correo</th>
                    <th className="py-2">Teléfono</th>
                    <th className="py-2">Ciudad</th>
                    <th className="py-2">Pedidos</th>
                    <th className="py-2">Total COP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EEF1]">
                  {customers.map((c) => (
                    <tr key={c.email}>
                      <td className="py-2.5 font-medium">{c.fullName}</td>
                      <td className="py-2.5">{c.email}</td>
                      <td className="py-2.5">{c.phone}</td>
                      <td className="py-2.5">{c.city}</td>
                      <td className="tabular-cop py-2.5">{c.ordersCount}</td>
                      <td className="tabular-cop py-2.5 font-semibold">
                        {formatCop(c.totalSpentCop)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : leads.length === 0 ? (
          <p className="text-xs text-[#555B61]">
            Aún no hay leads registrados.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E8EEF1] text-[#555B61]">
                <tr>
                  <th className="py-2">Correo</th>
                  <th className="py-2">WhatsApp</th>
                  <th className="py-2">Propósito</th>
                  <th className="py-2">Origen</th>
                  <th className="py-2">Consentimiento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EEF1]">
                {leads.map((l) => (
                  <tr key={l.id}>
                    <td className="py-2.5 font-medium">{l.email}</td>
                    <td className="py-2.5">{l.phone || "—"}</td>
                    <td className="py-2.5">{l.purpose}</td>
                    <td className="py-2.5 text-[#555B61]">{l.source}</td>
                    <td className="py-2.5">
                      {l.granted ? "Autorizado" : "Revocado"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
