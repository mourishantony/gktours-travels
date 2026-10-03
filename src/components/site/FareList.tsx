"use client";

import { Check, Fuel, Luggage, Snowflake, Users } from "lucide-react";
import type { Fare } from "@/db/schema";
import { formatINR, whatsappHref } from "@/lib/format";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Per-vehicle fixed fares. "Select" pre-fills the vehicle in the booking form on the page. */
export function FareList({ fares, formSelectId, whatsapp, tourTitle }: { fares: Fare[]; formSelectId: string; whatsapp: string; tourTitle: string }) {
  const cheapest = Math.min(...fares.map((f) => f.price));

  function select(label: string) {
    const el = document.getElementById(formSelectId) as HTMLSelectElement | null;
    if (!el) return;
    el.value = label;
    el.dispatchEvent(new Event("change", { bubbles: true }));
    el.closest("form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => el.focus({ preventScroll: true }), 400);
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {fares.map((f) => {
        const wa = whatsappHref(whatsapp, `Hi, I'd like to book "${tourTitle}" in a ${f.label} (${formatINR(f.price)}).`);
        return (
          <li key={`${f.label}-${f.price}`} className="relative flex flex-col rounded-3xl border border-ink-100 bg-white p-5 shadow-soft">
            {f.price === cheapest && <span className="absolute -top-2.5 right-5 rounded-full bg-saffron-500 px-2.5 py-0.5 text-[0.7rem] font-bold text-ink-950">Best value</span>}
            <p className="text-xs font-semibold text-saffron-600">{f.type}</p>
            <h3 className="mt-0.5 font-sans font-bold text-ink-950">{f.label}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-600">
              <li className="flex items-center gap-1">
                <Users className="size-3.5" aria-hidden="true" /> {f.seats} seats
              </li>
              {!/non a\/c/i.test(f.label + f.type) && (
                <li className="flex items-center gap-1">
                  <Snowflake className="size-3.5" aria-hidden="true" /> A/C
                </li>
              )}
              <li className="flex items-center gap-1">
                <Luggage className="size-3.5" aria-hidden="true" /> Luggage space
              </li>
              <li className="flex items-center gap-1">
                <Fuel className="size-3.5" aria-hidden="true" /> Fuel included
              </li>
            </ul>
            <div className="mt-4 flex items-end justify-between gap-3 border-t border-dashed border-ink-100 pt-4">
              <p>
                <span className="block text-[0.7rem] text-ink-500">All-inclusive fare</span>
                <span className="font-display text-2xl font-semibold text-ink-950">{formatINR(f.price)}</span>
              </p>
              <div className="flex gap-1.5">
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`Book ${f.label} on WhatsApp`} className="grid size-10 place-items-center rounded-full border border-ink-100 text-whatsapp hover:border-whatsapp hover:bg-whatsapp hover:text-white">
                    <WhatsAppIcon className="size-4.5" />
                  </a>
                )}
                <button type="button" onClick={() => select(f.label)} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink-900 px-4 text-sm font-semibold text-white hover:bg-saffron-500 hover:text-ink-950">
                  <Check className="size-4" aria-hidden="true" /> Select
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
