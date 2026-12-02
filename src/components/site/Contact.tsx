import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import type { SiteSettings } from "@/db/schema";
import { ContactForm } from "./ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { contactLinks, officeLocations } from "@/lib/contact";
import { mapsEmbedSrc, mapsLink, telHref } from "@/lib/format";

export function Contact({ settings }: { settings: SiteSettings }) {
  const { callHref, whatsappUrl, hasPhone } = contactLinks(settings);
  const offices = officeLocations(settings);
  const location = offices[0].mapQuery;
  const items = [
    hasPhone && { icon: Phone, label: "Phone", value: settings.phone, href: callHref },
    whatsappUrl && { icon: WhatsAppIcon, label: "WhatsApp", value: settings.whatsapp, href: whatsappUrl, external: true },
    settings.email && { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    ...offices.flatMap((o) => [
      { icon: MapPin, label: `${o.kind} · ${o.name}`, value: o.address, href: mapsLink(o.mapQuery), external: true },
      // A branch with its own number gets a separate call line.
      o.kind === "Branch" && o.phone !== settings.phone && telHref(o.phone) && { icon: Phone, label: `${o.name} phone`, value: o.phone, href: telHref(o.phone)! },
    ]),
    settings.hours && { icon: Clock, label: "Operating hours", value: settings.hours },
  ].filter(Boolean) as Array<{ icon: React.ComponentType<{ className?: string }>; label: string; value: string; href?: string; external?: boolean }>;

  return (
    <section id="contact" className="py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title={<span id="contact-title">Plan your next trip with us</span>}
          intro="Questions, custom itineraries or a quick fare check — reach us the way that suits you."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-6">
            <div className="rounded-4xl bg-ink-950 p-6 text-white sm:p-8">
              <p className="font-display text-2xl font-semibold">{settings.businessName}</p>
              <ul className="mt-6 space-y-5">
                {items.map(({ icon: Icon, label, value, href, external }) => (
                  <li key={label} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-saffron-300">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold tracking-[0.14em] text-ink-300 uppercase">{label}</span>
                      {href ? (
                        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="mt-0.5 block break-words font-medium hover:text-saffron-300">
                          {value}
                        </a>
                      ) : (
                        <span className="mt-0.5 block font-medium">{value}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              {!hasPhone && !whatsappUrl && (
                <p className="mt-6 rounded-2xl bg-white/5 px-4 py-3 text-sm text-ink-200">Phone and WhatsApp details are being updated — please use the form and we&apos;ll call you back.</p>
              )}
            </div>

            <div className="relative min-h-72 flex-1 overflow-hidden rounded-4xl border border-ink-100 bg-sand-100">
              <iframe
                title={`Map showing ${location}`}
                src={mapsEmbedSrc(location)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 grayscale-[30%]"
              />
              <a
                href={mapsLink(location)}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-900 shadow-lift hover:bg-saffron-50"
              >
                <Navigation className="size-4" aria-hidden="true" /> Directions
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
