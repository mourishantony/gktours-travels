import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/site/PageHeader";
import { TourRouteCard } from "@/components/site/TourRouteCard";
import { durationLabel } from "@/components/site/CategoryCard";
import { getCategories, getCategoryBySlug, getToursByCategory } from "@/lib/data";
import { destinationImage } from "@/lib/destinations";
import { formatINR, pluralize } from "@/lib/format";
import { tourStartingPrice } from "@/lib/data-utils";

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tours/[category]">): Promise<Metadata> {
  const { category } = await params;
  const cat = await getCategoryBySlug(category);
  if (!cat) return {};
  return {
    title: `${cat.name} from Coimbatore`,
    description: cat.summary,
    alternates: { canonical: `/tours/${cat.slug}` },
    openGraph: { images: cat.image ? [cat.image] : undefined },
  };
}

export default async function CategoryPage({ params }: PageProps<"/tours/[category]">) {
  const { category } = await params;
  const cat = await getCategoryBySlug(category);
  if (!cat) notFound();
  const tours = await getToursByCategory(cat.id);

  const origins = [...new Set(tours.map((t) => t.origin || "Other"))];
  const prices = tours.map(tourStartingPrice).filter((p): p is number => p != null);

  return (
    <>
      <PageHeader
        eyebrow={durationLabel(cat)}
        title={cat.name}
        intro={cat.summary}
        image={cat.image || destinationImage(cat.name)}
        crumbs={[{ href: "/tours", label: "Tours" }, { label: cat.name }]}
      >
        <dl className="mt-8 flex flex-wrap gap-3">
          <div className="rounded-2xl bg-white/10 px-4 py-2.5 backdrop-blur">
            <dt className="text-[0.7rem] text-ink-200 uppercase">Routes</dt>
            <dd className="font-display text-xl font-semibold">{tours.length}</dd>
          </div>
          {prices.length > 0 && (
            <div className="rounded-2xl bg-white/10 px-4 py-2.5 backdrop-blur">
              <dt className="text-[0.7rem] text-ink-200 uppercase">Starting from</dt>
              <dd className="font-display text-xl font-semibold text-saffron-300">{formatINR(Math.min(...prices))}</dd>
            </div>
          )}
          <div className="rounded-2xl bg-white/10 px-4 py-2.5 backdrop-blur">
            <dt className="text-[0.7rem] text-ink-200 uppercase">Departing from</dt>
            <dd className="font-display text-xl font-semibold">{origins.join(", ")}</dd>
          </div>
        </dl>
      </PageHeader>

      <section className="py-14 sm:py-20">
        <div className="container-x">
          {origins.length > 1 && (
            <nav aria-label="Jump to departure city" className="mb-10 flex flex-wrap gap-2">
              {origins.map((o) => (
                <a key={o} href={`#from-${o.toLowerCase().replace(/\s+/g, "-")}`} className="rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 hover:border-ink-900">
                  From {o} <span className="font-normal text-ink-500">({tours.filter((t) => (t.origin || "Other") === o).length})</span>
                </a>
              ))}
            </nav>
          )}

          {tours.length === 0 && <p className="rounded-3xl border border-dashed border-ink-200 p-10 text-center text-ink-500">New routes are coming soon. Contact us for a custom itinerary.</p>}

          <div className="space-y-14">
            {origins.map((o) => {
              const list = tours.filter((t) => (t.origin || "Other") === o);
              return (
                <section key={o} id={`from-${o.toLowerCase().replace(/\s+/g, "-")}`} className="scroll-mt-28" aria-labelledby={`h-${o}`}>
                  {origins.length > 1 && (
                    <h2 id={`h-${o}`} className="mb-6 text-2xl font-semibold text-ink-950">
                      From {o} <span className="font-sans text-base font-normal text-ink-500">· {pluralize(list.length, "route")}</span>
                    </h2>
                  )}
                  <ul className="grid gap-5 lg:grid-cols-2">
                    {list.map((t) => (
                      <li key={t.id}>
                        <TourRouteCard tour={t} categorySlug={cat.slug} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <p className="mt-14 text-center text-sm text-ink-600">
            Looking for something else?{" "}
            <Link href="/tours" className="font-semibold text-ink-950 underline decoration-saffron-400 decoration-2 underline-offset-4">
              Browse all tour categories
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
