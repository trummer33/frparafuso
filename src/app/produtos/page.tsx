import { Suspense } from "react";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import ProductCard from "@/components/ProductCard";
import CatalogFilters from "@/components/CatalogFilters";
import { getCategories, getProducts, getCategoryBySlug } from "@/lib/data";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Catálogo de parafusos, porcas, arruelas, buchas, ferramentas e acessórios. Busque por nome, código, marca ou medida.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    q?: string;
    categoria?: string;
    ordenar?: string;
  }>;
}

/** Busca no servidor: nome, código, marca, medidas, descrição e specs. */
function matchesQuery(
  product: {
    name: string;
    code?: string | null;
    brand?: string | null;
    dimensions?: string | null;
    description?: string | null;
    specs?: Record<string, string> | null;
    category?: { name: string } | null;
  },
  q: string
): boolean {
  const term = q.toLowerCase().trim();
  const fields = [
    product.name,
    product.code ?? "",
    product.brand ?? "",
    product.dimensions ?? "",
    product.description ?? "",
    product.category?.name ?? "",
    ...Object.entries(product.specs ?? {})
      .flatMap(([k, v]) => [k, String(v)]),
  ];
  return fields.some((f) => f.toLowerCase().includes(term));
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const q = params.q ?? "";
  const categorySlug = params.categoria ?? "";
  const sort = params.ordenar ?? "recentes";

  const [allProducts, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);
  const category = categorySlug
    ? await getCategoryBySlug(categorySlug)
    : null;

  // Filtra por categoria
  let filtered = category
    ? allProducts.filter((p) => p.category_id === category.id)
    : allProducts;

  // Busca textual
  if (q.trim()) {
    filtered = filtered.filter((p) => matchesQuery(p, q));
  }

  // Ordenação
  const sorted = [...filtered];
  switch (sort) {
    case "nome":
      sorted.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
      break;
    case "nome_desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name, "pt-BR"));
      break;
    case "marca":
      sorted.sort((a, b) =>
        (a.brand ?? "").localeCompare(b.brand ?? "", "pt-BR")
      );
      break;
    default:
      // "recentes" já vem da consulta
      break;
  }

  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            {category ? category.name : "Catálogo de produtos"}
          </h1>
          <p className="mt-2 text-gray-600">
            {category?.description ??
              "Busque por nome, código, marca, medida ou especificação."}
          </p>
        </header>

        <Suspense>
          <CatalogFilters
            categories={categories}
            activeCategory={category?.slug ?? ""}
            sort={sort}
            query={q}
          />
        </Suspense>

        <p className="mb-6 mt-2 text-sm text-gray-500" aria-live="polite">
          {sorted.length} {sorted.length === 1 ? "produto encontrado" : "produtos encontrados"}
          {q.trim() && (
            <>
              {" "}para <strong className="text-gray-700">“{q.trim()}”</strong>
            </>
          )}
        </p>

        {sorted.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {sorted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center">
            <p className="font-semibold text-gray-700">
              Nenhum produto encontrado.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Tente outro termo de busca, remova os filtros ou solicite um
              orçamento do produto que você precisa — trabalhamos com itens
              fora do catálogo.
            </p>
            <a href="/orcamento" className="btn-primary mt-6">
              Solicitar produto
            </a>
          </div>
        )}
      </div>
    </SiteShell>
  );
}