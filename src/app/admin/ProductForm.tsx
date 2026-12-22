"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { saveProduct, uploadProductImage } from "@/app/admin/product-actions";
import type { Product } from "@/lib/types";

interface CategoryOption {
  id: string;
  name: string;
}

const initialState: { error?: string } = {};

export function ProductForm({
  categories,
  product,
}: {
  categories: CategoryOption[];
  product: Product | null;
}) {
  const [state, formAction, pending] = useActionState(saveProduct, initialState);
  const [uploadState, uploadAction] = useActionState(
    uploadProductImage,
    {}
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [imageUrl, setImageUrl] = useState(product?.image_url ?? "");
  const [specKeys, setSpecKeys] = useState<string[]>(
    product && Object.keys(product.specs ?? {}).length > 0
      ? Object.keys(product.specs)
      : [""]
  );
  const [specValues, setSpecValues] = useState<string[]>(
    product && Object.keys(product.specs ?? {}).length > 0
      ? Object.values(product.specs)
      : [""]
  );

  // Quando o upload termina, preenche o campo de URL da imagem
  useEffect(() => {
    if (uploadState.url) {
      setImageUrl(uploadState.url);
      if (formRef.current) {
        const hidden = formRef.current.querySelector<HTMLInputElement>(
          'input[name="image_url"]'
        );
        if (hidden) hidden.value = uploadState.url;
      }
    }
  }, [uploadState.url]);

  function addSpecRow() {
    setSpecKeys((prev) => [...prev, ""]);
    setSpecValues((prev) => [...prev, ""]);
  }
  function removeSpecRow(index: number) {
    setSpecKeys((prev) => prev.filter((_, i) => i !== index));
    setSpecValues((prev) => prev.filter((_, i) => i !== index));
  }
  function setSpecKey(index: number, value: string) {
    setSpecKeys((prev) => prev.map((k, i) => (i === index ? value : k)));
  }
  function setSpecValue(index: number, value: string) {
    setSpecValues((prev) => prev.map((v, i) => (i === index ? value : v)));
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="text-lg font-bold text-gray-900">
        {product ? `Editar: ${product.name}` : "Cadastrar novo produto"}
      </h2>

      <form ref={formRef} action={formAction} className="mt-5 space-y-5">
        {product && (
          <input type="hidden" name="id" value={product.id} />
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="p-name">
              Nome do produto *
            </label>
            <input
              id="p-name"
              name="name"
              className="field"
              defaultValue={product?.name ?? ""}
              required
              placeholder="Ex.: Parafuso sextavado zincado"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="p-category">
              Categoria
            </label>
            <select
              id="p-category"
              name="category_id"
              className="field"
              defaultValue={product?.category_id ?? ""}
            >
              <option value="">Sem categoria</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="p-code">
              Código / referência
            </label>
            <input
              id="p-code"
              name="code"
              className="field"
              defaultValue={product?.code ?? ""}
              placeholder="Ex.: PSX-10-60"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="p-dimensions">
              Medidas / dimensões
            </label>
            <input
              id="p-dimensions"
              name="dimensions"
              className="field"
              defaultValue={product?.dimensions ?? ""}
              placeholder="Ex.: M10 x 60mm"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="p-material">
              Material
            </label>
            <input
              id="p-material"
              name="material"
              className="field"
              defaultValue={product?.material ?? ""}
              placeholder="Ex.: Aço zincado"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="p-brand">
              Marca
            </label>
            <input
              id="p-brand"
              name="brand"
              className="field"
              defaultValue={product?.brand ?? ""}
              placeholder="Opcional"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="p-price">
              Preço (deixe vazio para “Consulte o preço”)
            </label>
            <input
              id="p-price"
              name="price"
              className="field"
              inputMode="decimal"
              defaultValue={product?.price ?? ""}
              placeholder="Ex.: 12.50"
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="p-description">
            Descrição
          </label>
          <textarea
            id="p-description"
            name="description"
            className="field min-h-20"
            defaultValue={product?.description ?? ""}
          />
        </div>

        {/* Especificações técnicas dinâmicas */}
        <div>
          <p className="field-label">Especificações técnicas</p>
          <div className="space-y-2">
            {specKeys.map((key, i) => (
              <div key={i} className="flex gap-2">
                <input
                  name="spec_key"
                  className="field flex-1"
                  value={key}
                  onChange={(e) => setSpecKey(i, e.target.value)}
                  placeholder="Campo (ex.: Rosca)"
                  aria-label={`Nome da especificação ${i + 1}`}
                />
                <input
                  name="spec_value"
                  className="field flex-1"
                  value={specValues[i] ?? ""}
                  onChange={(e) => setSpecValue(i, e.target.value)}
                  placeholder="Valor (ex.: M10 x 1.5)"
                  aria-label={`Valor da especificação ${i + 1}`}
                />
                <button
                  type="button"
                  onClick={() => removeSpecRow(i)}
                  className="shrink-0 rounded-lg border border-gray-300 px-3 text-gray-500 hover:border-red-400 hover:text-red-600"
                  aria-label="Remover especificação"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addSpecRow}
            className="mt-2 text-sm font-semibold text-amber-600 hover:text-amber-700"
          >
            + Adicionar especificação
          </button>
        </div>

        {/* Imagem */}
        <div>
          <p className="field-label">Fotografia</p>
          <input type="hidden" name="image_url" value={imageUrl} />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="file"
              accept="image/*"
              form="upload-image-form"
              className="field flex-1 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-gray-900 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white"
              aria-label="Arquivo de imagem do produto"
            />
            {uploadState.error && (
              <p className="text-sm font-medium text-red-600">
                {uploadState.error}
              </p>
            )}
            {uploadState.url && (
              <p className="text-sm font-medium text-emerald-600">
                Imagem anexada ✓
              </p>
            )}
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Selecione o arquivo e envie; a URL é aplicada ao produto ao salvar.
            Ou cole uma URL diretamente abaixo.
          </p>
          <input
            className="field mt-2"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Ou cole a URL da imagem (https://…)"
            aria-label="URL da imagem"
          />
          {product?.image_url && (
            /* eslint-disable @next/next/no-img-element */
            <img
              src={product.image_url}
              alt="Imagem atual do produto"
              className="mt-3 h-24 w-24 rounded-lg border border-gray-200 object-cover"
            />
          )}
        </div>

        {/* Formulário separado só do upload (fora do form do produto) */}
        <form
          id="upload-image-form"
          action={uploadAction}
          className="hidden"
          aria-hidden="true"
        >
          <input type="file" name="file" />
        </form>

        {/* Status */}
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              name="is_featured"
              defaultChecked={product?.is_featured ?? false}
              className="h-4 w-4 accent-amber-500"
            />
            Destacar na página inicial
          </label>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              name="is_active"
              defaultChecked={product?.is_active ?? true}
              className="h-4 w-4 accent-amber-500"
            />
            Produto ativo (visível no site)
          </label>
        </div>

        {state.error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
            {state.error}
          </p>
        )}

        <div className="flex gap-3">
          <button type="submit" disabled={pending} className="btn-primary">
            {pending ? "Salvando…" : product ? "Salvar alterações" : "Cadastrar produto"}
          </button>
          {product && (
            <a href="/admin/produtos" className="btn-outline">
              Cancelar edição
            </a>
          )}
        </div>
      </form>
    </section>
  );
}