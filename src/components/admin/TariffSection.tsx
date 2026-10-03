"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/format";

/** A tariff block that can be switched on/off; disabled fields are not submitted. */
export function TariffSection({ name, title, description, defaultEnabled, children }: { name: string; title: string; description: string; defaultEnabled: boolean; children: ReactNode }) {
  const [enabled, setEnabled] = useState(defaultEnabled);
  return (
    <section className={cn("rounded-2xl border p-5 transition-colors sm:p-6", enabled ? "border-ink-200 bg-white" : "border-dashed border-ink-200 bg-ink-50/50")}>
      <label className="flex cursor-pointer items-start justify-between gap-4">
        <span>
          <span className="block font-bold text-ink-950">{title}</span>
          <span className="block text-sm text-ink-500">{description}</span>
        </span>
        <span className="relative inline-flex shrink-0 items-center">
          <input type="checkbox" name={name} checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="peer sr-only" />
          <span className="h-6 w-11 rounded-full bg-ink-200 transition-colors peer-checked:bg-ink-900 peer-focus-visible:ring-4 peer-focus-visible:ring-saffron-200" />
          <span className="absolute left-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
          <span className="sr-only">Offer {title}</span>
        </span>
      </label>
      <fieldset disabled={!enabled} className={cn("mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4", !enabled && "hidden")}>
        {children}
      </fieldset>
    </section>
  );
}
