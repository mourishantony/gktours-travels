import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock3, MapPin, Phone, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { FareList, type FareVehicleMedia } from "@/components/site/FareList";
import { BookingForm } from "@/components/site/BookingForm";
import { TourRouteCard } from "@/components/site/TourRouteCard";
import { durationLabel } from "@/components/site/CategoryCard";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { getAllTourParams, getSettings, getTour, getToursByCategory, getVehicles } from "@/lib/data";
import { tourStartingPrice } from "@/lib/data-utils";
import { contactLinks } from "@/lib/contact";
import { destinationImage } from "@/lib/destinations";
import { formatINR } from "@/lib/format";
import { SITE_URL } from "@/lib/site-url";

export async function generateStaticParams() {
  return (await getAllTourParams()).map(({ category, route }) => ({ category, route }));
}

export async function generateMetadata({ params }: PageProps<"/tours/[category]/[route]">): Promise<Metadata> {
  const { category, route } = await params;
  const found = await getTour(category, route);
  if (!found) return {};
  const { tour, category: cat } = found;
  const price = tourStartingPrice(tour);
  return {
    title: `${tour.title} · ${cat.name}`,
    description: `${tour.summary}${price ? ` Fares from ${formatINR(price)} per vehicle.` : ""}`,
    alternates: { canonical: `/tours/${cat.slug}/${tour.slug}` },
    openGraph: { images: [tour.image || destinationImage(tour.title, tour.highlights.join(" "))] },
  };
}

export default async function RoutePage({ params }: PageProps<"/tours/[category]/[route]">) {
  const { category, route } = await params;
  const found = await getTour(category, route);
  if (!found) notFound();
  const { tour, category: cat } = found;
  const [settings, siblings, fleet] = await Promise.all([getSettings(), getToursByCategory(cat.id), getVehicles()]);
  const fareVehicles: FareVehicleMedia = Object.fromEntries(fleet.map((v) => [v.id, { image: v.image, bodyStyle: v.bodyStyle }]));
  const links = contactLinks(settings, `Hi, I'm interested in the "${tour.title}" package (${cat.name}).`);
  const price = tourStartingPrice(tour);
  const image = tour.image || destinationImage(tour.title, tour.highlights.join(" "));
  const related = siblings.filter((t) => t.id !== tour.id).slice(0, 4);
  const packageRef = `${tour.title} (${cat.name})`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.summary,
    touristType: cat.kind === "temple" ? "Pilgrimage" : "Sightseeing",
    url: `${SITE_URL}/tours/${cat.slug}/${tour.slug}`,
    ...(tour.highlights.length && { itinerary: { "@type": "ItemList", itemListElement: tour.highlights.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h })) } }),
    ...(price && {
      offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: price, highPrice: Math.max(...tour.fares.map((f) => f.price)), offerCount: tour.fares.length },
    }),
    provider: { "@id": `${SITE_URL}/#business` },
  };

  return (
    <>
      <PageHeader
        eyebrow={cat.name}
        title={tour.title}
        intro={tour.summary}
        image={image}
        crumbs={[
          { href: "/tours", label: "Tours" },
          { href: `/tours/${cat.slug}`, label: cat.name },
          { label: tour.title },
        ]}
      >
        <ul className="mt-8 flex flex-wrap gap-2 text-sm">
          <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur">
            <Clock3 className="size-4 text-saffron-300" aria-hidden="true" /> {durationLabel(cat)}
          </li>
          {tour.origin && (
            <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur">
              <MapPin className="size-4 text-saffron-300" aria-hidden="true" /> From {tour.origin}
            </li>
          )}
          {price != null && (
            <li className="inline-flex items-center gap-1.5 rounded-full bg-saffron-500 px-3.5 py-1.5 font-semibold text-ink-950">From {formatINR(price)} per vehicle</li>
          )}
        </ul>
      </PageHeader>

      <div className="container-x grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div className="space-y-12">
          {tour.highlights.length > 0 && (
            <section aria-labelledby="highlights">
              <h2 id="highlights" className="text-2xl font-semibold text-ink-950 sm:text-3xl">
                Itinerary highlights
              </h2>
              <ol className="relative mt-6 space-y-4 border-l-2 border-dashed border-saffron-300 pl-6">
                {tour.highlights.map((h) => (
                  <li key={h} className="relative">
                    <span className="absolute top-1 -left-[2.06rem] grid size-5 place-items-center rounded-full bg-saffron-500 ring-4 ring-sand-50" aria-hidden="true">
                      <Sparkles className="size-3 text-ink-950" />
                    </span>
                    <span className="font-semibold text-ink-900">{h}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {tour.fares.length > 0 && (
            <section aria-labelledby="fares">
              <h2 id="fares" className="text-2xl font-semibold text-ink-950 sm:text-3xl">
                Choose your vehicle
              </h2>
              <p className="mt-2 text-ink-600">Fixed fares per vehicle — every fare includes fuel, tolls and driver allowance.</p>
              <div className="mt-6">
                <FareList fares={tour.fares} formSelectId="route-vehicle" whatsapp={settings.whatsapp} tourTitle={tour.title} vehicles={fareVehicles} />
              </div>
            </section>
          )}

          {tour.inclusions.length > 0 && (
            <section aria-labelledby="inclusions" className="rounded-4xl bg-sand-100 p-6 sm:p-8">
              <h2 id="inclusions" className="text-2xl font-semibold text-ink-950">
                Package inclusions
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {tour.inclusions.map((i) => (
                  <li key={i} className="flex items-center gap-3 font-medium text-ink-800">
                    <CheckCircle2 className="size-5 shrink-0 text-saffron-500" aria-hidden="true" /> {i}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="flex flex-col gap-4 rounded-4xl bg-ink-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-semibold">Need changes to this plan?</h2>
              <p className="mt-1 text-sm text-ink-200">Custom stops or multi-city pickups — talk to our team directly.</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <a href={links.callHref} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink-950">
                <Phone className="size-4" aria-hidden="true" /> Call
              </a>
              {links.whatsappUrl && (
                <a href={links.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white">
                  <WhatsAppIcon className="size-4.5" /> WhatsApp
                </a>
              )}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Book this tour">
          <h2 className="mb-4 text-2xl font-semibold text-ink-950">Book this tour</h2>
          <BookingForm
            idPrefix="route"
            vehicles={tour.fares.map((f) => ({ name: f.label, seats: parseInt(f.seats, 10) || 0 }))}
            defaults={{ tripType: "tour", packageRef, drop: tour.title.split(/\s+–\s+/).slice(1, -1).join(", ") }}
          />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-sand-100 py-14 sm:py-20" aria-labelledby="related">
          <div className="container-x">
            <h2 id="related" className="text-2xl font-semibold text-ink-950 sm:text-3xl">
              More {cat.name.toLowerCase()}
            </h2>
            <ul className="mt-8 grid gap-5 lg:grid-cols-2">
              {related.map((t) => (
                <li key={t.id}>
                  <TourRouteCard tour={t} categorySlug={cat.slug} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
