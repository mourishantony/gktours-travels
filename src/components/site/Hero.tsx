import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Clock3, MapPin, Phone, ShieldCheck, Star, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { formatINR } from "@/lib/format";
import heroImg from "../../../public/images/destinations/hero.webp";

type FareTeaser = { label: string; sub: string; price: number | null; href: string };

export function Hero({
  callHref,
  whatsappUrl,
  hours,
  fares,
  googleRating,
  locations,
}: {
  callHref: string;
  whatsappUrl: string | null;
  hours: string;
  fares: FareTeaser[];
  googleRating?: { rating: number; count: number | null } | null;
  /** Office towns, e.g. ["Coimbatore", "Mettupalayam"]. */
  locations: string[];
}) {
  return (
    <section className="relative isolate flex min-h-[min(100svh,56rem)] items-end overflow-hidden bg-ink-950 text-white">
      <Image
        src={heroImg}
        alt="A ghat road winding past the hills near Munnar"
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[60%_center] lg:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(7_14_34/0.92)_0%,rgb(7_14_34/0.72)_45%,rgb(7_14_34/0.2)_100%)]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink-950/80 to-transparent" aria-hidden="true" />

      <div className="container-x grid w-full gap-10 pt-28 pb-28 sm:gap-12 sm:pt-32 md:pb-20 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16 lg:pt-40 lg:pb-24">
        <div>
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide backdrop-blur">
            <MapPin className="size-3.5 text-saffron-300" aria-hidden="true" />
            {locations.length > 1 ? locations.join(" · ") : `${locations[0] ?? "Coimbatore"} · Tamil Nadu`}
          </p>
          <p className="mt-6 animate-fade-up font-display text-2xl font-semibold text-saffron-300 [animation-delay:80ms] sm:text-3xl">GK Tours &amp; Travels</p>
          <h1 className="mt-2 animate-fade-up text-[2.3rem] leading-[1.04] font-semibold min-[400px]:text-[2.6rem] [animation-delay:140ms] sm:text-6xl lg:text-7xl">
            Professional travel &amp; cab services <em className="font-normal text-saffron-200 italic">in Coimbatore</em>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ink-100 [animation-delay:200ms] sm:text-lg">
            Local hourly cabs, outstation trips, airport transfers, corporate travel and private-cab tours across South India — with
            published fares for every vehicle.
          </p>

          <div className="mt-8 grid animate-fade-up grid-cols-2 gap-3 [animation-delay:260ms] sm:flex sm:flex-wrap">
            <ButtonLink href="/book" size="lg" className="col-span-2 sm:col-span-1" icon={<CalendarCheck className="size-5" aria-hidden="true" />}>
              Book your ride
            </ButtonLink>
            <ButtonLink href={callHref} variant="glass" size="lg" className={whatsappUrl ? "px-4" : "col-span-2 sm:col-span-1"} icon={<Phone className="size-5" aria-hidden="true" />}>
              Call now
            </ButtonLink>
            {whatsappUrl && (
              <ButtonLink href={whatsappUrl} variant="whatsapp" size="lg" className="px-4" icon={<WhatsAppIcon className="size-5" />}>
                WhatsApp
                <span className="hidden sm:inline">us</span>
              </ButtonLink>
            )}
          </div>

          <ul className="mt-8 flex animate-fade-up flex-col gap-2.5 text-sm sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3 text-ink-100 [animation-delay:320ms]">
            {googleRating && (
              <li>
                <a href="#reviews" className="flex items-center gap-2 underline-offset-4 hover:underline">
                  <Star className="size-4 fill-saffron-300 text-saffron-300" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-white">{googleRating.rating.toFixed(1)}</span> on Google
                    {googleRating.count ? ` · ${googleRating.count} reviews` : ""}
                  </span>
                </a>
              </li>
            )}
            {hours && (
              <li className="flex items-center gap-2">
                <Clock3 className="size-4 text-saffron-300" aria-hidden="true" /> Open {hours}
              </li>
            )}
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-saffron-300" aria-hidden="true" /> Verified, route-expert drivers
            </li>
            <li className="flex items-center gap-2">
              <Users className="size-4 text-saffron-300" aria-hidden="true" /> Sedans to 14-seat travellers
            </li>
          </ul>
        </div>

        <aside
          aria-label="Fares at a glance"
          className="animate-fade-up rounded-3xl border border-white/15 bg-white/[0.08] p-1.5 sm:rounded-4xl sm:p-2 backdrop-blur-xl [animation-delay:380ms] lg:mb-2"
        >
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-ink-100 uppercase">Fares at a glance</p>
            <span className="rounded-full bg-saffron-400/20 px-2.5 py-1 text-[0.7rem] font-semibold text-saffron-200">Starting from</span>
          </div>
          <ul className="grid gap-1.5">
            {fares.map((f) => (
              <li key={f.label}>
                <Link
                  href={f.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-white/[0.06] px-4 py-3.5 sm:rounded-3xl sm:px-5 sm:py-4 transition-colors hover:bg-white/[0.14]"
                >
                  <span>
                    <span className="block font-semibold">{f.label}</span>
                    <span className="block text-xs text-ink-200">{f.sub}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-display text-xl font-semibold text-saffron-200 sm:text-2xl">{formatINR(f.price)}</span>
                    <ArrowUpRight className="size-4 text-ink-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="px-5 pt-3 pb-3 text-[0.72rem] text-ink-200">Cab tariffs exclude tolls &amp; parking. Tour fares include fuel, tolls &amp; driver allowance.</p>
        </aside>
      </div>
    </section>
  );
}
