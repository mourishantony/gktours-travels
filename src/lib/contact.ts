import type { SiteSettings } from "@/db/schema";
import { telHref, whatsappHref } from "./format";

/**
 * Contact CTAs derived from settings. When the admin hasn't entered a phone or
 * WhatsApp number yet, CTAs fall back to the on-page contact form instead of
 * linking to a wrong number.
 */
export function contactLinks(s: SiteSettings, whatsappMessage = `Hi ${s.businessName}, I'd like to book a cab.`) {
  const tel = telHref(s.phone);
  return {
    hasPhone: Boolean(tel),
    callHref: tel ?? "/#contact",
    phoneLabel: s.phone || "Contact us",
    whatsappUrl: whatsappHref(s.whatsapp, whatsappMessage),
  };
}

export type OfficeLocation = { name: string; kind: "Head office" | "Branch"; address: string; mapQuery: string; phone: string };

/** Head office (from address/city) followed by the branch offices, for contact blocks and structured data. */
export function officeLocations(s: SiteSettings): OfficeLocation[] {
  const head: OfficeLocation = {
    name: s.city.split(",")[0].trim() || "Coimbatore",
    kind: "Head office",
    address: s.address || s.city,
    mapQuery: s.address || s.mapQuery || s.city,
    phone: s.phone,
  };
  const branches = (s.branches ?? [])
    .filter((b) => b.name.trim())
    .map((b): OfficeLocation => ({ name: b.name.trim(), kind: "Branch", address: b.address || b.name, mapQuery: b.address || b.name, phone: b.phone || s.phone }));
  return [head, ...branches];
}
