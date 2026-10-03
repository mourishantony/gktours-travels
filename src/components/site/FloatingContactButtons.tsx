import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Desktop: floating round buttons. Mobile: sticky bottom action bar. */
export function FloatingContactButtons({ callHref, whatsappUrl }: { callHref: string; whatsappUrl: string | null }) {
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
      </div>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-ink-100 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-lg md:hidden"
      >
        <a href={callHref} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-ink-900 text-sm font-semibold text-white">
          <Phone className="size-4" aria-hidden="true" /> Call now
        </a>
        {whatsappUrl ? (
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp text-sm font-semibold text-white">
            <WhatsAppIcon className="size-5" /> WhatsApp
          </a>
        ) : (
          <Link href="/#contact" className="flex h-12 items-center justify-center gap-2 rounded-xl border border-ink-200 text-sm font-semibold text-ink-900">
            Message
          </Link>
        )}
        <Link href="/book" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-saffron-500 text-sm font-semibold text-ink-950">
          <CalendarCheck className="size-4" aria-hidden="true" /> Book
        </Link>
      </nav>
    </>
  );
}
