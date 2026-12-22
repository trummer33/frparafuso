import Link from "next/link";
import { formatPrice } from "@/lib/types";
import type { Product } from "@/lib/types";

/** Card de produto para o catálogo e vitrines. */
export default function ProductCard({ product }: { product: Product }) {
  const href = `/produtos/${product.id}`;
  return (
    <article className="fr-card group flex flex-col">
      <Link href={href} className="block aspect-square overflow-hidden bg-gray-100">
        {product.image_url ? (
          /* eslint-disable @next/next/no-img-element */
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-50">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.4" aria-hidden="true">
              <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
            </svg>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {product.category && (
          <span className="text-xs font-semibold uppercase tracking-wider text-orange-600">
            {product.category.name}
          </span>
        )}
        <Link href={href}>
          <h3 className="mt-1 line-clamp-2 font-bold text-gray-900 transition-colors group-hover:text-orange-600">
            {product.name}
          </h3>
        </Link>

        <dl className="mt-2 space-y-0.5 text-sm text-gray-600">
          {product.dimensions && (
            <div className="flex gap-1">
              <dt className="font-medium text-gray-500">Medida:</dt>
              <dd className="truncate">{product.dimensions}</dd>
            </div>
          )}
          {product.brand && (
            <div className="flex gap-1">
              <dt className="font-medium text-gray-500">Marca:</dt>
              <dd className="truncate">{product.brand}</dd>
            </div>
          )}
          {product.code && (
            <div className="flex gap-1">
              <dt className="font-medium text-gray-500">Cód.:</dt>
              <dd className="truncate font-mono text-xs">{product.code}</dd>
            </div>
          )}
        </dl>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-sm font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>
          <Link
            href={`/orcamento?produto=${product.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f1e35] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-500"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Adicionar à cotação
          </Link>
        </div>
      </div>
    </article>
  );
}