import React from "react";

interface EagleLogoProps {
  className?: string;
  showWordmark?: boolean;
  variant?: "dark" | "light";
}

/**
 * Emblema SVG limpio de Águila Blanca Joyería (sin fondo cuadriculado).
 * Sustituye el JPEG original en header, footer, recibos y panel administrativo.
 */
export function EagleLogo({
  className = "h-10 w-auto",
  showWordmark = true,
  variant = "dark",
}: EagleLogoProps) {
  const strokeColor = variant === "dark" ? "#17191C" : "#F7F6F2";
  const accentColor = "#B7A18A";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 64 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-12 shrink-0"
        aria-hidden="true"
      >
        {/* Alas simétricas estilizadas */}
        <path
          d="M32 10L25 18L6 11L15 21L10 25L23 26L28 32L32 42L36 32L41 26L54 25L49 21L58 11L39 18L32 10Z"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* Detalle corona / pureza */}
        <path
          d="M32 6L34.5 11.5L32 14L29.5 11.5L32 6Z"
          fill={accentColor}
        />
        {/* Plumas centrales */}
        <path
          d="M27 24L32 28L37 24"
          stroke={accentColor}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-semibold tracking-[0.18em] uppercase ${
              variant === "dark" ? "text-[#17191C]" : "text-[#F7F6F2]"
            }`}
          >
            Águila Blanca
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-[0.28em] uppercase ${
              variant === "dark" ? "text-[#555B61]" : "text-[#C7CBD0]"
            }`}
          >
            Joyería · 925 / 950
          </span>
        </div>
      )}
    </div>
  );
}
