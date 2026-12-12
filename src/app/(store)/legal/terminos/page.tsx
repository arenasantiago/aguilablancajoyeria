import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de compra en Águila Blanca Joyería Colombia.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-[#555B61] sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold text-[#17191C]">
        Términos y Condiciones de Compra
      </h1>
      <p>
        El acceso y compra en <strong>aguilablancajoyeria.store</strong> se rige
        por la legislación comercial y de protección al consumidor vigente en
        Colombia (Ley 1480 de 2011).
      </p>
      <h2 className="font-display text-2xl font-semibold text-[#17191C]">
        1. Precios, moneda e impuestos
      </h2>
      <p>
        Todos los precios están expresados en pesos colombianos (COP) e incluyen
        el Impuesto sobre las Ventas (IVA del 19%) al ser responsables de IVA.
        El valor final incluyendo envío se confirma antes del pago.
      </p>
      <h2 className="font-display text-2xl font-semibold text-[#17191C]">
        2. Pagos y reversión del pago
      </h2>
      <p>
        Los pagos se procesan mediante la pasarela Wompi (PSE, Nequi y
        tarjetas). Conforme al artículo 51 de la Ley 1480 de 2011, el consumidor
        cuenta con el derecho a solicitar la reversión del pago en los casos
        previstos por la ley dentro de los cinco (5) días hábiles siguientes a
        la fecha en que tuvo noticia de la operación fraudulenta o no solicitada.
      </p>
      <h2 className="font-display text-2xl font-semibold text-[#17191C]">
        3. Disponibilidad y reserva temporal
      </h2>
      <p>
        Al iniciar el pago en checkout, el inventario se reserva durante 15
        minutos mientras Wompi confirma la transacción. Si el pago es rechazado
        o expira, las unidades regresan automáticamente al inventario.
      </p>
    </article>
  );
}
