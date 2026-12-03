import type { SiteSettings } from "@/db/schema";

/**
 * Initial business settings: GK Tours & Travels' booking number and office address. Email
 * is still to be entered by the admin (Admin → Settings). The UI hides/redirects contact CTAs while they are empty.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  businessName: "GK Tours & Travels",
  tagline: "Travel & Cab Services in Coimbatore",
  phone: "+91 70947 60408",
  whatsapp: "+91 70947 60408",
  email: "",
  address: "386, Poonga Nagar, Civil Aerodrome Post, Peelamedu, Coimbatore – 641014",
  city: "Coimbatore, Tamil Nadu",
  mapQuery: "386, Poonga Nagar, Peelamedu, Coimbatore 641014",
  hours: "24 hours, 7 days a week",
  facebook: "",
  instagram: "",
  googleReviewUrl: "",
  googleProfileUrl: "",
  googleRating: null,
  googleReviewCount: null,
  branches: [{ name: "Mettupalayam", address: "Mettupalayam, Tamil Nadu", phone: "" }],
};
