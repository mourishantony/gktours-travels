import Link from "next/link";
import { ArrowRight, CalendarClock, Tag } from "lucide-react";
import type { Offer } from "@/db/schema";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/** Admin-managed promotions. Hidden entirely when there are no active offers. */
export function Offers({ items }: { items: Offer[] }) {
  if (!items.length) return null;
  return (
    <section id="offers" className="pb-4" aria-labelledby="offers-title">
      <div className="container-x">
        <h2 id="offers-title" className="sr-only">
          Current offers
        </h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((o, i) => (
            <Reveal as="li" key={o.id} delay={i * 80}>
              <article className="relative flex h-full overflow-hidden rounded-4xl bg-gradient-to-br from-saffron-400 to-saffron-500 text-ink-950 shadow-glow">
                {o.image && (
                  <div className="relative hidden w-32 shrink-0 sm:block">
                    <SmartImage src={o.image} alt="" fill sizes="128px" className="object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2">
                    {o.badge && <span className="rounded-full bg-ink-950 px-3 py-1 text-xs font-bold text-saffron-300">{o.badge}</span>}
                    {o.validUntil && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-800">
                        <CalendarClock className="size-3.5" aria-hidden="true" /> Till {formatDate(o.validUntil)}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold">{o.title}</h3>
                  {o.description && <p className="mt-1.5 text-sm text-ink-800">{o.description}</p>}
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                    {o.code && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink-900/40 px-3 py-1.5 font-mono text-xs font-bold">
                        <Tag className="size-3.5" aria-hidden="true" /> {o.code}
                      </span>
                    )}
                    <Link href={o.ctaHref || "/book"} className="inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline">
                      {o.ctaLabel || "Book now"} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
