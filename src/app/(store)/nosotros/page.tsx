import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nuestra Historia | Águila Blanca Joyería",
  description:
    "Conoce la filosofía de Águila Blanca Joyería: lujo silencioso, transparencia y piezas en plata sólida ley 925 y 950 en Colombia.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-[0.22em] text-[#B7A18A] uppercase">
        Nuestra Esencia
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold sm:text-5xl">
        Pureza en plata. Presencia atemporal.
      </h1>

      <div className="mt-8 overflow-hidden rounded-lg border border-[#C7CBD0]/50">
        <img
          src="/img/20-universo-marca.jpeg"
          alt="Universo de marca Águila Blanca Joyería"
          className="h-80 w-full object-cover"
        />
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-sm leading-relaxed text-[#555B61]">
          <h2 className="font-display text-2xl font-semibold text-[#17191C]">
            El símbolo del Águila Blanca
          </h2>
          <p>
            El águila blanca encarna claridad, precisión y altura. En nuestra
            joyería traduce una promesa sencilla: ofrecer piezas en plata sólida
            ley 925 y 950 sin artificios ni promesas exageradas.
          </p>
          <p>
            Creemos en la transparencia total: informamos la ley real del metal,
            las dimensiones, el peso aproximado y los cuidados honestos para que
            cada pieza te acompañe durante años.
          </p>
        </div>

        <div className="space-y-4 rounded-lg border border-[#C7CBD0]/50 bg-white p-6 text-sm text-[#555B61]">
          <h2 className="font-display text-2xl font-semibold text-[#17191C]">
            Nuestro compromiso en Colombia
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Plata sólida genuina en ley 925 y ley 950.</li>
            <li>Precios claros en pesos colombianos (COP) con IVA incluido.</li>
            <li>Pagos seguros a través de Wompi (PSE, Nequi y Tarjetas).</li>
            <li>
              Atención consultiva real por WhatsApp antes y después de tu
              compra.
            </li>
            <li>
              Respaldo total en garantía y derechos del consumidor (Ley 1480).
            </li>
          </ul>
          <Link
            href="/catalogo"
            className="mt-4 inline-flex rounded-md bg-[#17191C] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F6F2] uppercase"
          >
            Explorar Colección
          </Link>
        </div>
      </div>
    </div>
  );
}
