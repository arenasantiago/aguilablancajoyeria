import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogClient } from "@/components/store/CatalogClient";

export const metadata: Metadata = {
  title: "Catálogo de Joyería en Plata Ley 925 y 950",
  description:
    "Explora anillos, cadenas, pulseras, aretes, dijes y collares en plata sólida ley 925 y 950 en Colombia. Precios en COP con IVA incluido.",
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#555B61]">
          Cargando catálogo...
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
