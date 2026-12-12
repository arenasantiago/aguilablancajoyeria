import React from "react";
import type { Metadata } from "next";
import { getPublicStoreSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Preguntas Frecuentes (FAQ)",
  description:
    "Resuelve tus dudas sobre plata ley 925 y 950, pagos con Wompi (PSE, Nequi, tarjetas), envíos en Colombia, garantías y cambios.",
};

export default async function FaqPage() {
  const settings = await getPublicStoreSettings();

  const faqs = [
    {
      q: "¿Cuál es la diferencia entre plata ley 925 y plata ley 950?",
      a: "La plata ley 925 contiene 92,5% de plata pura y 7,5% de aleación para mayor resistencia mecánica en uso diario. La plata ley 950 contiene 95% de plata pura, ofreciendo una luminosidad blanca superior muy apreciada en anillos y piezas protagonistas.",
    },
    {
      q: "¿Los precios incluyen IVA?",
      a: "Sí. Somos responsables de IVA en Colombia y todos los precios publicados en COP incluyen el 19% de IVA. En tu checkout y confirmación verás el desglose de base gravable e IVA.",
    },
    {
      q: "¿Qué métodos de pago aceptan?",
      a: "Procesamos pagos seguros a través de Wompi: PSE, Nequi, tarjetas de crédito y débito (Visa, Mastercard, American Express) y botón Bancolombia.",
    },
    {
      q: "¿Cómo funcionan los envíos en Colombia?",
      a: `Despachamos a todo el país mediante transportadoras certificadas. Tiempo estimado en ciudades principales: ${settings.shippingConfig.estimatedDaysPrincipal}; ciudades intermedias: ${settings.shippingConfig.estimatedDaysIntermediate}. Recibirás tu número de guía para rastreo.`,
    },
    {
      q: "¿Qué cubre la garantía y cuál es el derecho de retracto?",
      a: settings.warrantyPolicy.summary,
    },
    {
      q: "¿Cómo obtengo el cupón de bienvenida?",
      a: "Puedes registrarte con tu consentimiento expreso (Ley 1581) en la sección de bienvenida de nuestra página principal para recibir tu código de primera compra.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <p className="text-xs font-semibold tracking-[0.22em] text-[#B7A18A] uppercase">
        Ayuda y Transparencia
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold">
        Preguntas Frecuentes
      </h1>

      <div className="mt-8 space-y-4">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group rounded-lg border border-[#C7CBD0]/50 bg-white p-5"
          >
            <summary className="cursor-pointer list-none font-semibold text-[#17191C]">
              {item.q}
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-[#555B61]">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
