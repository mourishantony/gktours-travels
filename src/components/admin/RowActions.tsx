"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import { Spinner } from "@/components/ui/form";
import type { ActionState } from "@/lib/admin-actions";
import { cn } from "@/lib/format";

/** Delete with confirmation. `action` is a server action already bound to the row id. */
export function DeleteButton({ action, confirmText, label = "Delete", compact = false }: { action: () => Promise<ActionState | void>; confirmText: string; label?: string; compact?: boolean }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string>();
  return (
    <span className="inline-flex flex-col items-end">
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (!window.confirm(confirmText)) return;
          start(async () => {
            const res = await action();
            if (res && "error" in res && res.error) setError(res.error);
          });
        }}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50",
          compact ? "p-2" : "border border-red-200 px-3.5 py-2",
        )}
        aria-label={compact ? label : undefined}
        title={label}
      >
        {pending ? <Spinner /> : <Trash2 className="size-4" aria-hidden="true" />}
        {!compact && label}
      </button>
      {error && <span className="mt-1 max-w-56 text-right text-xs text-red-600">{error}</span>}
    </span>
  );
}

export function ToggleActiveButton({ active, action }: { active: boolean; action: (next: boolean) => Promise<void> }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => start(() => action(!active))}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors disabled:opacity-50",
        active ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100" : "bg-ink-100 text-ink-500 hover:bg-ink-200",
      )}
      title={active ? "Visible on website — click to hide" : "Hidden — click to publish"}
    >
      {pending ? <Spinner className="size-3" /> : active ? <Eye className="size-3.5" aria-hidden="true" /> : <EyeOff className="size-3.5" aria-hidden="true" />}
      {active ? "Live" : "Hidden"}
    </button>
  );
}

export function EditLink({ href }: { href: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 rounded-lg p-2 text-sm font-semibold text-ink-700 hover:bg-ink-50" title="Edit" aria-label="Edit">
      <Pencil className="size-4" aria-hidden="true" />
    </Link>
  );
}
