"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import type { Category } from "@/lib/types";

/** Filtros do catálogo: categoria + ordenação. A busca textual fica no SearchBar. */
export default function CatalogFilters({
  categories,
  activeCategory,
  sort,
}: {
  categories: Pick<Category, "name" | "slug">[];
  activeCategory: string;
  sort: string;
  query: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function apply(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar por categoria"
      >
        <button
          type="button"
          onClick={() => apply("categoria", "")}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            !activeCategory
              ? "bg-[#0f1e35] text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:border-orange-500"
          }`}
        >
          Todos
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => apply("categoria", cat.slug)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              activeCategory === cat.slug
                ? "bg-[#0f1e35] text-white"
                : "border border-gray-300 bg-white text-gray-700 hover:border-orange-500"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <span className="whitespace-nowrap font-medium">Ordenar:</span>
        <select
          value={sort}
          onChange={(e) => apply("ordenar", e.target.value)}
          className="field !w-auto !py-2 text-sm"
          aria-label="Ordenar produtos"
        >
          <option value="recentes">Mais recentes</option>
          <option value="nome">Nome (A–Z)</option>
          <option value="nome_desc">Nome (Z–A)</option>
          <option value="marca">Marca</option>
        </select>
      </label>
    </div>
  );
}