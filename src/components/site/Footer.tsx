import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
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
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GK Tours &amp; Travels. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>Doorstep pickup &amp; drop across Tamil Nadu</span>
            <Link href="/credits" className="underline-offset-4 hover:text-saffron-300 hover:underline">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
