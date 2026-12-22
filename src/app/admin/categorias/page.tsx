import AdminShell from "@/app/admin/AdminShell";
import { getCategories } from "@/lib/data";
import { deleteCategory } from "@/app/admin/product-actions";
import { CategoryForm } from "@/app/admin/CategoryForm";

export const metadata = { title: "Categorias — Admin" };
export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ salvo?: string; editar?: string }>;
}) {
  const params = await searchParams;
  const categories = await getCategories();
  const editing = params.editar
    ? categories.find((c) => c.id === params.editar) ?? null
    : null;

  return (
    <AdminShell active="/admin/categorias">
      <div className="mx-auto max-w-4xl space-y-8">
        <h1 className="text-2xl font-extrabold text-gray-900">Categorias</h1>

        {params.salvo && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
            Categoria salva com sucesso.
          </div>
        )}

        <CategoryForm
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
          category={editing}
        />

        {categories.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
            Nenhuma categoria cadastrada. Sugestões iniciais: Parafusos,
            Porcas, Arruelas, Buchas e fixadores, Ferramentas, Acessórios.
          </div>
        ) : (
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li
                key={cat.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3"
              >
                <div>
                  <p className="font-semibold text-gray-900">{cat.name}</p>
                  {cat.description && (
                    <p className="text-sm text-gray-500">{cat.description}</p>
                  )}
                </div>
                <div className="flex shrink-0 gap-2">
                  <a
                    href={`/admin/categorias?editar=${cat.id}`}
                    className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-amber-500"
                  >
                    Editar
                  </a>
                  <form action={deleteCategory}>
                    <input type="hidden" name="id" value={cat.id} />
                    <button
                      type="submit"
                      className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Excluir
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminShell>
  );
}