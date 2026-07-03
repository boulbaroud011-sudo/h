"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/actions";

const initialState: LoginState = {};

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-24 sm:px-8">
      <h1 className="font-serif-brand text-2xl">Espace administrateur</h1>
      <p className="text-sm text-foreground/60">
        Connectez-vous pour gerer les photos, les produits et les avis clients.
      </p>

      <form action={formAction} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          Mot de passe
          <input
            type="password"
            name="password"
            required
            className="border border-line bg-white px-3 py-2 outline-none focus:border-[#1c1c1a]"
          />
        </label>

        {state.error && <p className="text-sm text-red-600">{state.error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="bg-[#1c1c1a] px-6 py-3 text-sm uppercase tracking-wide text-white disabled:opacity-60"
        >
          {pending ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
