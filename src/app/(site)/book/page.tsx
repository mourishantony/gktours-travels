import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock3, Phone, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { BookingForm } from "@/components/site/BookingForm";
import { BookingFormFromQuery } from "@/components/site/BookingFormFromQuery";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { getSettings, getVehicles } from "@/lib/data";
import { contactLinks } from "@/lib/contact";
import { BOOKING_STEPS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a Cab or Tour",
  description: "Request a cab or tour booking with GK Tours & Travels in Coimbatore and Mettupalayam — local, outstation, airport and tour packages. We call you back to confirm.",
  alternates: { canonical: "/book" },
};

export default async function BookPage() {
  const [vehicles, settings] = await Promise.all([getVehicles(), getSettings()]);
  const options = vehicles.map((v) => ({ name: v.name, seats: v.seats }));
  const links = contactLinks(settings);

  return (
    <>
      <PageHeader
        eyebrow="Booking"
        title="Book your ride"
        intro="Share your trip details and our team will call you to confirm the vehicle, route and fare."
        image="/images/destinations/kodaikanal.webp"
        crumbs={[{ label: "Book" }]}
      />
      <section className="bg-sand-100 py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_0.9fr]">
          <Suspense fallback={<BookingForm idPrefix="book" vehicles={options} />}>
            <BookingFormFromQuery vehicles={options} />
          </Suspense>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-4xl bg-white p-6 shadow-soft sm:p-8">
              <h2 className="text-xl font-semibold text-ink-950">How it works</h2>
              <ol className="mt-5 space-y-5">
                {BOOKING_STEPS.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-saffron-100 font-display font-semibold text-saffron-700">{i + 1}</span>
                    <div>
                      <h3 className="font-sans font-bold text-ink-950">{s.title}</h3>
                      <p className="mt-0.5 text-sm text-ink-600">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-4xl bg-ink-950 p-6 text-white sm:p-8">
              <ul className="space-y-3 text-sm text-ink-100">
                {settings.hours && (
                  <li className="flex items-center gap-2.5">
                    <Clock3 className="size-4 text-saffron-300" aria-hidden="true" /> Open {settings.hours}
                  </li>
                )}
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="size-4 text-saffron-300" aria-hidden="true" /> Verified, route-expert drivers
                </li>
              </ul>
              <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a href={links.callHref} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-ink-950">
                  <Phone className="size-4" aria-hidden="true" /> Call now
                </a>
                {links.whatsappUrl && (
                  <a href={links.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-semibold text-white">
                    <WhatsAppIcon className="size-4.5" /> WhatsApp
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
