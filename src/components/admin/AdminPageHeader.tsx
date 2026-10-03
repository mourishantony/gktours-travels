import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, CheckCircle2, Plus } from "lucide-react";

export function AdminPageHeader({ title, description, backHref, newHref, newLabel = "Add new", actions }: { title: string; description?: ReactNode; backHref?: string; newHref?: string; newLabel?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {backHref && (
          <Link href={backHref} className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-ink-900">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back
          </Link>
        )}
        <h1 className="font-sans text-2xl font-bold tracking-tight text-ink-950">{title}</h1>
        {description && <p className="mt-1 text-sm text-ink-500">{description}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        {actions}
        {newHref && (
          <Link href={newHref} className="inline-flex h-10 items-center gap-2 rounded-xl bg-saffron-500 px-4 text-sm font-semibold text-ink-950 hover:bg-saffron-400">
            <Plus className="size-4" aria-hidden="true" /> {newLabel}
          </Link>
        )}
      </div>
    </div>
  );
}

/** Success banner driven by ?saved=1 / ?deleted=1 after redirects. */
export function Flash({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const msg = searchParams.saved ? "Saved — the website has been updated." : searchParams.deleted ? "Deleted." : null;
  if (!msg) return null;
  return (
    <p role="status" className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
      <CheckCircle2 className="size-4" aria-hidden="true" /> {msg}
    </p>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-ink-200 bg-white p-10 text-center text-sm text-ink-500">{children}</div>;
}

export const tableWrap = "relative overflow-x-auto rounded-2xl border border-ink-100 bg-white";
export const th = "px-4 py-3 text-left text-xs font-semibold tracking-wide text-ink-500 uppercase";
export const td = "px-4 py-3 align-middle";
