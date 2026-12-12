import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Tratamiento de Datos (Ley 1581)",
  description:
    "Política de privacidad y tratamiento de datos personales de Águila Blanca Joyería conforme a la Ley 1581 de 2012 en Colombia.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-[#555B61] sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold text-[#17191C]">
        Política de Tratamiento de Datos Personales (Ley 1581 de 2012)
      </h1>
      <p>
        En cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de 2013 de la
        República de Colombia, <strong>Águila Blanca Joyería</strong>{" "}
        (aguilablancajoyeria.store) informa que los datos personales suministrados
        voluntariamente en el sitio web, checkout, registro de cupón de
        bienvenida o canales oficiales de WhatsApp Business serán tratados bajo
        estrictas medidas de confidencialidad y seguridad.
      </p>
      <h2 className="font-display text-2xl font-semibold text-[#17191C]">
        1. Finalidades del tratamiento
      </h2>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          Procesar pedidos, emitir facturación electrónica (IVA 19%) y coordinar
          entregas en Colombia.
        </li>
        <li>
          Atender solicitudes de garantía, cambios, derecho de retracto y PQRS.
        </li>
        <li>
          Enviar comunicaciones comerciales, novedades o cupones de bienvenida
          exclusivamente cuando el titular haya otorgado su autorización previa
          y expresa (opt-in).
        </li>
      </ul>
      <h2 className="font-display text-2xl font-semibold text-[#17191C]">
        2. Derechos del titular (ARCO)
      </h2>
      <p>
        Tienes derecho a conocer, actualizar, rectificar y suprimir tus datos
        personales, así como revocar la autorización otorgada en cualquier
        momento escribiendo a nuestros canales oficiales o respondiendo{" "}
        <strong>STOP</strong> / <strong>BAJA</strong> en WhatsApp.
      </p>
    </article>
  );
}
