import AdminShell from "@/app/admin/AdminShell";
import Link from "next/link";
import { getAdminClient, isSupabaseConfigured } from "@/lib/supabase";
import { getCategories } from "@/lib/data";
import { formatPrice } from "@/lib/types";
import type { Product } from "@/lib/types";
import { deleteProduct } from "@/app/admin/product-actions";

export const metadata = { title: "Produtos — Admin" };
export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ salvo?: string; editar?: string }>;
}) {
  const params = await searchParams;
  const editId = params.editar ?? "";

  let products: Product[] = [];
  const categories = await getCategories();

  if (isSupabaseConfigured()) {
    const supabase = getAdminClient();
    if (supabase) {
      const { data } = await supabase
        .from("products")
        .select("*, category:categories(*)")
        .order("created_at", { ascending: false })
        .limit(300);
      products = (data as Product[]) ?? [];
    }
  }

  const editing = editId
    ? products.find((p) => p.id === editId) ?? null
    : null;

  return (
    <AdminShell active="/admin/produtos">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold text-gray-900">Produtos</h1>
          <p className="text-sm text-gray-500">
            {products.length} produto{products.length === 1 ? "" : "s"} cadastrado
            {products.length === 1 ? "" : "s"}
          </p>
        </div>

        {params.salvo && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
            Produto salvo com sucesso.
          </div>
        )}

        {/* Formulário de cadastro/edição */}
        <ProductForm
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
          product={editing}
        />

        {/* Lista */}
        {products.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center text-gray-500">
            Nenhum produto cadastrado ainda. Use o formulário acima para
            adicionar o primeiro.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-3xl text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-4 py-3">Produto</th>
                  <th className="px-4 py-3">Categoria</th>
                  <th className="px-4 py-3">Código</th>
                  <th className="px-4 py-3">Preço</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-gray-100">
                          {product.image_url && (
                            /* eslint-disable @next/next/no-img-element */
                            <img
                              src={product.image_url}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {product.name}
                          </p>
                          {product.is_featured && (
                            <span className="text-xs font-semibold text-amber-600">
                              ★ Em destaque
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {product.category?.name ?? "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">
                      {product.code || "—"}
                    </td>
                    <td className="px-4 py-3 text-gray-900">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          product.is_active
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {product.is_active ? "Ativo" : "Inativo"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/produtos?editar=${product.id}`}
                          className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-amber-500"
                        >
                          Editar
                        </Link>
                        <form action={deleteProduct}>
                          <input type="hidden" name="id" value={product.id} />
                          <button
                            type="submit"
                            className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            Excluir
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

import { ProductForm } from "@/app/admin/ProductForm";