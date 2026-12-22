import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { getProductBySlugOrId } from "@/lib/data";
import { formatPrice } from "@/lib/types";
import QuoteButton from "@/components/QuoteButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductBySlugOrId(id);
  if (!product) return { title: "Produto não encontrado" };
  return {
    title: product.name,
    description:
      product.description ??
      `${product.name}${product.dimensions ? ` — ${product.dimensions}` : ""}. Solicite orçamento.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductBySlugOrId(id);
  if (!product) notFound();

  const specEntries = Object.entries(product.specs ?? {}).filter(
    ([, v]) => v !== null && v !== undefined && String(v).trim() !== ""
  );

  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Trilha de navegação */}
        <nav className="mb-6 text-sm text-gray-500" aria-label="Trilha">
          <Link href="/" className="hover:text-amber-600">Início</Link>
          <span className="mx-2">/</span>
          <Link href="/produtos" className="hover:text-amber-600">Produtos</Link>
          {product.category && (
            <>
              <span className="mx-2">/</span>
              <Link
                href={`/produtos?categoria=${product.category.slug}`}
                className="hover:text-amber-600"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span className="mx-2">/</span>
          <span className="font-medium text-gray-700">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Imagem */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
            {product.image_url ? (
              /* eslint-disable @next/next/no-img-element */
              <img
                src={product.image_url}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center">
                <svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.2" aria-hidden="true">
                  <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
            )}
          </div>

          {/* Informações */}
          <div>
            {product.category && (
              <Link
                href={`/produtos?categoria=${product.category.slug}`}
                className="text-sm font-semibold uppercase tracking-wider text-amber-600 hover:text-amber-700"
              >
                {product.category.name}
              </Link>
            )}
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </p>

            {product.description && (
              <p className="mt-5 leading-relaxed text-gray-600">
                {product.description}
              </p>
            )}

            {/* Ficha técnica */}
            {(product.material ||
              product.dimensions ||
              product.brand ||
              product.code ||
              specEntries.length > 0) && (
              <div className="mt-8 overflow-hidden rounded-xl border border-gray-200">
                <h2 className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm font-bold uppercase tracking-wider text-gray-700">
                  Especificações
                </h2>
                <dl className="divide-y divide-gray-100">
                  {product.code && (
                    <div className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                      <dt className="font-medium text-gray-500">Código</dt>
                      <dd className="font-mono text-gray-900">{product.code}</dd>
                    </div>
                  )}
                  {product.material && (
                    <div className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                      <dt className="font-medium text-gray-500">Material</dt>
                      <dd className="text-gray-900">{product.material}</dd>
                    </div>
                  )}
                  {product.dimensions && (
                    <div className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                      <dt className="font-medium text-gray-500">Medidas</dt>
                      <dd className="text-gray-900">{product.dimensions}</dd>
                    </div>
                  )}
                  {product.brand && (
                    <div className="flex justify-between gap-4 px-4 py-2.5 text-sm">
                      <dt className="font-medium text-gray-500">Marca</dt>
                      <dd className="text-gray-900">{product.brand}</dd>
                    </div>
                  )}
                  {specEntries.map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between gap-4 px-4 py-2.5 text-sm"
                    >
                      <dt className="font-medium capitalize text-gray-500">
                        {key.replace(/_/g, " ")}
                      </dt>
                      <dd className="text-right text-gray-900">{String(value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Ações */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuoteButton product={product} className="btn-primary flex-1 text-base" />
              <Link href="/orcamento" className="btn-outline">
                Solicitar outros produtos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}