"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, type LoginState } from "@/app/admin/actions";
import Logo from "@/components/Logo";

const initialState: LoginState = {};

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <div className="fr-dark-texture flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="rounded-2xl border border-gray-800 bg-white p-8 shadow-2xl">
          <div className="flex justify-center">
            <Logo size={48} />
          </div>
          <h1 className="mt-6 text-center text-xl font-extrabold text-gray-900">
            Painel administrativo
          </h1>
          <p className="mt-1 text-center text-sm text-gray-500">
            Acesso restrito à equipe da loja.
          </p>

          <form action={formAction} className="mt-8 space-y-4">
            <div>
              <label htmlFor="password" className="field-label">
                Senha de administrador
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className="field"
                autoComplete="current-password"
                required
              />
            </div>

            {state.error && (
              <p
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
                role="alert"
              >
                {state.error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="btn-dark w-full"
            >
              {pending ? "Entrando…" : "Entrar"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          <Link href="/" className="underline hover:text-gray-300">
            ← Voltar ao site
          </Link>
        </p>
      </div>
    </div>
  );
}