import Link from "next/link";
import { ArrowRight, Snowflake, Users } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { VehicleIllustration } from "@/components/ui/VehicleIllustration";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import type { TariffTab } from "@/lib/content";
import { formatINR, whatsappHref } from "@/lib/format";
import { acLabel, tariffView, type PublicVehicle } from "@/lib/tariff";

export function VehicleCard({ vehicle: v, tab, whatsapp }: { vehicle: PublicVehicle; tab: TariffTab; whatsapp: string }) {
  const t = tariffView(v, tab);
  if (!t) return null;
  const ac = acLabel(v.ac);
  const bookHref = `/book?vehicle=${encodeURIComponent(v.name)}&trip=${tab}`;
  const wa = whatsappHref(whatsapp, `Hi, I'd like to book the ${v.name} (${tab.replace("-", " ")} – from ${formatINR(t.price)}).`);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-4xl border border-ink-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-[radial-gradient(120%_90%_at_50%_100%,var(--color-sand-200),var(--color-sand-50))]">
        {v.image ? (
          <SmartImage src={v.image} alt={`${v.name} — ${v.category}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-x-6 bottom-4 transition-transform duration-500 group-hover:translate-x-2">
            <VehicleIllustration bodyStyle={v.bodyStyle} />
          </div>
        )}
        <div className="absolute top-4 left-4 flex gap-1.5">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-semibold text-ink-800 shadow-sm ring-1 ring-ink-900/10 backdrop-blur">{v.category}</span>
          {ac && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink-900/85 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur">
              {v.ac === "ac" && <Snowflake className="size-3" aria-hidden="true" />}
              {ac}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-sans text-lg leading-snug font-bold text-ink-950">{v.name}</h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink-50 px-2.5 py-1 text-xs font-semibold text-ink-700">
            <Users className="size-3.5" aria-hidden="true" /> {v.seats} seats
          </span>
        </div>

        <p className="mt-4 flex items-baseline gap-2">
          <span className="font-display text-3xl font-semibold text-ink-950">{formatINR(t.price)}</span>
          <span className="text-xs text-ink-500">{t.unit}</span>
        </p>

        <dl className="mt-4 divide-y divide-dashed divide-ink-100 border-y border-dashed border-ink-100 text-sm">
          {t.rows.map(([k, val], i) => (
            <div key={`${k}-${i}`} className="flex justify-between gap-4 py-2">
              <dt className="text-ink-500">{k}</dt>
              <dd className="text-right font-semibold text-ink-900">{val}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-4 py-2">
            <dt className="text-ink-500">Toll &amp; parking</dt>
            <dd className="font-semibold text-ink-900">Extra</dd>
          </div>
        </dl>
        {t.note && <p className="mt-3 text-xs text-ink-500">{t.note}</p>}

        <div className="mt-auto flex gap-2 pt-6">
          <Link
            href={bookHref}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-ink-900 text-sm font-semibold text-white transition-colors hover:bg-saffron-500 hover:text-ink-950"
          >
            Book this vehicle <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ask about the ${v.name} on WhatsApp`}
              className="grid size-11 place-items-center rounded-full border border-ink-100 text-whatsapp transition-colors hover:border-whatsapp hover:bg-whatsapp hover:text-white"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
