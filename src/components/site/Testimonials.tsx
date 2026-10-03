import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/db/schema";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Rendered only when the admin has published genuine customer reviews. */
export function Testimonials({ items, reviewUrl }: { items: Testimonial[]; reviewUrl?: string }) {
  if (!items.length) return null;
  return (
    <section className="py-20 sm:py-28" aria-labelledby="reviews-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Traveller stories"
          title={<span id="reviews-title">What our passengers say</span>}
          action={
            reviewUrl ? (
              <a href={reviewUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-ink-900 underline decoration-saffron-400 decoration-2 underline-offset-4">
                Write a review
              </a>
            ) : undefined
          }
        />
        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
          {items.map((t) => (
            <li key={t.id} className="w-[85%] shrink-0 snap-start sm:w-[24rem]">
              <figure className="flex h-full flex-col rounded-4xl border border-ink-100 bg-white p-7 shadow-soft">
                <Quote className="size-8 text-saffron-400" aria-hidden="true" />
                {t.rating ? (
                  <p className="mt-4 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className={i < t.rating! ? "size-4 fill-saffron-400 text-saffron-400" : "size-4 text-ink-200"} aria-hidden="true" />
                    ))}
                  </p>
                ) : null}
                <blockquote className="mt-4 flex-1 text-ink-700">“{t.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-ink-900 font-display font-semibold text-saffron-300">{t.name.charAt(0)}</span>
                  <span>
                    <span className="block font-semibold text-ink-950">{t.name}</span>
                    {t.location && <span className="block text-xs text-ink-500">{t.location}</span>}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
