"use client";

import { useActionState } from "react";
import { LockKeyhole } from "lucide-react";
import { login } from "@/actions/admin/auth";
import { Spinner } from "@/components/ui/form";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  const input = "block w-full rounded-xl border border-ink-200 px-3.5 py-3 text-sm focus:border-ink-900 focus:ring-4 focus:ring-saffron-200/60 focus:outline-none";
  return (
    <form action={action} className="space-y-4">
      {state?.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {state.error}
        </p>
      )}
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-semibold text-ink-800">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required className={input} />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="password" className="text-sm font-semibold text-ink-800">
          Password
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={input} />
      </div>
      <button type="submit" disabled={pending} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink-900 font-semibold text-white hover:bg-ink-800 disabled:opacity-60">
        {pending ? <Spinner /> : <LockKeyhole className="size-4" aria-hidden="true" />}
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
