"use client";

import { createContext, useActionState, useContext, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Save } from "lucide-react";
import type { ActionState } from "@/lib/admin-actions";
import { Spinner } from "@/components/ui/form";
import { cn } from "@/lib/format";

const ErrorsContext = createContext<Record<string, string>>({});
export const useFieldError = (name: string) => useContext(ErrorsContext)[name];

/** Wraps a server action with pending/error/success UI and per-field error context. */
export function AdminForm({
  action,
  children,
  submitLabel = "Save",
  className,
  footer,
}: {
  action: (state: ActionState, form: FormData) => Promise<ActionState>;
  children: ReactNode;
  submitLabel?: string;
  className?: string;
  footer?: ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className={cn("space-y-6", className)} noValidate>
      {state?.error && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">{state.error}</p>
            {state.fieldErrors && Object.keys(state.fieldErrors).length > 0 && (
              <ul className="mt-1 list-disc pl-4">
                {Object.entries(state.fieldErrors).map(([k, v]) => (
                  <li key={k}>{v}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
      {state?.success && (
        <div role="status" className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="size-4" aria-hidden="true" /> {state.success}
        </div>
      )}

      <ErrorsContext.Provider value={state?.fieldErrors ?? {}}>{children}</ErrorsContext.Provider>

      <div className="sticky bottom-0 z-10 -mx-1 flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 bg-white/95 px-1 py-4 backdrop-blur">
        <div>{footer}</div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-ink-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-ink-800 disabled:opacity-60"
        >
          {pending ? <Spinner /> : <Save className="size-4" aria-hidden="true" />}
          {pending ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
