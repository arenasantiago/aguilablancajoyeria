import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock } from "lucide-react";
import { EagleLogo } from "@/components/brand/EagleLogo";

export function StoreFooter() {
  return (
    <footer className="border-t border-[#C7CBD0]/20 bg-[#17191C] text-[#C7CBD0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="space-y-4">
            <EagleLogo variant="light" />
            <p className="text-sm leading-relaxed text-[#C7CBD0]/85">
              Joyería contemporánea en plata sólida ley 925 y 950. Pureza en
              plata y presencia atemporal con despacho a toda Colombia.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#B7A18A]">
              <ShieldCheck className="h-4 w-4" />
              <span>Responsable de IVA · Precios en COP con IVA incluido</span>
            </div>
          </div>

          {/* Catálogo */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#F7F6F2] uppercase">
              Catálogo
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/catalogo" className="hover:text-[#F7F6F2]">
                  Todas las Joyas
                </Link>
              </li>
              <li>
                <Link href="/catalogo/anillos" className="hover:text-[#F7F6F2]">
                  Anillos en Plata
                </Link>
              </li>
              <li>
                <Link href="/catalogo/cadenas" className="hover:text-[#F7F6F2]">
                  Cadenas
                </Link>
              </li>
              <li>
                <Link href="/catalogo/pulseras" className="hover:text-[#F7F6F2]">
                  Pulseras y Manillas
                </Link>
              </li>
              <li>
                <Link href="/catalogo/aretes" className="hover:text-[#F7F6F2]">
                  Aretes y Topos
                </Link>
              </li>
              <li>
                <Link href="/catalogo/dijes" className="hover:text-[#F7F6F2]">
                  Dijes
                </Link>
              </li>
              <li>
                <Link href="/catalogo/collares" className="hover:text-[#F7F6F2]">
                  Collares
                </Link>
              </li>
            </ul>
          </div>

          {/* Marca y Guías */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#F7F6F2] uppercase">
              Experiencia y Guías
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/nosotros" className="hover:text-[#F7F6F2]">
                  Nuestra Historia
                </Link>
              </li>
              <li>
                <Link
                  href="/cuidado-de-la-plata"
                  className="hover:text-[#F7F6F2]"
                >
                  Cuidado de la Plata 925 y 950
                </Link>
              </li>
              <li>
                <Link
                  href="/preguntas-frecuentes"
                  className="hover:text-[#F7F6F2]"
                >
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="/rastrear-pedido" className="hover:text-[#F7F6F2]">
                  Rastrear mi Pedido
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Colombia y Pagos */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#F7F6F2] uppercase">
              Legal y Confianza (Colombia)
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/legal/garantia-y-cambios"
                  className="hover:text-[#F7F6F2]"
                >
                  Garantía, Cambios y Retracto (Ley 1480)
                </Link>
              </li>
              <li>
                <Link href="/legal/privacidad" className="hover:text-[#F7F6F2]">
                  Política de Datos (Ley 1581)
                </Link>
              </li>
              <li>
                <Link href="/legal/terminos" className="hover:text-[#F7F6F2]">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <a
                  href="https://www.sic.gov.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F7F6F2]"
                >
                  Superintendencia de Industria y Comercio (SIC)
                </a>
              </li>
            </ul>

            <div className="mt-5 rounded-md border border-white/10 bg-white/5 p-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F7F6F2]">
                <Lock className="h-3.5 w-3.5 text-[#B7A18A]" />
                <span>Pagos procesados con Wompi</span>
              </div>
              <p className="mt-1 text-[11px] text-[#C7CBD0]/80">
                PSE · Nequi · Visa · Mastercard · Amex · Bancolombia
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#C7CBD0]/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Águila Blanca Joyería ·
            aguilablancajoyeria.store · Colombia.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="hover:text-[#F7F6F2]">
              Acceso Administrativo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
