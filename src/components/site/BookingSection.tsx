import { Phone } from "lucide-react";
import { BookingForm, type VehicleOption } from "./BookingForm";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { BOOKING_STEPS } from "@/lib/content";

/** Mobile order: heading → form → steps. Desktop: heading + steps left, form right. */
export function BookingSection({
  vehicles,
  callHref,
  whatsappUrl,
}: {
  vehicles: VehicleOption[];
  callHref: string;
  whatsappUrl: string | null;
}) {
  return (
    <section id="book" className="relative bg-sand-100 py-16 sm:py-28" aria-labelledby="book-title">
      <div className="container-x grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-10">
        <div>
          <p className="eyebrow">Book a ride</p>
          <h2 id="book-title" className="mt-4 text-3xl leading-[1.08] font-semibold text-ink-950 sm:text-4xl lg:text-[2.75rem]">
            Tell us the trip. We&apos;ll handle the rest.
          </h2>
          <p className="mt-4 text-base text-ink-600 sm:text-lg">Send a request in under a minute — no payment needed to enquire.</p>
        </div>

        <BookingForm vehicles={vehicles} idPrefix="home" className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start" />

        <div className="lg:col-start-1 lg:row-start-2">
          <ol className="space-y-5 sm:space-y-6">
            {BOOKING_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink-900 font-display text-lg font-semibold text-saffron-300">{i + 1}</span>
                <div>
                  <h3 className="font-sans font-bold text-ink-950">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-3xl bg-ink-900 p-6 text-white sm:mt-10 sm:rounded-4xl">
            <p className="font-semibold">Prefer to talk?</p>
            <p className="mt-1 text-sm text-ink-200">Call or WhatsApp us and we&apos;ll book it for you.</p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              <a href={callHref} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink-950 hover:bg-saffron-100">
                <Phone className="size-4" aria-hidden="true" /> Call now
              </a>
              {whatsappUrl && (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white">
                  <WhatsAppIcon className="size-4.5" /> WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
