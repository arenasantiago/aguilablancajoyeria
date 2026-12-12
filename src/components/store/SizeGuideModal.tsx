"use client";

import React from "react";
import { Ruler, X } from "lucide-react";

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const RING_SIZES = [
  { coUs: "5", diameterMm: "15.7 mm", circumferenceMm: "49.3 mm" },
  { coUs: "6", diameterMm: "16.5 mm", circumferenceMm: "51.9 mm" },
  { coUs: "7", diameterMm: "17.3 mm", circumferenceMm: "54.4 mm" },
  { coUs: "8", diameterMm: "18.1 mm", circumferenceMm: "57.0 mm" },
  { coUs: "9", diameterMm: "18.9 mm", circumferenceMm: "59.5 mm" },
  { coUs: "10", diameterMm: "19.8 mm", circumferenceMm: "62.1 mm" },
];

const CHAIN_LENGTHS = [
  { length: "45 cm", fit: "Altura de la clavícula (clásico femenino / minimalista)." },
  { length: "50 cm", fit: "Justo debajo de la clavícula (estándar unisex y uso diario)." },
  { length: "55 cm", fit: "Caída media sobre el pecho (ideal para dijes protagonistas)." },
  { length: "60 cm", fit: "Caída larga sobre el esternón (estilo masculino o layering)." },
];

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#17191C]/70 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Guía de tallas de anillos y largos de cadenas"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#C7CBD0] bg-[#F7F6F2] p-6 text-[#17191C] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#C7CBD0]/60 pb-4">
          <div className="flex items-center gap-2.5">
            <Ruler className="h-5 w-5 text-[#B7A18A]" />
            <h2 className="font-display text-2xl font-semibold">
              Guía de Tallas y Largos (Colombia)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-[#555B61] hover:bg-[#E8EEF1]"
            aria-label="Cerrar guía de tallas"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-6 text-sm">
          <div>
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#555B61] uppercase">
              Anillos (Talla estándar CO / US)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#555B61]">
              Mide el diámetro interno de un anillo que ya te quede cómodo (sin
              contar los bordes) o rodea tu dedo con una cinta de papel sin
              apretar y mide en milímetros.
            </p>
            <div className="mt-3 overflow-hidden rounded-md border border-[#C7CBD0]/60 bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#E8EEF1] text-[#17191C]">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Talla CO/US</th>
                    <th className="px-4 py-2.5 font-semibold">
                      Diámetro interno
                    </th>
                    <th className="px-4 py-2.5 font-semibold">
                      Circunferencia
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EEF1]">
                  {RING_SIZES.map((row) => (
                    <tr key={row.coUs}>
                      <td className="px-4 py-2 font-semibold">{row.coUs}</td>
                      <td className="tabular-cop px-4 py-2 text-[#555B61]">
                        {row.diameterMm}
                      </td>
                      <td className="tabular-cop px-4 py-2 text-[#555B61]">
                        {row.circumferenceMm}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#555B61] uppercase">
              Largos de Cadenas y Collares
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {CHAIN_LENGTHS.map((item) => (
                <div
                  key={item.length}
                  className="rounded-md border border-[#C7CBD0]/50 bg-white p-3"
                >
                  <p className="font-semibold text-[#17191C]">{item.length}</p>
                  <p className="mt-1 text-xs text-[#555B61]">{item.fit}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="rounded-md bg-[#E8EEF1]/70 p-3 text-xs text-[#555B61]">
            ¿Tienes duda entre dos tallas? Escríbenos por WhatsApp y un asesor
            te ayuda a elegir antes de despachar tu pieza.
          </p>
        </div>
      </div>
    </div>
  );
}
