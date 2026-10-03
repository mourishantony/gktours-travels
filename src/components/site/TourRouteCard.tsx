import Link from "next/link";
import { ArrowRight, Car, MapPin } from "lucide-react";
import type { Tour } from "@/db/schema";
import { SmartImage } from "@/components/ui/SmartImage";
import { destinationImage } from "@/lib/destinations";
import { formatINR, pluralize } from "@/lib/format";
import { tourStartingPrice } from "@/lib/data-utils";

export function TourRouteCard({ tour, categorySlug }: { tour: Tour; categorySlug: string }) {
  const price = tourStartingPrice(tour);
  return (
    <Link
      href={`/tours/${categorySlug}/${tour.slug}`}
      className="group grid h-full overflow-hidden rounded-4xl border border-ink-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:grid-cols-[13rem_1fr]"
    >
      <div className="relative aspect-[16/9] sm:aspect-auto">
        <SmartImage
          src={tour.image || destinationImage(tour.title, tour.highlights.join(" "))}
          alt=""
          fill
          sizes="(min-width: 640px) 13rem, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col p-5 sm:p-6">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-saffron-600">
          <MapPin className="size-3.5" aria-hidden="true" /> From {tour.origin || "Coimbatore"}
        </p>
        <h3 className="mt-1.5 font-sans text-lg leading-snug font-bold text-ink-950 group-hover:text-ink-700">{tour.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-ink-600">{tour.summary}</p>
        {tour.highlights.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {tour.highlights.slice(0, 4).map((h) => (
              <li key={h} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs text-ink-700">
                {h}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className="text-xs text-ink-500">
            <Car className="mr-1 inline size-3.5" aria-hidden="true" />
            {pluralize(tour.fares.length, "vehicle option")}
          </p>
          <p className="flex items-center gap-3 text-right">
            {price != null && (
              <span>
                <span className="block text-[0.7rem] text-ink-500">from</span>
                <span className="font-display text-xl font-semibold text-ink-950">{formatINR(price)}</span>
              </span>
            )}
            <span className="grid size-9 place-items-center rounded-full bg-ink-900 text-white transition-colors group-hover:bg-saffron-500 group-hover:text-ink-950">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}
