import Link from "next/link";
import { CalendarCheck, MessageSquareText, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Desktop: floating round buttons. Mobile: sticky bottom action bar. */
export function FloatingContactButtons({ callHref, whatsappUrl, hasPhone }: { callHref: string; whatsappUrl: string | null; hasPhone: boolean }) {
  // Mobile bar shows only actions that work: Call / WhatsApp when configured, else a contact-form shortcut.
  const cols = 1 + (hasPhone ? 1 : 0) + (whatsappUrl ? 1 : 0) + (!hasPhone && !whatsappUrl ? 1 : 0);
  const btn = "flex h-12 min-w-0 items-center justify-center gap-2 rounded-xl px-2 text-sm font-semibold";
  return (
    <>
      <div className="fixed right-6 bottom-6 z-40 hidden flex-col gap-3 md:flex">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="group relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition-transform hover:scale-105"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.5s]" aria-hidden="true" />
            <WhatsAppIcon className="relative size-7" />
            <span className="pointer-events-none absolute right-full mr-3 rounded-lg bg-ink-950 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">
              WhatsApp us
            </span>
          </a>
        )}
        {hasPhone && (
          <a
            href={callHref}
            aria-label="Call GK Tours & Travels"
            className="group relative grid size-14 place-items-center rounded-full bg-ink-900 text-white shadow-lift transition-transform hover:scale-105"
          >
            <Phone className="size-6" aria-hidden="true" />
            <span className="pointer-events-none absolute right-full mr-3 rounded-lg bg-ink-950 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">
              Call now
            </span>
          </a>
        )}
      </div>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid gap-2 border-t border-ink-100 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-16px_rgb(14_24_52/0.3)] backdrop-blur-lg md:hidden"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {hasPhone && (
          <a href={callHref} className={`${btn} bg-ink-900 text-white`}>
            <Phone className="size-4 shrink-0" aria-hidden="true" /> Call
          </a>
        )}
        {whatsappUrl && (
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${btn} bg-whatsapp text-white`}>
            <WhatsAppIcon className="size-5 shrink-0" /> WhatsApp
          </a>
        )}
        {!hasPhone && !whatsappUrl && (
          <Link href="/#contact" className={`${btn} border border-ink-200 text-ink-900`}>
            <MessageSquareText className="size-4 shrink-0" aria-hidden="true" /> Message us
          </Link>
        )}
        <Link href="/book" className={`${btn} bg-saffron-500 text-ink-950`}>
          <CalendarCheck className="size-4 shrink-0" aria-hidden="true" /> Book a ride
        </Link>
      </nav>
    </>
  );
}
