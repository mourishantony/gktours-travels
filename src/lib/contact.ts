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
