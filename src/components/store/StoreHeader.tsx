"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { EagleLogo } from "@/components/brand/EagleLogo";
import { useCart } from "@/components/store/CartProvider";

const NAV_CATEGORIES = [
  { label: "Anillos", href: "/catalogo/anillos" },
  { label: "Cadenas", href: "/catalogo/cadenas" },
  { label: "Pulseras", href: "/catalogo/pulseras" },
  { label: "Aretes", href: "/catalogo/aretes" },
  { label: "Dijes", href: "/catalogo/dijes" },
  { label: "Collares", href: "/catalogo/collares" },
];

export function StoreHeader() {
  const router = useRouter();
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const clean = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(clean ? `/catalogo?q=${encodeURIComponent(clean)}` : "/catalogo");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#C7CBD0]/20 bg-[#17191C] text-[#F7F6F2]">
      {/* Barra superior informativa */}
      <div className="border-b border-white/10 bg-[#17191C] px-4 py-2 text-center text-[11px] tracking-[0.14em] text-[#C7CBD0] uppercase">
        <span>Plata Sólida Ley 925 y 950</span>
        <span className="mx-2 text-[#B7A18A]">·</span>
        <span>Envíos a toda Colombia</span>
        <span className="mx-2 hidden text-[#B7A18A] sm:inline">·</span>
        <span className="hidden sm:inline">
          Pagos con Wompi (PSE, Nequi y Tarjetas) · IVA incluido
        </span>
      </div>

      {/* Navegación principal */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#F7F6F2] hover:bg-white/10 lg:hidden"
            aria-label="Abrir menú"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/" aria-label="Águila Blanca Joyería — Inicio">
            <EagleLogo variant="light" />
          </Link>
        </div>

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Navegación principal"
        >
          <Link
            href="/catalogo"
            className="text-xs font-medium tracking-[0.14em] text-[#F7F6F2] uppercase transition hover:text-[#B7A18A]"
          >
            Catálogo
          </Link>
          {NAV_CATEGORIES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.12em] text-[#C7CBD0] uppercase transition hover:text-[#F7F6F2]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/cuidado-de-la-plata"
            className="text-xs font-medium tracking-[0.12em] text-[#C7CBD0] uppercase transition hover:text-[#F7F6F2]"
          >
            Cuidado
          </Link>
          <Link
            href="/rastrear-pedido"
            className="text-xs font-medium tracking-[0.12em] text-[#B7A18A] uppercase transition hover:text-[#F7F6F2]"
          >
            Rastrear
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#C7CBD0] transition hover:bg-white/10 hover:text-[#F7F6F2]"
            aria-label="Buscar joyas"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-10 items-center gap-2 rounded-md border border-white/15 px-3 text-xs font-medium tracking-[0.12em] text-[#F7F6F2] uppercase transition hover:border-[#B7A18A] hover:text-[#B7A18A]"
            aria-label={`Abrir carrito (${itemCount} artículos)`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bolsa</span>
            <span className="tabular-cop inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B7A18A] px-1.5 text-[11px] font-semibold text-[#17191C]">
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Barra de búsqueda desplegable */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#17191C] px-4 py-3 sm:px-6">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca anillos 950, cadenas, topos, manillas, dijes..."
              className="w-full rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-[#F7F6F2] placeholder-[#C7CBD0]/60 focus:border-[#B7A18A] focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-md bg-[#F7F6F2] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#17191C] uppercase transition hover:bg-[#E8EEF1]"
            >
              Buscar
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="p-2 text-[#C7CBD0] hover:text-white"
              aria-label="Cerrar búsqueda"
            >
              <X className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}

      {/* Drawer móvil */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative flex w-80 max-w-[85vw] flex-col bg-[#17191C] p-6 text-[#F7F6F2] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <EagleLogo variant="light" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-[#C7CBD0] hover:text-white"
                aria-label="Cerrar menú"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSearch} className="mt-4 flex gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar joyas..."
                className="w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm text-[#F7F6F2] placeholder-[#C7CBD0]/60 focus:border-[#B7A18A] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-[#B7A18A] px-3 py-2 text-xs font-semibold text-[#17191C]"
              >
                Ir
              </button>
            </form>

            <nav className="mt-6 flex flex-col gap-3">
              <Link
                href="/catalogo"
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/10 pb-2 text-sm font-semibold tracking-[0.12em] uppercase"
              >
                Todo el Catálogo
              </Link>
              {NAV_CATEGORIES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1 text-sm text-[#C7CBD0] hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4 text-sm text-[#C7CBD0]">
                <Link
                  href="/nosotros"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-white"
                >
                  Nuestra Historia
                </Link>
                <Link
                  href="/cuidado-de-la-plata"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-white"
                >
                  Cuidado de la Plata
                </Link>
                <Link
                  href="/preguntas-frecuentes"
                  onClick={() => setMobileOpen(false)}
                  className="hover:text-white"
                >
                  Preguntas Frecuentes
                </Link>
                <Link
                  href="/rastrear-pedido"
                  onClick={() => setMobileOpen(false)}
                  className="font-medium text-[#B7A18A]"
                >
                  Rastrear Pedido
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
