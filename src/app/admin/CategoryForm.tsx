"use client";

import { useActionState } from "react";
import { saveCategory } from "@/app/admin/product-actions";
import type { Category } from "@/lib/types";

const initialState: { error?: string } = {};

export function CategoryForm({
  category,
}: {
  categories: { id: string; name: string }[];
  category: Category | null;
}) {
  const [state, formAction, pending] = useActionState(
    saveCategory,
    initialState
  );

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="text-lg font-bold text-gray-900">
        {category ? `Editar: ${category.name}` : "Nova categoria"}
      </h2>
      <form action={formAction} className="mt-5 space-y-4">
        {category && <input type="hidden" name="id" value={category.id} />}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="cat-name">
              Nome *
            </label>
            <input
              id="cat-name"
              name="name"
              className="field"
              defaultValue={category?.name ?? ""}
              required
              placeholder="Ex.: Parafusos"
            />
          </div>
          <div>
            <label className="field-label" htmlFor="cat-position">
              Ordem de exibição
            </label>
            <input
              id="cat-position"
              name="position"
              type="number"
              className="field"
              defaultValue={category?.position ?? 0}
            />
          </div>
        </div>
        <div>
          <label className="field-label" htmlFor="cat-description">
            Descrição curta (opcional)
          </label>
          <input
            id="cat-description"
            name="description"
            className="field"
            defaultValue={category?.description ?? ""}
          />
        </div>

        {state.error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
            {state.error}
          </p>
        )}

        <div className="flex gap-3">
          <button type="submit" disabled={pending} className="btn-primary">
            {pending ? "Salvando…" : category ? "Salvar alterações" : "Adicionar categoria"}
          </button>
          {category && (
            <a href="/admin/categorias" className="btn-outline">
              Cancelar edição
            </a>
          )}
        </div>
      </form>
    </section>
  );
}