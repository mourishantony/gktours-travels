"use client";

import { useEffect, useMemo, useState } from "react";
import { VehicleCard } from "./VehicleCard";
import { TARIFF_TABS, type TariffTab } from "@/lib/content";
import { cn } from "@/lib/format";
import { tariffView, type PublicVehicle } from "@/lib/tariff";

const SEAT_FILTERS = [
  { id: "all", label: "All seats", test: () => true },
  { id: "4", label: "4 seats", test: (n: number) => n <= 4 },
  { id: "6-7", label: "6–7 seats", test: (n: number) => n >= 5 && n <= 8 },
  { id: "14", label: "14+ seats", test: (n: number) => n >= 9 },
] as const;

export function FleetShowcase({ vehicles, whatsapp, syncHash = false }: { vehicles: PublicVehicle[]; whatsapp: string; syncHash?: boolean }) {
  const [tab, setTab] = useState<TariffTab>("local");
  const [seats, setSeats] = useState<(typeof SEAT_FILTERS)[number]["id"]>("all");

  // On /fleet, deep links like /fleet#airport open the matching tariff tab.
  useEffect(() => {
    if (!syncHash) return;
    const apply = () => {
      const id = window.location.hash.slice(1);
      if (TARIFF_TABS.some((t) => t.id === id)) setTab(id as TariffTab);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [syncHash]);

  const seatTest = SEAT_FILTERS.find((s) => s.id === seats)!.test;
  const visible = useMemo(() => vehicles.filter((v) => tariffView(v, tab) && seatTest(v.seats)), [vehicles, tab, seatTest]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Tariff type" className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex gap-1 rounded-full bg-ink-50 p-1">
            {TARIFF_TABS.map((t) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                aria-controls="fleet-panel"
                onClick={() => setTab(t.id)}
                className={cn(
                  "rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all",
                  tab === t.id ? "bg-ink-900 text-white shadow-soft" : "text-ink-600 hover:text-ink-950",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filter by seats">
          {SEAT_FILTERS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={seats === s.id}
              onClick={() => setSeats(s.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                seats === s.id ? "border-saffron-500 bg-saffron-50 text-saffron-700" : "border-ink-100 bg-white text-ink-600 hover:border-ink-300",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div id="fleet-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8">
        {visible.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((v) => (
              <li key={v.id}>
                <VehicleCard vehicle={v} tab={tab} whatsapp={whatsapp} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-3xl border border-dashed border-ink-200 p-10 text-center text-ink-500">No vehicles match this filter for the selected tariff.</p>
        )}
      </div>
    </div>
  );
}
