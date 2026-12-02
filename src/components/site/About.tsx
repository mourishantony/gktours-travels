import Image from "next/image";
import { Check, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { AREAS_SERVED } from "@/lib/content";

export function About({ vehicleCount, routeCount }: { vehicleCount: number; routeCount: number }) {
  return (
    <section id="about" className="overflow-hidden py-20 sm:py-28" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl sm:aspect-square sm:rounded-5xl">
            <Image
              src="/images/destinations/valparai.webp"
              alt="Hairpin bends on the ghat road to Valparai"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-4 -bottom-8 hidden w-56 overflow-hidden rounded-4xl border-[6px] border-sand-50 shadow-lift sm:block lg:-right-10">
            <div className="relative aspect-[4/5]">
              <Image src="/images/destinations/rameswaram.webp" alt="The pillared corridor of the Rameswaram temple" fill sizes="224px" className="object-cover" />
            </div>
          </div>
          <div className="absolute top-4 left-4 rounded-2xl bg-white px-4 py-3 shadow-lift sm:top-6 sm:-left-8 sm:rounded-3xl sm:px-5 sm:py-4">
            <p className="font-display text-2xl font-semibold text-ink-950 sm:text-3xl">{routeCount}</p>
            <p className="text-xs font-semibold text-ink-500">tour routes</p>
          </div>
          <div className="absolute bottom-4 left-4 rounded-2xl bg-ink-900 px-4 py-3 text-white shadow-lift sm:bottom-16 sm:-left-8 sm:rounded-3xl sm:px-5 sm:py-4">
            <p className="font-display text-2xl font-semibold text-saffron-300 sm:text-3xl">{vehicleCount}</p>
            <p className="text-xs font-semibold text-ink-200">vehicle options</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow">About GK Tours &amp; Travels</p>
          <h2 id="about-title" className="mt-4 text-3xl leading-[1.08] font-semibold text-ink-950 sm:text-4xl lg:text-[2.75rem]">
            A Coimbatore travel desk that takes care of the whole journey
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-600 sm:text-lg">
            <p>
              GK Tours &amp; Travels plans and runs road travel from Coimbatore and our Mettupalayam branch — a quick airport drop, a day of local errands, an outstation
              hire, or a multi-day tour across Tamil Nadu, Kerala and Karnataka.
            </p>
            <p>
              We keep it simple: clean, well-maintained vehicles, drivers who know the routes, tariffs published for every car, and a team
              you can reach whenever you need us.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Itineraries tailored to your schedule",
              "Verified, route-expert drivers",
              "Quick, hassle-free booking",
              "Dedicated 24/7 support",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm font-medium text-ink-800">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-saffron-500 text-ink-950">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-3xl border border-ink-100 bg-white p-5 sm:mt-10 sm:rounded-4xl">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-ink-500 uppercase">
              <MapPin className="size-4 text-saffron-500" aria-hidden="true" /> Where we travel
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {AREAS_SERVED.map((a) => (
                <li key={a} className="rounded-full bg-sand-100 px-3 py-1 text-sm text-ink-800">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
