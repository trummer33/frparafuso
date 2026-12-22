"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import type { QuoteItem } from "@/lib/types";

/**
 * Carrinho de solicitação de orçamento.
 * Estado da sessão do navegador (não é banco de dados — é apenas a
 * lista que o cliente monta antes de abrir o WhatsApp).
 */

interface CartState {
  items: QuoteItem[];
  add: (item: QuoteItem) => void;
  update: (index: number, patch: Partial<QuoteItem>) => void;
  remove: (index: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartState | null>(null);

const STORAGE_KEY = "fr_quote_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hidrata do sessionStorage e escuta pedidos de adição vindos
  // de botões renderizados no servidor (QuoteButton).
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // storage indisponível — segue com lista vazia
    }
    setHydrated(true);

    function onAdd(e: Event) {
      const detail = (e as CustomEvent<QuoteItem>).detail;
      if (!detail) return;
      setItems((prev) => {
        const exists = prev.some(
          (i) =>
            detail.product_id && i.product_id === detail.product_id
        );
        if (exists) return prev;
        return [...prev, detail];
      });
    }
    window.addEventListener("fr-cart-add", onAdd);
    return () => window.removeEventListener("fr-cart-add", onAdd);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignora
    }
  }, [items, hydrated]);

  const add = useCallback((item: QuoteItem) => {
    setItems((prev) => {
      const exists = item.product_id
        ? prev.some((i) => i.product_id === item.product_id)
        : false;
      if (exists) return prev;
      return [...prev, item];
    });
  }, []);

  const update = useCallback((index: number, patch: Partial<QuoteItem>) => {
    setItems((prev) =>
      prev.map((it, i) => (i === index ? { ...it, ...patch } : it))
    );
  }, []);

  const remove = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <CartContext.Provider value={{ items, add, update, remove, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}

/** Adiciona um item à solicitação (dispatch de evento para o provider). */
export function addItem(item: QuoteItem): void {
  window.dispatchEvent(new CustomEvent("fr-cart-add", { detail: item }));
}