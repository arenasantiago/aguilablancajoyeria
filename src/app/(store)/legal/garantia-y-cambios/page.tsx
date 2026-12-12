import React from "react";
import type { Metadata } from "next";
import { getPublicStoreSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Garantía, Cambios y Derecho de Retracto (Ley 1480)",
  description:
    "Política de garantía en plata ley 925 y 950, cambios de talla y derecho de retracto en Colombia.",
};

export default async function WarrantyPage() {
  const settings = await getPublicStoreSettings();

  return (
    <article className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-[#555B61] sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold text-[#17191C]">
        Política de Garantía, Cambios y Retracto
      </h1>

      <section className="rounded-lg border border-[#C7CBD0]/60 bg-white p-6">
        <h2 className="font-display text-2xl font-semibold text-[#17191C]">
          1. Garantía en Plata Ley 925 y 950
        </h2>
        <p className="mt-2">{settings.warrantyPolicy.summary}</p>
        <p className="mt-3">
          La garantía cubre defectos de fabricación, soldaduras, broches o
          inconformidades en la pureza del metal. No cubre daños ocasionados por
          golpes, deformaciones por fuerza excesiva, exposición a químicos
          abrasivos ni la oxidación/sulfuración natural propia de la plata
          auténtica (reversible mediante limpieza).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#17191C]">
          2. Derecho de Retracto (Art. 47, Ley 1480 de 2011)
        </h2>
        <p>
          Por tratarse de ventas no presenciales, puedes ejercer tu derecho de
          retracto dentro de los <strong>cinco (5) días hábiles</strong>{" "}
          siguientes a la entrega del producto, devolviéndolo sin uso, en su
          empaque original y en las mismas condiciones en que fue recibido. La
          devolución del dinero se realizará dentro de los plazos legales sin
          retenciones indebidas.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-[#17191C]">
          3. Cambios de talla
        </h2>
        <p>
          Si necesitas cambiar la talla de tu anillo o el largo de tu cadena,
          contáctanos por WhatsApp con tu número de pedido. Por razones de
          higiene, los aretes/topos solo admiten cambio si conservan su sello de
          protección intacto o presentan defecto de fábrica.
        </p>
      </section>
    </article>
  );
}
