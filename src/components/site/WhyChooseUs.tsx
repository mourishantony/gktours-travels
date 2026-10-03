import { BadgeIndianRupee, CalendarCheck2, Headset, Map, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WHY_CHOOSE_US } from "@/lib/content";

const ICONS: LucideIcon[] = [ShieldCheck, Map, BadgeIndianRupee, Sparkles, CalendarCheck2, Headset];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-28" aria-labelledby="why-title">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(var(--color-ink-200)_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-[30rem] rounded-full bg-saffron-500/15 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          tone="light"
          eyebrow="Why travel with us"
          title={<span id="why-title">Six reasons travellers book GK</span>}
          intro="Value, safety and freedom to travel your way — the things that matter once you're on the road."
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-4xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((f, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal as="li" key={f.title} delay={(i % 3) * 90} className="group bg-ink-950 p-7 transition-colors hover:bg-ink-900 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white/5 text-saffron-300 ring-1 ring-white/10 transition-colors group-hover:bg-saffron-500 group-hover:text-ink-950">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm text-ink-400">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-sans text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{f.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
