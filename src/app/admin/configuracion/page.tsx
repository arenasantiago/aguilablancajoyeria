"use client";

import React, { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import type { PublicStoreSettings } from "@/lib/settings";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<PublicStoreSettings | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/v1/admin/settings")
      .then((r) => r.json())
      .then((d) => setSettings(d.settings || null))
      .catch(() => {});
  }, []);

  async function saveSection(key: string, value: unknown) {
    setSavingKey(key);
    setFeedback(null);
    try {
      const res = await fetch("/api/v1/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
      if (res.ok) {
        const d = await res.json();
        setSettings(d.settings);
        setFeedback("Configuración guardada correctamente.");
      } else {
        setFeedback("Error guardando configuración.");
      }
    } finally {
      setSavingKey(null);
    }
  }

  return (
    <AdminShell
      title="Configuración Comercial"
      subtitle="Ajusta tarifas de envío en Colombia, política de garantía, número WhatsApp Business y cupón de bienvenida."
    >
      {feedback && (
        <div className="mb-4 rounded-md bg-emerald-50 p-3 text-xs font-medium text-emerald-900">
          {feedback}
        </div>
      )}

      {!settings ? (
        <p className="text-sm text-[#555B61]">Cargando configuración...</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Envíos */}
          <div className="space-y-3 rounded-lg border border-[#C7CBD0]/60 bg-white p-5 text-xs">
            <h2 className="font-display text-xl font-semibold">
              Tarifas de Envío (Colombia)
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[#555B61]">Ciudades principales (COP)</label>
                <input
                  type="number"
                  value={settings.shippingConfig.principalCityRateCop}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      shippingConfig: {
                        ...settings.shippingConfig,
                        principalCityRateCop: Number(e.target.value),
                      },
                    })
                  }
                  className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2"
                />
              </div>
              <div>
                <label className="text-[#555B61]">Ciudades intermedias (COP)</label>
                <input
                  type="number"
                  value={settings.shippingConfig.intermediateCityRateCop}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      shippingConfig: {
                        ...settings.shippingConfig,
                        intermediateCityRateCop: Number(e.target.value),
                      },
                    })
                  }
                  className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2"
                />
              </div>
              <div>
                <label className="text-[#555B61]">Zonas especiales (COP)</label>
                <input
                  type="number"
                  value={settings.shippingConfig.specialZoneRateCop}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      shippingConfig: {
                        ...settings.shippingConfig,
                        specialZoneRateCop: Number(e.target.value),
                      },
                    })
                  }
                  className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2"
                />
              </div>
              <div>
                <label className="text-[#555B61]">Envío gratis desde (COP)</label>
                <input
                  type="number"
                  value={settings.shippingConfig.freeShippingThresholdCop ?? 0}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      shippingConfig: {
                        ...settings.shippingConfig,
                        freeShippingThresholdCop:
                          Number(e.target.value) > 0
                            ? Number(e.target.value)
                            : null,
                      },
                    })
                  }
                  className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                saveSection("shipping_config", settings.shippingConfig)
              }
              disabled={savingKey === "shipping_config"}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#17191C] px-4 py-2 font-semibold text-white"
            >
              <Save className="h-3.5 w-3.5" /> Guardar Envíos
            </button>
          </div>

          {/* Garantía */}
          <div className="space-y-3 rounded-lg border border-[#C7CBD0]/60 bg-white p-5 text-xs">
            <h2 className="font-display text-xl font-semibold">
              Política de Garantía (Plata 925/950)
            </h2>
            <div>
              <label className="text-[#555B61]">Duración (días)</label>
              <input
                type="number"
                value={settings.warrantyPolicy.durationDays}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    warrantyPolicy: {
                      ...settings.warrantyPolicy,
                      durationDays: Number(e.target.value),
                    },
                  })
                }
                className="mt-1 w-32 rounded border border-[#C7CBD0] px-3 py-2"
              />
            </div>
            <div>
              <label className="text-[#555B61]">Resumen visible en tienda</label>
              <textarea
                rows={3}
                value={settings.warrantyPolicy.summary}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    warrantyPolicy: {
                      ...settings.warrantyPolicy,
                      summary: e.target.value,
                    },
                  })
                }
                className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                saveSection("warranty_policy", settings.warrantyPolicy)
              }
              disabled={savingKey === "warranty_policy"}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#17191C] px-4 py-2 font-semibold text-white"
            >
              <Save className="h-3.5 w-3.5" /> Guardar Garantía
            </button>
          </div>

          {/* WhatsApp */}
          <div className="space-y-3 rounded-lg border border-[#C7CBD0]/60 bg-white p-5 text-xs">
            <h2 className="font-display text-xl font-semibold">
              WhatsApp Business
            </h2>
            <div>
              <label className="text-[#555B61]">
                Número oficial (formato internacional, ej. 573001234567)
              </label>
              <input
                type="text"
                value={settings.whatsappConfig.businessNumber}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    whatsappConfig: {
                      ...settings.whatsappConfig,
                      businessNumber: e.target.value,
                    },
                  })
                }
                className="mt-1 w-full rounded border border-[#C7CBD0] px-3 py-2"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                saveSection("whatsapp_config", settings.whatsappConfig)
              }
              disabled={savingKey === "whatsapp_config"}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#17191C] px-4 py-2 font-semibold text-white"
            >
              <Save className="h-3.5 w-3.5" /> Guardar WhatsApp
            </button>
          </div>

          {/* Régimen Tributario */}
          <div className="space-y-2 rounded-lg border border-[#C7CBD0]/60 bg-white p-5 text-xs">
            <h2 className="font-display text-xl font-semibold">
              Régimen Tributario (DIAN)
            </h2>
            <p className="text-[#555B61]">
              Régimen activo: <strong>{settings.taxRegime.regime}</strong>
            </p>
            <p className="text-[#555B61]">{settings.taxRegime.label}</p>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
