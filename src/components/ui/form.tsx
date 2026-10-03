import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/** `compact` uses a smaller font on phones (date/time pickers in half-width columns). */
export function inputClass(invalid?: boolean, className?: string, compact = false) {
  return cn(
    "block w-full min-w-0 rounded-2xl border bg-white px-3 py-3 text-ink-950 placeholder:text-ink-400 transition-colors sm:px-4",
    compact ? "text-sm sm:text-[0.95rem]" : "text-[0.95rem]",
    "focus:border-ink-900 focus:ring-4 focus:ring-saffron-200/60 focus:outline-none",
    invalid ? "border-red-400 bg-red-50/40" : "border-ink-200 hover:border-ink-300",
    className,
  );
}

export function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink-800">
        {label}
        {required && (
          <span className="ml-0.5 text-saffron-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-ink-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** aria wiring for an input inside <Field>. */
export function fieldAria(id: string, error?: string, hint?: string) {
  return {
    id,
    name: id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  } as const;
}

export function Spinner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-4 animate-spin", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
