"use client";

import Link from "next/link";
import { useState } from "react";

interface MobileMenuProps {
  categories: { name: string; slug: string }[];
  whatsapp: string | null;
}

export default function MobileMenu({ categories, whatsapp }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const digits = (whatsapp ?? "").replace(/\D/g, "");

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-700 text-gray-200 transition-colors hover:border-orange-500 hover:text-orange-400"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full border-b border-[#1e3050] bg-[#0f1e35] shadow-xl">
          <nav className="mx-auto max-w-7xl px-4 py-3" aria-label="Menu móvel">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 font-medium text-gray-200 hover:bg-[#1b2d4a] hover:text-orange-400"
            >
              Início
            </Link>
            <Link
              href="/produtos"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 font-medium text-gray-200 hover:bg-[#1b2d4a] hover:text-orange-400"
            >
              Todos os produtos
            </Link>
            {categories.length > 0 && (
              <>
                <p className="mt-2 px-4 text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Categorias
                </p>
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/produtos?categoria=${c.slug}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-2.5 text-gray-300 hover:bg-[#1b2d4a] hover:text-orange-400"
                  >
                    {c.name}
                  </Link>
                ))}
              </>
            )}
            <Link
              href="/contato"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 font-medium text-gray-200 hover:bg-[#1b2d4a] hover:text-orange-400"
            >
              Contato
            </Link>
            <Link
              href="/orcamento"
              onClick={() => setOpen(false)}
              className="btn-primary mt-3 mb-2 w-full"
            >
              Solicitar orçamento
            </Link>
            {digits && (
              <a
                href={`https://wa.me/${digits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mb-2 w-full"
              >
                Falar no WhatsApp
              </a>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}