"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard, ProductCardData } from "@/components/store/ProductCard";
import { trackEvent } from "@/lib/analytics";

interface CategoryItem {
  id: string;
  slug: string;
  name: string;
}

interface CatalogClientProps {
  initialCategory?: string;
  categoryTitle?: string;
  categoryDescription?: string;
}

export function CatalogClient({
  initialCategory,
  categoryTitle,
  categoryDescription,
}: CatalogClientProps) {
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState(
    initialCategory || searchParams.get("category") || ""
  );
  const [collection, setCollection] = useState(
    searchParams.get("collection") || ""
  );
  const [purity, setPurity] = useState(searchParams.get("purity") || "");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [q, setQ] = useState(searchParams.get("q") || "");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (collection) params.set("collection", collection);
      if (purity) params.set("purity", purity);
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      if (inStockOnly) params.set("inStockOnly", "true");
      if (sort) params.set("sort", sort);
      if (q.trim()) params.set("q", q.trim());

      try {
        const res = await fetch(`/api/v1/catalog?${params.toString()}`);
        const data = await res.json();
        if (!active) return;
        setCategories(data.categories || []);
        setProducts(data.products || []);
        setTotal(data.total || 0);
        trackEvent("view_item_list", {
          item_list_name: category || "catalogo_general",
          results_count: data.total || 0,
        });
      } catch {
        if (active) setProducts([]);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [category, collection, purity, minPrice, maxPrice, inStockOnly, sort, q]);

  function clearFilters() {
    if (!initialCategory) setCategory("");
    setCollection("");
    setPurity("");
    setMinPrice("");
    setMaxPrice("");
    setInStockOnly(false);
    setQ("");
    setSort("featured");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Encabezado */}
      <div className="border-b border-[#C7CBD0]/50 pb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#B7A18A] uppercase">
          Catálogo Oficial · Plata Ley 925 y 950
        </p>
        <h1 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">
          {categoryTitle || "Todas las Joyas"}
        </h1>
        {categoryDescription && (
          <p className="mt-2 max-w-2xl text-sm text-[#555B61]">
            {categoryDescription}
          </p>
        )}
      </div>

      {/* Barra de filtros */}
      <div className="mt-6 rounded-lg border border-[#C7CBD0]/50 bg-white p-4">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#555B61]" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar (ej. anillo 950, topos, manilla...)"
              className="w-full rounded-md border border-[#C7CBD0] bg-[#F7F6F2] py-2 pr-3 pl-9 text-sm focus:border-[#17191C] focus:bg-white focus:outline-none"
            />
          </div>

          {!initialCategory && (
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filtrar por categoría"
              className="rounded-md border border-[#C7CBD0] bg-white px-3 py-2 text-sm focus:border-[#17191C] focus:outline-none"
            >
              <option value="">Todas las categorías</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          )}

          <select
            value={purity}
            onChange={(e) => setPurity(e.target.value)}
            aria-label="Filtrar por ley de plata"
            className="rounded-md border border-[#C7CBD0] bg-white px-3 py-2 text-sm focus:border-[#17191C] focus:outline-none"
          >
            <option value="">Todas las leyes (925 y 950)</option>
            <option value="925">Plata Ley 925</option>
            <option value="950">Plata Ley 950</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Ordenar productos"
            className="rounded-md border border-[#C7CBD0] bg-white px-3 py-2 text-sm focus:border-[#17191C] focus:outline-none"
          >
            <option value="featured">Destacados</option>
            <option value="newest">Más recientes</option>
            <option value="price_asc">Precio: menor a mayor</option>
            <option value="price_desc">Precio: mayor a menor</option>
          </select>

          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              step={10000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Máx. COP"
              className="w-full rounded-md border border-[#C7CBD0] bg-white px-3 py-2 text-sm focus:border-[#17191C] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EEF1] pt-3 text-xs text-[#555B61]">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 accent-[#17191C]"
              />
              <span>Solo disponibles en inventario</span>
            </label>
            <span className="inline-flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {loading ? "Cargando..." : `${total} piezas encontradas`}
            </span>
          </div>

          {(purity || maxPrice || minPrice || inStockOnly || q || collection) && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 font-medium text-[#17191C] underline hover:text-[#B7A18A]"
            >
              <X className="h-3.5 w-3.5" /> Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Grid de productos / Skeleton / Vacío */}
      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="animate-pulse overflow-hidden rounded-lg border border-[#C7CBD0]/40 bg-white"
            >
              <div className="aspect-[4/5] bg-[#E8EEF1]" />
              <div className="space-y-2 p-4">
                <div className="h-3 w-1/3 rounded bg-[#E8EEF1]" />
                <div className="h-5 w-3/4 rounded bg-[#E8EEF1]" />
                <div className="h-4 w-1/2 rounded bg-[#E8EEF1]" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="mt-12 rounded-lg border border-[#C7CBD0]/50 bg-white p-12 text-center">
          <Filter className="mx-auto h-8 w-8 text-[#555B61]" />
          <h2 className="font-display mt-3 text-2xl font-semibold">
            No encontramos piezas con estos filtros
          </h2>
          <p className="mt-2 text-sm text-[#555B61]">
            Prueba ajustando la ley de plata, el rango de precio o explorando
            todo nuestro catálogo.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-md bg-[#17191C] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F7F6F2] uppercase hover:bg-[#555B61]"
          >
            Ver todas las piezas
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
