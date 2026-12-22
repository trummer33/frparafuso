"use client";

import Link from "next/link";
import { addItem } from "@/components/CartContext";
import type { Product } from "@/lib/types";

/**
 * Botão "Solicitar orçamento": adiciona o produto à solicitação atual
 * e leva o cliente para a página de orçamento.
 */
export default function QuoteButton({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  function onClick() {
    // Se a solicitação ainda não tem itens, apenas navega (form aberto).
    // O item é adicionado ao carrinho de solicitação para pré-preencher.
    addItem({
      product_id: product.id,
      product_name: product.name,
      quantity: "",
      measure: product.dimensions ?? "",
      brand: product.brand ?? "",
      notes: "",
    });
  }

  return (
    <Link href="/orcamento" onClick={onClick} className={className}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 10h8m-8 4h5m-9 6l3-3h11a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14z" />
      </svg>
      Solicitar orçamento
    </Link>
  );
}