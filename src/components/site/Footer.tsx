import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, SquareTerminal } from "lucide-react";
import type { SiteSettings } from "@/db/schema";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, GoogleIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { NAV_LINKS, SERVICES } from "@/lib/content";
import { contactLinks, officeLocations } from "@/lib/contact";
import { mapsLink } from "@/lib/format";

export function Footer({ settings }: { settings: SiteSettings }) {
  const { callHref, whatsappUrl, hasPhone } = contactLinks(settings);
  const socials = [
    settings.facebook && { href: settings.facebook, label: "Facebook", Icon: FacebookIcon },
    settings.instagram && { href: settings.instagram, label: "Instagram", Icon: InstagramIcon },
    whatsappUrl && { href: whatsappUrl, label: "WhatsApp", Icon: WhatsAppIcon },
    (settings.googleProfileUrl || settings.googleReviewUrl) && { href: settings.googleProfileUrl || settings.googleReviewUrl, label: "Google reviews", Icon: GoogleIcon },
  ].filter(Boolean) as Array<{ href: string; label: string; Icon: typeof WhatsAppIcon }>;

  return (
    <footer className="relative overflow-hidden bg-ink-950 pb-24 text-ink-200 md:pb-0">
      <div className="pointer-events-none absolute -top-40 -right-40 size-[28rem] rounded-full bg-saffron-500/10 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:gap-12 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div className="col-span-2 max-w-sm lg:col-span-1">
          <Logo tone="light" layout="stacked" />
          <p className="mt-5 text-sm leading-relaxed text-ink-300">
            Cab and travel services from Coimbatore and Mettupalayam — local hourly cabs, outstation trips, airport transfers, corporate travel and private-cab tour packages across South India.
          </p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-white/10 text-ink-200 transition-colors hover:border-saffron-400 hover:text-saffron-300"
                  >
                    <Icon className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-white uppercase">Quick links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-saffron-300">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/book" className="transition-colors hover:text-saffron-300">
                Book a ride
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-white uppercase">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <Link href={s.href} className="transition-colors hover:text-saffron-300">
                  {s.title.charAt(0).toUpperCase() + s.title.slice(1)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-white uppercase">Get in touch</h2>
          <ul className="mt-5 space-y-4 text-sm">
            {hasPhone && (
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-saffron-400" aria-hidden="true" />
                <a href={callHref} className="hover:text-saffron-300">
                  {settings.phone}
                </a>
              </li>
            )}
            {settings.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-saffron-400" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="break-all hover:text-saffron-300">
                  {settings.email}
                </a>
              </li>
            )}
            {officeLocations(settings).map((o) => (
              <li key={o.name} className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-saffron-400" aria-hidden="true" />
                <a href={mapsLink(o.mapQuery)} target="_blank" rel="noopener noreferrer" className="hover:text-saffron-300">
                  <span className="block text-xs font-semibold tracking-wide text-ink-300 uppercase">
                    {o.name} {o.kind === "Head office" ? "· Head office" : "branch"}
                  </span>
                  {o.address}
                </a>
              </li>
            ))}
            {settings.hours && (
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-saffron-400" aria-hidden="true" />
                <span>{settings.hours}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        {/* Stacked and centred below lg; lg:pr-28 keeps the badge clear of the floating WhatsApp/Call buttons. */}
        <div className="container-x flex flex-col items-center gap-5 py-7 text-center text-xs text-ink-400 lg:flex-row lg:justify-between lg:pr-28 lg:text-left 2xl:pr-8">
          <div className="space-y-1.5">
            <p className="text-sm text-ink-300">© {new Date().getFullYear()} GK Tours &amp; Travels. All rights reserved.</p>
            <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 lg:justify-start">
              <span>Doorstep pickup &amp; drop across Tamil Nadu</span>
              <Link href="/credits" className="underline-offset-4 hover:text-saffron-300 hover:underline">
                Photo credits
              </Link>
            </p>
          </div>

          {/* Developer credit. No "noreferrer", so visits show up in the developer site's analytics. */}
          <a
            href="https://freelance-website-nu-inky.vercel.app/"
            target="_blank"
            rel="noopener"
            aria-label="Developed by Mourish Antony C (opens in a new tab)"
            className="group inline-flex shrink-0 flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-xl border border-saffron-500/40 bg-white/[0.03] px-4 py-2.5 text-sm text-ink-200 transition-colors hover:border-saffron-400 hover:bg-saffron-500/10"
          >
            {/* Two unbreakable halves: on very narrow phones they stack instead of splitting words. */}
            <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
              <SquareTerminal className="size-4 text-saffron-400" aria-hidden="true" />
              Developed by
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span className="font-bold tracking-wide text-saffron-400 uppercase underline decoration-saffron-400/60 decoration-dotted underline-offset-4 group-hover:text-saffron-300">
                Mourish Antony C
              </span>
              <ArrowUpRight
                className="size-3.5 text-saffron-400/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
