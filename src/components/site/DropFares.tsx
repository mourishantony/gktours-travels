import { Car, Phone } from "lucide-react";
import type { DropFare } from "@/db/schema";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn, formatINR, whatsappHref } from "@/lib/format";

/** Admin-managed flat fares for one-way drops from Coimbatore. Hidden when none are active. */
export function DropFares({ items, callHref, whatsapp, className }: { items: DropFare[]; callHref: string; whatsapp: string; className?: string }) {
  if (!items.length) return null;
  return (
    <section id="one-way-drops" className={cn("scroll-mt-24 py-20 sm:py-28", className)} aria-labelledby="drops-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="One-way drop only"
          title={<span id="drops-title">Fixed fares from Coimbatore</span>}
          intro="Flat fares for popular one-way drops, with no return charge. Toll and permit charges are extra where shown."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((d, i) => {
            const wa = whatsappHref(whatsapp, `Hi, I'd like to book the ${d.title} (${d.vehicle ? `${d.vehicle}, ` : ""}${formatINR(d.price)}).`);
            return (
              <Reveal as="li" key={d.id} delay={i * 60}>
                <article className="flex h-full flex-col rounded-4xl border border-ink-100 bg-white p-6 shadow-soft sm:p-7">
                  {d.vehicle && (
                    <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-ink-50 px-2.5 py-1 text-xs font-semibold text-ink-700">
                      <Car className="size-3.5" aria-hidden="true" /> {d.vehicle}
                    </span>
                  )}
                  {/* Two title lines reserved in multi-column layouts so prices line up across cards. */}
                  <h3 className="font-sans text-lg leading-snug font-bold text-ink-950 sm:min-h-[2lh]">{d.title}</h3>
                  <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-dashed border-ink-100 pt-5">
                    <span className="font-display text-4xl font-semibold text-ink-950">{formatINR(d.price)}</span>
                    {d.note && <span className="text-xs font-semibold tracking-wide text-ink-500 uppercase">*{d.note}</span>}
                  </p>
                  <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
                    <a
                      href={callHref}
                      aria-label={`Call to book the ${d.title}`}
                      className={cn(
                        "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink-900 text-sm font-semibold text-white transition-colors hover:bg-ink-800",
                        !wa && "col-span-2",
                      )}
                    >
                      <Phone className="size-4" aria-hidden="true" /> Call
                    </a>
                    {wa && (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Book the ${d.title} on WhatsApp`}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-whatsapp text-sm font-semibold text-whatsapp transition-colors hover:bg-whatsapp hover:text-white"
                      >
                        <WhatsAppIcon className="size-4" /> WhatsApp
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
