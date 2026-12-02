import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Offers } from "@/components/site/Offers";
import { FleetShowcase } from "@/components/site/FleetShowcase";
import { TourPackages } from "@/components/site/TourPackages";
import { About } from "@/components/site/About";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { BookingSection } from "@/components/site/BookingSection";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { DropFares } from "@/components/site/DropFares";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import {
  getActiveOffers,
  getCategories,
  getFaqs,
  getFeaturedTours,
  getGallery,
  getSettings,
  getTestimonials,
  getDropFares,
  getVehicles,
  tourStartingPrice,
} from "@/lib/data";
import { contactLinks, officeLocations } from "@/lib/contact";
import { cheapestTariff, minPrice } from "@/lib/tariff";

export default async function HomePage() {
  const [settings, vehicles, categories, featured, offers, faqs, gallery, testimonials, drops] = await Promise.all([
    getSettings(),
    getVehicles(),
    getCategories(),
    getFeaturedTours(),
    getActiveOffers(),
    getFaqs(),
    getGallery(),
    getTestimonials(),
    getDropFares(),
  ]);
  const links = contactLinks(settings);
  const routeCount = categories.reduce((n, c) => n + c.routeCount, 0);
  const tourFrom = categories.filter((c) => c.kind === "tour" && c.startingPrice != null).map((c) => c.startingPrice!);

  const airport = cheapestTariff(vehicles, "airport");
  const fares = [
    { label: "Local cab · 10 hrs", sub: "Within Coimbatore", price: minPrice(vehicles, "local"), href: "/fleet#local" },
    { label: "Airport transfer", sub: airport ? airport.unit.charAt(0).toUpperCase() + airport.unit.slice(1) : "", price: airport?.price ?? null, href: "/fleet#airport" },
    { label: "Outstation · per day", sub: "Incl. driver bata", price: minPrice(vehicles, "outstation-day"), href: "/fleet#outstation-day" },
    { label: "Day tours", sub: "All-inclusive cab fare", price: tourFrom.length ? Math.min(...tourFrom) : null, href: "/tours" },
  ].filter((f) => f.price != null);

  return (
    <>
      <Hero
        callHref={links.callHref}
        whatsappUrl={links.whatsappUrl}
        hours={settings.hours}
        fares={fares}
        googleRating={settings.googleRating != null ? { rating: settings.googleRating, count: settings.googleReviewCount } : null}
        locations={officeLocations(settings).map((o) => o.name)}
      />
      <Services callHref={links.callHref} />
      <Offers items={offers} />
      <DropFares items={drops} callHref={links.callHref} whatsapp={settings.whatsapp} className="bg-sand-100" />

      <section id="fleet" className="py-20 sm:py-28" aria-labelledby="fleet-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our fleet"
            title={<span id="fleet-title">Choose the right vehicle for every journey</span>}
            intro="Sedans, MUVs, SUVs and 14-seat travellers — compare tariffs side by side and book the one that fits your group."
            action={
              <ButtonLink href="/fleet" variant="outline">
                Full tariff table
              </ButtonLink>
            }
          />
          <div className="mt-10">
            <FleetShowcase vehicles={vehicles} whatsapp={settings.whatsapp} />
          </div>
        </div>
      </section>

      <TourPackages
        categories={categories}
        featured={featured.map(({ tour, category }) => ({
          title: tour.title,
          href: `/tours/${category.slug}/${tour.slug}`,
          price: tourStartingPrice(tour),
          highlights: tour.highlights,
        }))}
      />
      <About vehicleCount={vehicles.length} routeCount={routeCount} />
      <WhyChooseUs />
      <BookingSection vehicles={vehicles.map((v) => ({ name: v.name, seats: v.seats }))} callHref={links.callHref} whatsappUrl={links.whatsappUrl} />

      {gallery.length > 0 && (
        <section id="gallery" className="py-20 sm:py-28" aria-labelledby="gallery-title">
          <div className="container-x">
            <SectionHeading
              eyebrow="Gallery"
              title={<span id="gallery-title">Places we&apos;ll take you</span>}
              intro="Hill stations, backwaters and temple towns — a few of the destinations on our routes from Coimbatore."
            />
            <div className="mt-12">
              <Gallery items={gallery.map(({ id, title, alt, image }) => ({ id, title, alt, image }))} />
            </div>
          </div>
        </section>
      )}

      <Testimonials
        items={testimonials}
        google={{ rating: settings.googleRating, count: settings.googleReviewCount, profileUrl: settings.googleProfileUrl, reviewUrl: settings.googleReviewUrl }}
      />
      <FAQ items={faqs} callHref={links.callHref} whatsappUrl={links.whatsappUrl} />
      <Contact settings={settings} />
    </>
  );
}
