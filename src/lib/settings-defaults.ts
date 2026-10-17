import type { SiteSettings } from "@/db/schema";

/**
 * Initial business settings. Phone/WhatsApp is GK Tours & Travels' booking number; email
 * and address are still to be entered by the admin (Admin → Settings). The UI hides/redirects contact CTAs while they are empty.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  businessName: "GK Tours & Travels",
  tagline: "Travel & Cab Services in Coimbatore",
  phone: "+91 82204 97175",
  whatsapp: "+91 82204 97175",
  email: "",
  address: "",
  city: "Coimbatore, Tamil Nadu",
  mapQuery: "Coimbatore, Tamil Nadu",
  hours: "24 hours, 7 days a week",
  facebook: "",
  instagram: "",
  googleReviewUrl: "",
};
