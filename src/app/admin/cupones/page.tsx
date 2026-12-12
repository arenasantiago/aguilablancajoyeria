"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatCop } from "@/lib/format";

interface CouponRow {
  id: string;
  code: string;
  description: string;
  type: string;
  value: number;
  minSubtotalCop: number;
  firstOrderOnly: boolean;
  usedCount: number;
  isActive: boolean;
}

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<CouponRow[]>([]);
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"PERCENT" | "FIXED_COP">("PERCENT");
  const [value, setValue] = useState(10);
  const [firstOrderOnly, setFirstOrderOnly] = useState(false);

  async function load() {
    const res = await fetch("/api/v1/admin/coupons");
    const d = await res.json();
    setCoupons(d.coupons || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/v1/admin/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: code.trim().toUpperCase(),
        description: description.trim() || "Cupón promocional",
        type,
        value: Number(value),
        minSubtotalCop: 0,
        firstOrderOnly,
      }),
    });
    if (res.ok) {
      setCode("");
      setDescription("");
      await load();
    }
  }

  async function toggleActive(coupon: CouponRow) {
    await fetch("/api/v1/admin/coupons", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: coupon.id, isActive: !coupon.isActive }),
    });
    await load();
  }

  return (
    <AdminShell
      title="Cupones y Primera Compra"
      subtitle="Gestiona el cupón de bienvenida (BIENVENIDA) y campañas promocionales aprobadas."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="space-y-3 rounded-lg border border-[#C7CBD0]/60 bg-white p-5 text-xs lg:col-span-4"
        >
          <h2 className="font-display text-xl font-semibold">Nuevo cupón</h2>
          <div>
            <label className="text-[#555B61]">Código</label>
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="EJ. ANIVERSARIO15"
              className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2 uppercase"
            />
          </div>
          <div>
            <label className="text-[#555B61]">Descripción</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[#555B61]">Tipo</label>
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value as "PERCENT" | "FIXED_COP")
                }
                className="mt-1 w-full rounded border border-[#C7CBD0] px-2 py-2"
              >
                <option value="PERCENT">Porcentaje (%)</option>
                <option value="FIXED_COP">Valor fijo (COP)</option>
              </select>
            </div>
            <div>
              <label className="text-[#555B61]">Valor</label>
              <input
                type="number"
                min={1}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2"
              />
            </div>
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={firstOrderOnly}
              onChange={(e) => setFirstOrderOnly(e.target.checked)}
              className="accent-[#17191C]"
            />
            <span>Solo primera compra</span>
          </label>
          <button
            type="submit"
            className="w-full rounded-md bg-[#17191C] py-2.5 font-semibold tracking-wider text-white uppercase"
          >
            Crear Cupón
          </button>
        </form>

        <div className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5 lg:col-span-8">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E8EEF1] text-[#555B61]">
              <tr>
                <th className="py-2">Código</th>
                <th className="py-2">Beneficio</th>
                <th className="py-2">Usos</th>
                <th className="py-2">Estado</th>
                <th className="py-2">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEF1]">
              {coupons.map((c) => (
                <tr key={c.id}>
                  <td className="py-2.5 font-mono font-bold">{c.code}</td>
                  <td className="py-2.5">
                    {c.type === "PERCENT" ? `${c.value}%` : formatCop(c.value)}{" "}
                    {c.firstOrderOnly ? "(1ª compra)" : ""}
                  </td>
                  <td className="tabular-cop py-2.5">{c.usedCount}</td>
                  <td className="py-2.5">
                    {c.isActive ? "Activo" : "Inactivo"}
                  </td>
                  <td className="py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleActive(c)}
                      className="underline hover:text-[#B7A18A]"
                    >
                      {c.isActive ? "Desactivar" : "Activar"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
