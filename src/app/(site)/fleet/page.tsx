import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { FleetShowcase } from "@/components/site/FleetShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { getSettings, getVehicles } from "@/lib/data";
import { TARIFF_TABS } from "@/lib/content";
import { formatINR } from "@/lib/format";
import { acLabel, tariffView } from "@/lib/tariff";

export const metadata: Metadata = {
  title: "Fleet & Tariff — Cab Rates in Coimbatore",
  description:
    "Compare GK Tours & Travels cab tariffs in Coimbatore: local 10-hour packages, outstation per-day and per-km rates, and fixed airport transfer fares for sedans, SUVs and tempo travellers.",
  alternates: { canonical: "/fleet" },
};

export default async function FleetPage() {
  const [vehicles, settings] = await Promise.all([getVehicles(), getSettings()]);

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

      <section className="bg-sand-100 py-16 sm:py-24" aria-labelledby="tariff-tables">
        <div className="container-x">
          <SectionHeading eyebrow="Full tariff" title={<span id="tariff-tables">Tariff tables</span>} intro="All fares in Indian rupees. Toll and parking charges are extra on every cab tariff." />

          <div className="mt-12 grid gap-10">
            {TARIFF_TABS.map((tab) => {
              const rows = vehicles.map((v) => ({ v, t: tariffView(v, tab.id) })).filter((r) => r.t);
              if (!rows.length) return null;
              const detailHeads = rows[0].t!.rows.map(([k]) => k);
              const isAirport = tab.id === "airport";
              return (
                <div key={tab.id} id={`table-${tab.id}`} className="min-w-0 scroll-mt-28">
                  <h3 className="font-sans text-lg font-bold text-ink-950">{tab.label}</h3>
                  <div className="relative mt-4 overflow-x-auto rounded-3xl border border-ink-100 bg-white shadow-soft">
                    <table className="w-full min-w-[40rem] text-left text-sm">
                      <thead className="bg-ink-950 text-xs tracking-wide text-ink-100 uppercase">
                        <tr>
                          <th scope="col" className="px-5 py-3.5 font-semibold">Vehicle</th>
                          <th scope="col" className="px-5 py-3.5 font-semibold">Seats</th>
                          <th scope="col" className="px-5 py-3.5 font-semibold">{rows[0].t!.unit}</th>
                          {isAirport ? (
                            <th scope="col" className="px-5 py-3.5 font-semibold">Routes</th>
                          ) : (
                            detailHeads.map((h) => (
                              <th key={h} scope="col" className="px-5 py-3.5 font-semibold">
                                {h}
                              </th>
                            ))
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink-100">
                        {rows.map(({ v, t }) => (
                          <tr key={v.id} className="hover:bg-sand-50">
                            <th scope="row" className="px-5 py-3.5 font-semibold text-ink-950">
                              {v.name}
                              {acLabel(v.ac) && <span className="ml-2 rounded-full bg-ink-50 px-2 py-0.5 text-[0.7rem] font-semibold text-ink-600">{acLabel(v.ac)}</span>}
                            </th>
                            <td className="px-5 py-3.5 text-ink-700">{v.seats}</td>
                            <td className="px-5 py-3.5 font-display text-base font-semibold text-ink-950">{formatINR(t!.price)}</td>
                            {isAirport ? (
                              <td className="px-5 py-3.5 text-ink-700">{t!.rows.map(([, r]) => r).join(" · ")}</td>
                            ) : (
                              detailHeads.map((h) => (
                                <td key={h} className="px-5 py-3.5 text-ink-700">
                                  {t!.rows.find(([k]) => k === h)?.[1] ?? "—"}
                                </td>
                              ))
                            )}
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
                "Airport transfer fares are one-way and fixed.",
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
