import type { SiteSettings } from "@/db/schema";

/**
 * Initial business settings. WhatsApp is GK Tours & Travels' booking number; phone,
 * email and address are still to be entered by the admin (Admin → Settings). The UI hides/redirects contact CTAs while they are empty.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  businessName: "GK Tours & Travels",
  tagline: "Travel & Cab Services in Coimbatore",
  phone: "",
  whatsapp: "+91 63810 32833",
  email: "",
  address: "",
  city: "Coimbatore, Tamil Nadu",
  mapQuery: "Coimbatore, Tamil Nadu",
  hours: "24 hours, 7 days a week",
  facebook: "",
  instagram: "",
  googleReviewUrl: "",
};
