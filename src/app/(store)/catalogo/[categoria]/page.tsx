import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CatalogClient } from "@/components/store/CatalogClient";

interface CategoryPageProps {
  params: Promise<{ categoria: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { categoria } = await params;
  const cat = await prisma.category.findUnique({ where: { slug: categoria } });
  if (!cat) return { title: "Categoría no encontrada" };
  return {
    title: `${cat.name} en Plata Ley 925 y 950`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categoria } = await params;
  const cat = await prisma.category.findUnique({ where: { slug: categoria } });
  if (!cat) notFound();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#555B61]">
          Cargando {cat.name}...
        </div>
      }
    >
      <CatalogClient
        initialCategory={cat.slug}
        categoryTitle={cat.name}
        categoryDescription={cat.description || undefined}
      />
    </Suspense>
  );
}
