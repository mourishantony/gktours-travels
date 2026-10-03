import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CategoryCard } from "./CategoryCard";
import type { CategoryWithStats } from "@/lib/data";
import { formatINR } from "@/lib/format";

type Featured = { title: string; href: string; price: number | null; highlights: string[] };

export function TourPackages({ categories, featured }: { categories: CategoryWithStats[]; featured: Featured[] }) {
  const tours = categories.filter((c) => c.kind === "tour" && c.routeCount > 0);
  const temples = categories.filter((c) => c.kind === "temple" && c.routeCount > 0);
  const totalRoutes = categories.reduce((n, c) => n + c.routeCount, 0);

  return (
    <section id="tours" className="bg-sand-100 py-20 sm:py-28" aria-labelledby="tours-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Tour packages"
          title={<span id="tours-title">Journeys across South India, priced per cab</span>}
          intro="Private-cab tours from Coimbatore, Tirupur, Madurai and Bangalore. Fares cover the vehicle, fuel, tolls, parking and driver allowance — pick a duration to see every route."
          action={
            <ButtonLink href="/tours" variant="dark" icon={null}>
              All {totalRoutes} routes <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          }
        />

        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {tours.slice(0, 6).map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 3) * 80} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </ul>

        {tours.length > 6 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tours.slice(6).map((c) => (
              <Link
                key={c.id}
                href={`/tours/${c.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 transition-colors hover:border-ink-900"
              >
                {c.name}
                {c.startingPrice != null && <span className="font-normal text-ink-500">from {formatINR(c.startingPrice)}</span>}
              </Link>
            ))}
          </div>
        )}

        {temples.length > 0 && (
          <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_1fr_1.1fr]" id="temple-tours">
            {temples.map((c) => (
              <Reveal key={c.id}>
                <CategoryCard category={c} />
              </Reveal>
            ))}
            {featured.length > 0 && (
              <Reveal className={temples.length === 1 ? "lg:col-span-2" : ""}>
                <div className="flex h-full flex-col rounded-4xl bg-white p-6 shadow-soft">
                  <p className="eyebrow">Popular day trips</p>
                  <ul className="mt-4 flex-1 divide-y divide-ink-100">
                    {featured.map((f) => (
                      <li key={f.href}>
                        <Link href={f.href} className="group flex items-center justify-between gap-4 py-3.5">
                          <span>
                            <span className="block font-semibold text-ink-950 group-hover:text-saffron-600">{f.title}</span>
                            <span className="line-clamp-1 text-xs text-ink-500">{f.highlights.slice(0, 3).join(" · ")}</span>
                          </span>
                          <span className="shrink-0 text-right text-sm">
                            <span className="block text-[0.7rem] text-ink-500">from</span>
                            <span className="font-display text-lg font-semibold text-ink-950">{formatINR(f.price)}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
