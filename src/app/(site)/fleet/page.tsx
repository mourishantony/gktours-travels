import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { FleetShowcase } from "@/components/site/FleetShowcase";
import { DropFares } from "@/components/site/DropFares";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { getDropFares, getSettings, getVehicles } from "@/lib/data";
import { contactLinks } from "@/lib/contact";
import { TARIFF_TABS, type TariffTab } from "@/lib/content";
import { cn, formatINR } from "@/lib/format";
import { acLabel, airportView, tariffView, type PublicVehicle } from "@/lib/tariff";

export const metadata: Metadata = {
  title: "Fleet & Tariff — Cab Rates in Coimbatore",
  description:
    "Compare GK Tours & Travels cab tariffs in Coimbatore: local 10-hour packages, outstation per-day and per-km rates, and airport-to-hotel fares for sedans, SUVs and tempo travellers.",
  alternates: { canonical: "/fleet" },
};

export default async function FleetPage() {
  const [vehicles, settings, drops] = await Promise.all([getVehicles(), getSettings(), getDropFares()]);

  return (
    <>
      <PageHeader
        eyebrow="Fleet & tariff"
        title="Cab rates for every vehicle, published upfront"
        intro="Sedans, MUVs, SUVs and 14-seat tempo travellers for local duty, outstation trips and airport transfers. Compare the cards, or scan the full tariff tables below."
        image="/images/destinations/munnar.webp"
        crumbs={[{ label: "Fleet & Tariff" }]}
      />

      <section className="py-16 sm:py-20" aria-label="Vehicles">
        {/* Deep-link targets: /fleet#local, #outstation-day, #outstation-km, #airport */}
        {TARIFF_TABS.map((t) => (
          <span key={t.id} id={t.id} className="block scroll-mt-28" aria-hidden="true" />
        ))}
        <div className="container-x">
          <FleetShowcase vehicles={vehicles} whatsapp={settings.whatsapp} syncHash />
        </div>
      </section>

      <DropFares items={drops} callHref={contactLinks(settings).callHref} whatsapp={settings.whatsapp} className="pt-0 sm:pt-4" />

      <section className="bg-sand-100 py-16 sm:py-24" aria-labelledby="tariff-tables">
        <div className="container-x">
          <SectionHeading eyebrow="Full tariff" title={<span id="tariff-tables">Tariff tables</span>} intro="All fares in Indian rupees. Toll and parking charges are extra on every cab tariff." />

          <div className="mt-12 grid gap-10">
            {TARIFF_TABS.map((tab) => {
              const table = tab.id === "airport" ? airportTable(vehicles) : tariffTable(vehicles, tab.id);
              if (!table) return null;
              return (
                <div key={tab.id} id={`table-${tab.id}`} className="min-w-0 scroll-mt-28">
                  <h3 className="font-sans text-lg font-bold text-ink-950">{tab.label}</h3>
                  <div className="relative mt-4 overflow-x-auto rounded-3xl border border-ink-100 bg-white shadow-soft">
                    <table className="w-full min-w-[36rem] text-left text-sm">
                      <thead className="bg-ink-950 text-xs tracking-wide text-ink-100 uppercase">
                        <tr>
                          {/* Vehicle column stays pinned while the table scrolls sideways on phones. */}
                          <th scope="col" className="sticky left-0 z-10 bg-ink-950 px-4 py-3.5 font-semibold sm:px-5">
                            Vehicle
                          </th>
                          <th scope="col" className="px-4 py-3.5 font-semibold whitespace-nowrap sm:px-5">Seats</th>
                          {table.heads.map((h) => (
                            <th key={h} scope="col" className="px-4 py-3.5 font-semibold whitespace-nowrap sm:px-5">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink-100">
                        {table.rows.map(({ v, cells }) => (
                          <tr key={v.id} className="group">
                            <th
                              scope="row"
                              className="sticky left-0 z-10 min-w-36 max-w-44 bg-white px-4 py-3.5 font-semibold text-ink-950 shadow-[1px_0_0_var(--color-ink-100)] group-hover:bg-sand-50 sm:max-w-none sm:min-w-0 sm:px-5 sm:shadow-none"
                            >
                              {v.name}
                              {acLabel(v.ac) && <span className="ml-2 inline-block rounded-full bg-ink-50 px-2 py-0.5 text-[0.7rem] font-semibold text-ink-600">{acLabel(v.ac)}</span>}
                            </th>
                            <td className="px-4 py-3.5 text-ink-700 group-hover:bg-sand-50 sm:px-5">{v.seats}</td>
                            {cells.map((c, i) => (
                              <td key={i} className={cn("px-4 py-3.5 text-ink-700 group-hover:bg-sand-50 sm:px-5", i === 0 && "font-display text-base font-semibold whitespace-nowrap text-ink-950")}>
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col gap-6 rounded-4xl bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <ul className="space-y-2 text-sm text-ink-700">
              {[
                "Toll and parking charges are extra on all cab tariffs.",
                "Most local vehicles also have an 8-hour package — ask us for the fare.",
                "Outstation per-day fares include driver bata; per-km fares add driver bata per day.",
                "Airport → hotel is a flat one-way fare for the first 10 km around the airport; beyond that, each extra km is charged at the rate shown.",
              ].map((n) => (
                <li key={n} className="flex gap-2.5">
                  <Info className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>
            <ButtonLink href="/book" size="lg" className="shrink-0">
              Book a vehicle
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

type TableData = { heads: string[]; rows: Array<{ v: PublicVehicle; cells: ReactNode[] }> };

/** Local / outstation tables: price column, then that tariff's detail rows as columns. */
function tariffTable(vehicles: PublicVehicle[], tab: TariffTab): TableData | null {
  const rows = vehicles.flatMap((v) => {
    const t = tariffView(v, tab);
    return t ? [{ v, t }] : [];
  });
  if (!rows.length) return null;
  const detailHeads = rows[0].t.rows.map(([k]) => k);
  return {
    heads: [rows[0].t.unit, ...detailHeads],
    rows: rows.map(({ v, t }) => ({ v, cells: [formatINR(t.price), ...detailHeads.map((h) => t.rows.find(([k]) => k === h)?.[1] ?? "—")] })),
  };
}

/** Airport table: airport → hotel flat fare, extra-km rate beyond it, and any fixed-fare routes. */
function airportTable(vehicles: PublicVehicle[]): TableData | null {
  const rows = vehicles.flatMap((v) => {
    const a = airportView(v);
    return a ? [{ v, a }] : [];
  });
  if (!rows.length) return null;
  const hasHotel = rows.some(({ a }) => a.hotel);
  const hasRoutes = rows.some(({ a }) => a.routes.length);
  return {
    heads: [...(hasHotel ? ["Airport → hotel", "Extra km"] : []), ...(hasRoutes ? ["Other routes"] : [])],
    rows: rows.map(({ v, a }) => ({
      v,
      cells: [
        ...(hasHotel
          ? [
              a.hotel ? (
                <>
                  {formatINR(a.hotel.fare)}
                  <span className="ml-1.5 font-sans text-xs font-normal text-ink-500">first {a.hotel.km} km</span>
                </>
              ) : (
                "—"
              ),
              a.hotel?.extraKm ? `${formatINR(a.hotel.extraKm)}/km` : "—",
            ]
          : []),
        ...(hasRoutes ? [a.routes.length ? a.routes.map((r) => `${r.place} · ${formatINR(r.fare)}`).join(", ") : "—"] : []),
      ],
    })),
  };
}
