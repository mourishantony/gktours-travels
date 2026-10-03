import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { CategoryCard } from "@/components/site/CategoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { getCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "South India Tour Packages from Coimbatore",
  description:
    "Private-cab tour packages from Coimbatore: one to nine-day trips to Ooty, Kodaikanal, Munnar, Coorg, Mysore and Alleppey, plus Navagraha and pilgrimage temple tours. All-inclusive per-vehicle fares.",
  alternates: { canonical: "/tours" },
};

export default async function ToursPage() {
  const categories = (await getCategories()).filter((c) => c.routeCount > 0);
  const tours = categories.filter((c) => c.kind === "tour");
  const temples = categories.filter((c) => c.kind === "temple");
  const total = categories.reduce((n, c) => n + c.routeCount, 0);

  return (
    <>
      <PageHeader
        eyebrow="Tour packages"
        title="South India by private cab"
        intro={`${total} ready-made routes from Coimbatore, Tirupur, Madurai and Bangalore. Every fare covers the vehicle, fuel, tolls, parking and driver allowance — and every itinerary can be customised.`}
        image="/images/destinations/ooty.webp"
        crumbs={[{ label: "Tours" }]}
      />

      <section className="py-16 sm:py-24" aria-labelledby="by-duration">
        <div className="container-x">
          <SectionHeading eyebrow="By duration" title={<span id="by-duration">Pick how long you want to travel</span>} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((c, i) => (
              <li key={c.id}>
                <CategoryCard category={c} priority={i < 3} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {temples.length > 0 && (
        <section id="temple" className="scroll-mt-24 bg-sand-100 py-16 sm:py-24" aria-labelledby="temple-title">
          <div className="container-x">
            <SectionHeading
              eyebrow="Temple & pilgrimage"
              title={<span id="temple-title">Sacred circuits, comfortably done</span>}
              intro="Temple tours planned around darshan timings and long drives, in a private cab with an experienced driver."
            />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {temples.map((c) => (
                <li key={c.id}>
                  <CategoryCard category={c} size="lg" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 rounded-5xl bg-ink-950 p-8 text-white sm:p-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">Have a different route in mind?</h2>
              <p className="mt-3 max-w-xl text-ink-200">Multi-city pickups, extra stops or a completely custom itinerary — tell us and we&apos;ll price it for you.</p>
            </div>
            <ButtonLink href="/book?trip=tour" size="lg">
              Plan a custom trip
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
