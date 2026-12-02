import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/db/schema";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { GoogleIcon } from "@/components/ui/BrandIcons";

type GoogleReviews = { rating: number | null; count: number | null; profileUrl: string; reviewUrl: string };

/** Five stars filled to `value` (supports fractions, e.g. 4.7). */
function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  const row = (filled: boolean) =>
    Array.from({ length: 5 }, (_, i) => <Star key={i} className={filled ? `${className} shrink-0 fill-current` : `${className} shrink-0`} aria-hidden="true" />);
  return (
    <span className="relative inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
      <span className="flex gap-0.5 text-ink-200">{row(false)}</span>
      <span className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden text-saffron-400" style={{ width: `${(value / 5) * 100}%` }}>
        {row(true)}
      </span>
    </span>
  );
}

/**
 * Google rating summary + review links, and the genuine reviews the admin has published.
 * Hidden until there is at least one review or a Google link to show.
 */
export function Testimonials({ items, google }: { items: Testimonial[]; google: GoogleReviews }) {
  const readUrl = google.profileUrl || google.reviewUrl;
  if (!items.length && !readUrl) return null;

  const summary = (
    <div className="flex flex-col gap-4 rounded-3xl border border-ink-100 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:gap-6">
      <div className="flex items-center gap-3.5">
        <GoogleIcon className="size-10 shrink-0" />
        {google.rating != null ? (
          <div>
            <p className="flex items-center gap-2">
              <span className="font-display text-3xl leading-none font-semibold text-ink-950">{google.rating.toFixed(1)}</span>
              <Stars value={google.rating} />
            </p>
            <p className="mt-1 text-sm text-ink-500">{google.count ? `Based on ${google.count} Google reviews` : "Rating on Google"}</p>
          </div>
        ) : (
          <div>
            <p className="font-semibold text-ink-950">Reviews on Google</p>
            <p className="text-sm text-ink-500">Read what travellers say, or share your trip.</p>
          </div>
        )}
      </div>
      {(readUrl || google.reviewUrl) && (
        <div className="flex flex-wrap gap-2">
          {readUrl && (
            <ButtonLink href={readUrl} variant="outline" size="sm">
              See all reviews
            </ButtonLink>
          )}
          {google.reviewUrl && (
            <ButtonLink href={google.reviewUrl} variant="dark" size="sm">
              Write a review
            </ButtonLink>
          )}
        </div>
      )}
    </div>
  );

  return (
    <section id="reviews" className="scroll-mt-24 py-20 sm:py-28" aria-labelledby="reviews-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Google reviews"
          title={<span id="reviews-title">What our passengers say</span>}
          intro={items.length ? "Genuine reviews from travellers who have ridden with GK Tours & Travels." : undefined}
          action={summary}
        />
        {items.length > 0 && (
          <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
            {items.map((t) => (
              <li key={t.id} className="w-[85%] shrink-0 snap-start sm:w-[24rem]">
                <figure className="flex h-full flex-col rounded-4xl border border-ink-100 bg-white p-7 shadow-soft">
                  <div className="flex items-start justify-between gap-4">
                    <Quote className="size-8 text-saffron-400" aria-hidden="true" />
                    {t.source === "google" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-2.5 py-1 text-[0.7rem] font-semibold text-ink-600">
                        <GoogleIcon className="size-3.5" /> Google review
                      </span>
                    )}
                  </div>
                  {t.rating ? (
                    <p className="mt-4">
                      <Stars value={t.rating} />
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
        )}
      </div>
    </section>
  );
}
