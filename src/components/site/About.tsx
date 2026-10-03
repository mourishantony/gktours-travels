import Image from "next/image";
import { Check, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { AREAS_SERVED } from "@/lib/content";

export function About({ vehicleCount, routeCount }: { vehicleCount: number; routeCount: number }) {
  return (
    <section id="about" className="overflow-hidden py-20 sm:py-28" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-5xl sm:aspect-[5/5]">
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
          <div className="absolute top-6 -left-3 rounded-3xl bg-white px-5 py-4 shadow-lift sm:-left-8">
            <p className="font-display text-3xl font-semibold text-ink-950">{routeCount}</p>
            <p className="text-xs font-semibold text-ink-500">tour routes</p>
          </div>
          <div className="absolute bottom-16 -left-3 rounded-3xl bg-ink-900 px-5 py-4 text-white shadow-lift sm:-left-8">
            <p className="font-display text-3xl font-semibold text-saffron-300">{vehicleCount}</p>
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
              GK Tours &amp; Travels plans and runs road travel from Coimbatore — a quick airport drop, a day of local errands, an outstation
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

          <div className="mt-10 rounded-4xl border border-ink-100 bg-white p-5">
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
