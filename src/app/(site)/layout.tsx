import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FloatingContactButtons } from "@/components/site/FloatingContactButtons";
import { getSettings } from "@/lib/data";
import { contactLinks } from "@/lib/contact";
import { AREAS_SERVED } from "@/lib/content";
import { SITE_URL } from "@/lib/site-url";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  const links = contactLinks(settings);

  // Local-business structured data — only fields that are actually configured.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_URL}/#business`,
    name: settings.businessName,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/opengraph-image`,
    description:
      "Cab and travel services from Coimbatore: local hourly cabs, outstation trips, airport transfers, corporate travel and South India tour packages.",
    areaServed: AREAS_SERVED,
    ...(settings.phone && { telephone: settings.phone }),
    ...(settings.email && { email: settings.email }),
    address: {
      "@type": "PostalAddress",
      // "386, Poonga Nagar, …, Peelamedu, Coimbatore – 641014" → street part + PIN code.
      ...(settings.address && { streetAddress: settings.address.replace(/,?\s*Coimbatore\b.*$/i, "").trim() || settings.address }),
      ...(settings.address.match(/\b\d{6}\b/) && { postalCode: settings.address.match(/\b\d{6}\b/)![0] }),
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    ...(/24/.test(settings.hours) && {
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    }),
    ...((settings.facebook || settings.instagram || settings.googleProfileUrl) && {
      sameAs: [settings.facebook, settings.instagram, settings.googleProfileUrl].filter(Boolean),
    }),
  };

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-lg bg-ink-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Navbar callHref={links.callHref} whatsappUrl={links.whatsappUrl} phoneLabel={links.hasPhone ? settings.phone : "Call us"} />
      <main id="main">{children}</main>
      <Footer settings={settings} />
      <FloatingContactButtons callHref={links.callHref} whatsappUrl={links.whatsappUrl} hasPhone={links.hasPhone} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
