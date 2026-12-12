"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_STORAGE_KEY, setAnalyticsConsent } from "@/lib/analytics";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const existing = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!existing) setVisible(true);
    } catch {
      // ignore
    }
  }, []);

  if (!visible) return null;

  function handleDecision(granted: boolean) {
    setAnalyticsConsent(granted);
    setVisible(false);
  }

  return (
    <div
      role="dialog"
      aria-label="Preferencias de privacidad y cookies"
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-2xl rounded-lg border border-[#C7CBD0]/40 bg-[#17191C] p-4 text-[#F7F6F2] shadow-2xl sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs leading-relaxed text-[#C7CBD0]">
          <p className="font-semibold text-[#F7F6F2]">
            Privacidad y analítica (Ley 1581 de 2012)
          </p>
          <p className="mt-1">
            Usamos cookies técnicas para el funcionamiento de tu bolsa y, solo
            con tu autorización, eventos de analítica para mejorar tu
            experiencia. Consulta nuestra{" "}
            <Link
              href="/legal/privacidad"
              className="text-[#B7A18A] underline hover:text-[#F7F6F2]"
            >
              Política de Tratamiento de Datos
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleDecision(false)}
            className="rounded-md border border-white/20 px-3.5 py-2 text-xs font-medium text-[#C7CBD0] transition hover:bg-white/10 hover:text-white"
          >
            Solo esenciales
          </button>
          <button
            type="button"
            onClick={() => handleDecision(true)}
            className="rounded-md bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-[#17191C] transition hover:bg-[#E8EEF1]"
          >
            Aceptar analítica
          </button>
        </div>
      </div>
    </div>
  );
}
