import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Clock,
  Landmark,
  MountainSnow,
  PlaneLanding,
  Route,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES, type ServiceIcon } from "@/lib/content";
import { cn } from "@/lib/format";

const ICONS: Record<ServiceIcon, LucideIcon> = {
  clock: Clock,
  calendar: CalendarDays,
  route: Route,
  plane: PlaneLanding,
  briefcase: BriefcaseBusiness,
  mountain: MountainSnow,
  temple: Landmark,
};

export function Services({ callHref }: { callHref: string }) {
  const featured = SERVICES.find((s) => s.icon === "mountain")!;
  const rest = SERVICES.filter((s) => s !== featured);

  return (
    <section id="services" className="py-20 sm:py-28" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="What we do"
          title={<span id="services-title">Every kind of trip, one travel desk</span>}
          intro="From a 30-minute airport drop to a nine-day road trip — pick the service that fits, and we'll handle the car, the driver and the route."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Reveal className="md:col-span-2 lg:row-span-2">
            <Link
              href={featured.href}
              className="group relative flex h-full min-h-[19rem] flex-col justify-end overflow-hidden rounded-4xl bg-ink-900 p-6 text-white sm:min-h-[22rem] sm:p-9"
            >
              <Image
                src="/images/destinations/kodaikanal.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" aria-hidden="true" />
              <div className="relative">
                <span className="grid size-12 place-items-center rounded-2xl bg-saffron-500 text-ink-950">
                  <MountainSnow className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[1.7rem] leading-tight font-semibold sm:text-4xl">South India tour packages</h3>
                <p className="mt-3 max-w-md text-ink-100">{featured.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-saffron-300">
                  {featured.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>

          {rest.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 2) * 80}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-3xl border border-ink-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-saffron-300 hover:shadow-lift sm:rounded-4xl sm:p-6"
                >
                  <div className="flex items-center gap-3.5 sm:block">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink-50 text-ink-800 transition-colors group-hover:bg-saffron-500 group-hover:text-ink-950">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-sans text-lg font-bold text-ink-950 first-letter:uppercase sm:mt-5">{s.title}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600 sm:mt-2">{s.text}</p>
                  <span className="mt-4 inline-flex sm:mt-5 items-center gap-1.5 text-sm font-semibold text-ink-900">
                    {s.cta}
                    <ArrowRight className="size-4 text-saffron-500 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}

          <Reveal className={cn("md:col-span-2")} delay={80}>
            <div className="flex h-full flex-col justify-between gap-5 rounded-3xl bg-saffron-100 p-6 sm:flex-row sm:items-center sm:rounded-4xl sm:p-7">
              <div>
                <h3 className="text-2xl font-semibold text-ink-950">Not sure which option fits?</h3>
                <p className="mt-2 text-sm text-ink-700">Tell us where and when — we&apos;ll suggest the right vehicle and tariff.</p>
              </div>
              <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex">
                <Link href="/book" className="inline-flex h-11 items-center justify-center rounded-full bg-ink-900 px-5 text-sm font-semibold text-white hover:bg-ink-800">
                  Get a quote
                </Link>
                <a href={callHref} className="inline-flex h-11 items-center justify-center rounded-full border border-ink-900/15 bg-white px-5 text-sm font-semibold text-ink-900 hover:border-ink-900">
                  Call us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
