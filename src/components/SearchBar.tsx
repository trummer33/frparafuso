"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useEffect, Suspense } from "react";

function SearchBarInner({ variant }: { variant?: "header" | "page" }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [term, setTerm] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    setTerm(searchParams.get("q") ?? "");
  }, [searchParams]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (term.trim()) params.set("q", term.trim());
    else params.delete("q");
    router.push(`${pathname}?${params.toString()}`);
  }

  const dark = variant === "header";

  return (
    <form onSubmit={onSubmit} role="search" aria-label="Buscar produtos" className="relative">
      <input
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Buscar por nome, código, marca ou medida…"
        aria-label="Buscar produtos"
        className={
          dark
            ? "w-full rounded-lg border border-gray-700 bg-gray-800 py-2.5 pl-10 pr-20 text-sm text-white placeholder-gray-400 transition-colors focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
            : "field pl-10 pr-20"
        }
      />
      <svg
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </svg>
      <button
        type="submit"
        className={`absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
          dark
            ? "bg-orange-500 text-gray-900 hover:bg-orange-400"
            : "bg-[#0f1e35] text-white hover:bg-gray-700"
        }`}
      >
        Buscar
      </button>
    </form>
  );
}

/**
 * Campo de busca de produtos.
 * Envia o termo para /produtos?q=... — a busca real acontece no servidor,
 * cobrindo nome, categoria, código, marca, medidas e especificações.
 */
export default function SearchBar({ variant }: { variant?: "header" | "page" }) {
  return (
    <Suspense
      fallback={
        <div className="h-10 w-full rounded-lg bg-gray-800/50" aria-hidden="true" />
      }
    >
      <SearchBarInner {...{ variant }} />
    </Suspense>
  );
}