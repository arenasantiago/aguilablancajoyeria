import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cuidado de la Plata Ley 925 y 950",
  description:
    "Guía práctica para limpiar, almacenar y conservar el brillo natural de tus joyas en plata ley 925 y 950.",
};

export default function SilverCarePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-[0.22em] text-[#B7A18A] uppercase">
        Guía de Mantenimiento
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
        Cómo cuidar tus joyas en plata ley 925 y 950
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#555B61]">
        La plata auténtica es un metal noble vivo: con el tiempo puede oscurecerse
        superficialmente por el contacto con el aire, la humedad o el pH de la
        piel. Este proceso natural (sulfuración) no significa pérdida de calidad
        y es completamente reversible.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-lg border border-[#C7CBD0]/50 bg-white">
          <img
            src="/img/17-cuidado-joyas.jpeg"
            alt="Limpieza y cuidado de joyas en plata"
            className="h-56 w-full object-cover"
          />
          <div className="p-6">
            <h2 className="font-display text-2xl font-semibold">
              Limpieza segura en casa
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#555B61]">
              <li>
                Frota suavemente la pieza con un paño seco de microfibra o paño
                especial para pulir plata.
              </li>
              <li>
                Si requiere lavado, usa agua tibia con una gota de jabón neutro,
                enjuaga bien y seca por completo inmediatamente.
              </li>
              <li>
                Evita químicos abrasivos, cloro, piscina, agua termal y aplicar
                perfume o cremas directamente sobre la joya.
              </li>
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#C7CBD0]/50 bg-white">
          <img
            src="/img/18-almacenamiento-joyas.jpeg"
            alt="Almacenamiento individual de joyas en plata"
            className="h-56 w-full object-cover"
          />
          <div className="p-6">
            <h2 className="font-display text-2xl font-semibold">
              Almacenamiento correcto
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#555B61]">
              <li>
                Guarda cada pieza de forma individual en su estuche o bolsa
                cerrada para evitar rayones y reducir exposición al aire.
              </li>
              <li>
                Mantén tus joyas lejos de espacios húmedos como el baño.
              </li>
              <li>
                La plata ley 950 es ligeramente más maleable que la 925 por su
                mayor pureza; retírala antes de entrenar o levantar peso.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
