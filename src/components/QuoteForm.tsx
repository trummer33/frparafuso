"use client";

import { useState } from "react";
import { useCart, addItem } from "@/components/CartContext";
import type { QuoteItem } from "@/lib/types";

/**
 * Formulário de solicitação de orçamento.
 * - Permite vários produtos em uma mesma solicitação.
 * - Permite solicitar produto fora do catálogo.
 * - Valida os campos e monta uma mensagem organizada.
 * - Abre o WhatsApp para o cliente confirmar o envio (não "envia sozinho").
 * - Registra a solicitação no banco via API (melhor esforço).
 */

interface FormState {
  name: string;
  phone: string;
  notes: string;
}

const emptyDraftItem: QuoteItem = {
  product_id: null,
  product_name: "",
  quantity: "",
  measure: "",
  brand: "",
  notes: "",
};

export default function QuoteForm({
  whatsappNumber,
}: {
  whatsappNumber?: string | null;
}) {
  const { items, update, remove, clear } = useCart();
  const [form, setForm] = useState<FormState>({ name: "", phone: "", notes: "" });
  const [draft, setDraft] = useState<QuoteItem>(emptyDraftItem);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  // WhatsApp number can be passed as prop; otherwise falls back to env at runtime
  const waNumber =
    whatsappNumber ??
    process.env.NEXT_PUBLIC_WHATSAPP ??
    "";

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Informe seu nome.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      next.phone = "Informe um telefone válido com DDD.";
    }
    if (items.length === 0) {
      next.items = "Adicione pelo menos um produto à solicitação.";
    }
    items.forEach((item, i) => {
      if (!item.product_name.trim()) {
        next[`item_${i}_name`] = "Informe o produto.";
      }
      const qty = Number(item.quantity);
      if (!item.quantity.trim() || !Number.isFinite(qty) || qty <= 0) {
        next[`item_${i}_qty`] = "Quantidade inválida.";
      }
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildMessage(): string {
    const lines: string[] = [];
    lines.push("Olá! Gostaria de solicitar um orçamento.");
    lines.push("");
    items.forEach((item, i) => {
      lines.push(`${i + 1}. Produto: ${item.product_name.trim()}`);
      if (item.quantity.trim()) lines.push(`   Quantidade: ${item.quantity.trim()}`);
      if (item.measure.trim()) lines.push(`   Medida: ${item.measure.trim()}`);
      if (item.brand.trim()) lines.push(`   Marca: ${item.brand.trim()}`);
      if (item.notes.trim()) lines.push(`   Observações: ${item.notes.trim()}`);
      lines.push("");
    });
    if (form.notes.trim()) {
      lines.push(`Observações gerais: ${form.notes.trim()}`);
      lines.push("");
    }
    lines.push(`Nome: ${form.name.trim()}`);
    lines.push(`Telefone: ${form.phone.trim()}`);
    return lines.join("\n");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setSending(true);

    // Registra a solicitação no banco (melhor esforço; falha não bloqueia o WhatsApp)
    try {
      await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: form.name.trim(),
          customer_phone: form.phone.trim(),
          items,
          notes: form.notes.trim() || null,
        }),
      });
    } catch {
      // silencioso: o envio principal é pelo WhatsApp
    }

    // Abre o WhatsApp para o cliente confirmar o envio
    const message = encodeURIComponent(buildMessage());
    const digits = waNumber.replace(/\D/g, "");
    const url = digits
      ? `https://wa.me/${digits}?text=${message}`
      : `https://wa.me/?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");

    clear();
    setForm({ name: "", phone: "", notes: "" });
    setSending(false);
  }

  function addDraftItem(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.product_name.trim()) {
      setErrors((prev) => ({ ...prev, draft_name: "Informe o produto." }));
      return;
    }
    addItem({ ...draft });
    setDraft(emptyDraftItem);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.draft_name;
      return next;
    });
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-10" noValidate>
      {errors.items && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
          {errors.items}
        </p>
      )}

      {/* ============ Itens da solicitação ============ */}
      <section>
        <h2 className="text-lg font-bold text-gray-900">Produtos da solicitação</h2>
        <p className="mt-1 text-sm text-gray-500">
          Você chegou aqui por um botão de orçamento? O produto já deve estar
          listado abaixo. Pode adicionar quantos quiser.
        </p>

        {items.length > 0 && (
          <ul className="mt-4 space-y-4">
            {items.map((item, i) => (
              <li
                key={`${item.product_id ?? "custom"}-${i}`}
                className="rounded-xl border border-gray-200 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <label className="field-label" htmlFor={`item-name-${i}`}>
                      Produto
                    </label>
                    <input
                      id={`item-name-${i}`}
                      className="field"
                      value={item.product_name}
                      onChange={(e) => update(i, { product_name: e.target.value })}
                      placeholder="Nome do produto"
                      required
                    />
                    {errors[`item_${i}_name`] && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors[`item_${i}_name`]}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(i)}
                    aria-label={`Remover ${item.product_name || "produto"}`}
                    className="mt-7 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-300 text-gray-500 transition-colors hover:border-red-400 hover:text-red-600"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" />
                    </svg>
                  </button>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="field-label" htmlFor={`item-qty-${i}`}>
                      Quantidade *
                    </label>
                    <input
                      id={`item-qty-${i}`}
                      className="field"
                      inputMode="numeric"
                      value={item.quantity}
                      onChange={(e) => update(i, { quantity: e.target.value })}
                      placeholder="Ex.: 100"
                      required
                    />
                    {errors[`item_${i}_qty`] && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors[`item_${i}_qty`]}</p>
                    )}
                  </div>
                  <div>
                    <label className="field-label" htmlFor={`item-measure-${i}`}>
                      Medida / especificação
                    </label>
                    <input
                      id={`item-measure-${i}`}
                      className="field"
                      value={item.measure}
                      onChange={(e) => update(i, { measure: e.target.value })}
                      placeholder="Ex.: M10 x 60mm"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor={`item-brand-${i}`}>
                      Marca desejada
                    </label>
                    <input
                      id={`item-brand-${i}`}
                      className="field"
                      value={item.brand}
                      onChange={(e) => update(i, { brand: e.target.value })}
                      placeholder="Opcional"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="field-label" htmlFor={`item-notes-${i}`}>
                    Observações do item
                  </label>
                  <input
                    id={`item-notes-${i}`}
                    className="field"
                    value={item.notes}
                    onChange={(e) => update(i, { notes: e.target.value })}
                    placeholder="Ex.: preciso de disponibilidade e valor"
                  />
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Adicionar item (produto do catálogo ou fora dele) */}
        <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">
          <h3 className="text-sm font-bold text-gray-700">
            Adicionar produto à solicitação
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Funciona para produtos do catálogo e também para itens que você não
            encontrou — descreva o que precisa.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="draft-name">
                Produto *
              </label>
              <input
                id="draft-name"
                className="field"
                value={draft.product_name}
                onChange={(e) => setDraft({ ...draft, product_name: e.target.value })}
                placeholder="Ex.: Parafuso sextavado"
              />
              {errors.draft_name && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.draft_name}</p>
              )}
            </div>
            <div>
              <label className="field-label" htmlFor="draft-measure">
                Medida / especificação
              </label>
              <input
                id="draft-measure"
                className="field"
                value={draft.measure}
                onChange={(e) => setDraft({ ...draft, measure: e.target.value })}
                placeholder="Ex.: M8"
              />
            </div>
          </div>
          <button type="button" onClick={addDraftItem} className="btn-dark mt-3 w-full sm:w-auto">
            + Adicionar produto
          </button>
        </div>
      </section>

      {/* ============ Dados do cliente ============ */}
      <section>
        <h2 className="text-lg font-bold text-gray-900">Seus dados</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="customer-name">
              Nome *
            </label>
            <input
              id="customer-name"
              className="field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              autoComplete="name"
              required
            />
            {errors.name && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
            )}
          </div>
          <div>
            <label className="field-label" htmlFor="customer-phone">
              Telefone / WhatsApp *
            </label>
            <input
              id="customer-phone"
              className="field"
              type="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="(67) 99999-9999"
              autoComplete="tel"
              required
            />
            {errors.phone && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
            )}
          </div>
        </div>
        <div className="mt-4">
          <label className="field-label" htmlFor="customer-notes">
            Observações adicionais
          </label>
          <textarea
            id="customer-notes"
            className="field min-h-24"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Qualquer informação extra que ajude no atendimento"
          />
        </div>
      </section>

      {/* ============ Envio ============ */}
      <div className="rounded-xl border border-orange-200 bg-amber-50 p-4 text-sm text-orange-900">
        Ao clicar em <strong>Enviar pelo WhatsApp</strong>, a mensagem com sua
        solicitação será aberta no WhatsApp para você confirmar o envio. Nada é
        enviado automaticamente sem a sua confirmação.
      </div>

      <button type="submit" disabled={sending} className="btn-whatsapp w-full text-base">
        {sending ? (
          "Preparando mensagem…"
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Enviar pelo WhatsApp
          </>
        )}
      </button>
    </form>
  );
}