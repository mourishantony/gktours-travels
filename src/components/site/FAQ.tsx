import { Plus } from "lucide-react";
import type { Faq } from "@/db/schema";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Accessible, JS-free accordion built on <details>, plus FAQPage structured data. */
export function FAQ({ items, callHref, whatsappUrl }: { items: Faq[]; callHref: string; whatsappUrl: string | null }) {
  if (!items.length) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <section id="faq" className="bg-sand-100 py-20 sm:py-28" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="mt-4 text-3xl leading-[1.08] font-semibold text-ink-950 sm:text-4xl lg:text-[2.75rem]">
            Good to know before you book
          </h2>
          <p className="mt-4 text-lg text-ink-600">Vehicles, bookings and tours — answered. Didn&apos;t find yours? Ask us directly.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <a href={callHref} className="inline-flex h-11 items-center rounded-full bg-ink-900 px-5 text-sm font-semibold text-white hover:bg-ink-800">
              Contact us
            </a>
            {whatsappUrl && (
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-ink-200 bg-white px-5 text-sm font-semibold text-ink-900 hover:border-whatsapp">
                <WhatsAppIcon className="size-4.5 text-whatsapp" /> WhatsApp help
              </a>
            )}
          </div>
        </div>

        <div className="divide-y divide-ink-200/70 rounded-4xl bg-white px-6 shadow-soft sm:px-8">
          {items.map((f, i) => (
            <details key={f.id} className="group py-1" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-semibold text-ink-950 [&::-webkit-details-marker]:hidden">
                <span className="flex gap-4">
                  <span className="font-display text-sm text-saffron-600">{String(i + 1).padStart(2, "0")}</span>
                  {f.question}
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-50 transition-all group-open:rotate-45 group-open:bg-saffron-500">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="pr-12 pb-6 pl-9 leading-relaxed text-ink-600">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </section>
  );
}
