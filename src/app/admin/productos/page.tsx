"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { formatCop } from "@/lib/format";

interface AdminVariant {
  id: string;
  sku: string;
  silverPurity: string;
  sizeOrLength: string;
  finish: string;
  priceCop: number;
  stock: number;
  reservedStock: number;
}

interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  status: string;
  category: { id: string; name: string };
  variants: AdminVariant[];
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Stock/price edits map by variantId
  const [edits, setEdits] = useState<
    Record<string, { priceCop: number; stock: number }>
  >({});

  async function loadProducts() {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/admin/products");
      const data = await res.json();
      setProducts(data.products || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function updateField(
    variant: AdminVariant,
    field: "priceCop" | "stock",
    value: number
  ) {
    setEdits((prev) => ({
      ...prev,
      [variant.id]: {
        priceCop:
          field === "priceCop"
            ? value
            : prev[variant.id]?.priceCop ?? variant.priceCop,
        stock:
          field === "stock" ? value : prev[variant.id]?.stock ?? variant.stock,
      },
    }));
  }

  async function saveProductVariants(product: AdminProduct) {
    const variantUpdates = product.variants
      .filter((v) => edits[v.id])
      .map((v) => ({
        id: v.id,
        priceCop: edits[v.id].priceCop,
        stock: edits[v.id].stock,
      }));

    if (variantUpdates.length === 0) return;

    setSavingId(product.id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/v1/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variantUpdates }),
      });
      if (res.ok) {
        setFeedback(`Inventario y precios actualizados para ${product.name}.`);
        await loadProducts();
      } else {
        const d = await res.json();
        setFeedback(d.error?.message || "Error guardando cambios.");
      }
    } finally {
      setSavingId(null);
    }
  }

  return (
    <AdminShell
      title="Productos e Inventario"
      subtitle="Gestiona piezas en plata ley 925 y 950, precios en COP (IVA 19% incluido) y stock real por variante SKU."
    >
      {feedback && (
        <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
          {feedback}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-[#555B61]">Cargando catálogo...</p>
      ) : (
        <div className="space-y-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-lg border border-[#C7CBD0]/60 bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EEF1] pb-3">
                <div>
                  <span className="text-[10px] font-semibold tracking-wider text-[#B7A18A] uppercase">
                    {product.category.name} · {product.status}
                  </span>
                  <h2 className="font-display text-xl font-semibold">
                    {product.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => saveProductVariants(product)}
                  disabled={savingId === product.id}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#17191C] px-4 py-2 text-xs font-semibold text-[#F7F6F2] hover:bg-[#555B61] disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  {savingId === product.id ? "Guardando..." : "Guardar cambios"}
                </button>
              </div>

              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-[#555B61]">
                    <tr>
                      <th className="py-2">SKU</th>
                      <th className="py-2">Ley</th>
                      <th className="py-2">Talla / Largo</th>
                      <th className="py-2">Precio COP (IVA incl.)</th>
                      <th className="py-2">Stock total</th>
                      <th className="py-2">Reservado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8EEF1]">
                    {product.variants.map((v) => {
                      const currentPrice = edits[v.id]?.priceCop ?? v.priceCop;
                      const currentStock = edits[v.id]?.stock ?? v.stock;
                      return (
                        <tr key={v.id}>
                          <td className="py-2 font-mono">{v.sku}</td>
                          <td className="py-2">Ley {v.silverPurity}</td>
                          <td className="py-2">{v.sizeOrLength}</td>
                          <td className="py-2">
                            <input
                              type="number"
                              min={1000}
                              step={1000}
                              value={currentPrice}
                              onChange={(e) =>
                                updateField(
                                  v,
                                  "priceCop",
                                  Number(e.target.value)
                                )
                              }
                              className="tabular-cop w-32 rounded border border-[#C7CBD0] px-2 py-1 text-xs"
                            />
                            <span className="ml-2 text-[11px] text-[#555B61]">
                              ({formatCop(currentPrice)})
                            </span>
                          </td>
                          <td className="py-2">
                            <input
                              type="number"
                              min={0}
                              value={currentStock}
                              onChange={(e) =>
                                updateField(v, "stock", Number(e.target.value))
                              }
                              className="tabular-cop w-20 rounded border border-[#C7CBD0] px-2 py-1 text-xs"
                            />
                          </td>
                          <td className="tabular-cop py-2 text-[#555B61]">
                            {v.reservedStock}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
