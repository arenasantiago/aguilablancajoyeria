import React from "react";
import Link from "next/link";
import { formatCop } from "@/lib/format";

export interface ProductCardData {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  category?: { name: string; slug: string };
  primaryImage: string;
  badges?: string[];
  minPriceCop: number;
  maxPriceCop?: number;
  inStock: boolean;
  totalAvailableStock?: number;
  variants?: Array<{ silverPurity: string }>;
}

export function ProductCard({ product }: { product: ProductCardData }) {
  const purities = Array.from(
    new Set((product.variants || []).map((v) => v.silverPurity))
  );
  const displayBadges: string[] = [];
  if (purities.includes("950")) displayBadges.push("Ley 950");
  else if (purities.includes("925")) displayBadges.push("Ley 925");

  if (product.badges && displayBadges.length < 2) {
    for (const b of product.badges) {
      if (displayBadges.length >= 2) break;
      if (!displayBadges.includes(b)) displayBadges.push(b);
    }
  }

  return (
    <Link
      href={`/producto/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-[#C7CBD0]/40 bg-white transition hover:border-[#17191C]/40 hover:shadow-md"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8EEF1]">
        <img
          src={product.primaryImage || "/img/15-macro-plata.jpeg"}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {displayBadges.slice(0, 2).map((badge) => (
            <span
              key={badge}
              className={`rounded-sm px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase ${
                badge.includes("950")
                  ? "bg-[#17191C] text-[#F7F6F2]"
                  : "bg-[#F7F6F2]/95 text-[#17191C]"
              }`}
            >
              {badge}
            </span>
          ))}
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#17191C]/45">
            <span className="rounded-sm bg-[#F7F6F2] px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#17191C] uppercase">
              Agotado
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          {product.category && (
            <p className="text-[10px] font-medium tracking-[0.18em] text-[#555B61] uppercase">
              {product.category.name}
            </p>
          )}
          <h3 className="font-display mt-1 text-lg font-semibold leading-snug text-[#17191C] group-hover:text-[#555B61]">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#555B61]">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-baseline justify-between border-t border-[#E8EEF1] pt-3">
          <div>
            <span className="tabular-cop text-base font-semibold text-[#17191C]">
              {formatCop(product.minPriceCop)}
            </span>
            <span className="ml-1.5 text-[10px] text-[#555B61]">
              IVA incl.
            </span>
          </div>
          <span className="text-[11px] font-medium tracking-[0.12em] text-[#B7A18A] uppercase group-hover:text-[#17191C]">
            Ver pieza →
          </span>
        </div>
      </div>
    </Link>
  );
}
