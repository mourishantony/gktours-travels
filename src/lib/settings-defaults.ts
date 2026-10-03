import type { SiteSettings } from "@/db/schema";

/**
 * Initial business settings. Contact fields are intentionally empty: GK Tours &
 * Travels' phone, WhatsApp, email and address must be entered by the admin
 * (Admin → Settings). The UI hides/redirects contact CTAs while they are empty.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  businessName: "GK Tours & Travels",
  tagline: "Travel & Cab Services in Coimbatore",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  city: "Coimbatore, Tamil Nadu",
  mapQuery: "Coimbatore, Tamil Nadu",
  hours: "24 hours, 7 days a week",
  facebook: "",
  instagram: "",
  googleReviewUrl: "",
};
