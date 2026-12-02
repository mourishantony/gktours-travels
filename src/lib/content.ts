/**
 * Static marketing content. Every statement here is grounded in the business
 * information supplied for GK Tours & Travels — avoid adding unverified claims
 * (years in business, ratings, customer counts, awards).
 */

export const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/fleet", label: "Fleet & Tariff" },
  { href: "/tours", label: "Tours" },
  { href: "/#about", label: "About" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
] as const;

export type ServiceIcon = "clock" | "calendar" | "route" | "plane" | "briefcase" | "mountain" | "temple";

export const SERVICES: Array<{ icon: ServiceIcon; title: string; text: string; href: string; cta: string }> = [
  {
    icon: "clock",
    title: "Local hourly duty",
    text: "8 and 10-hour cab packages inside Coimbatore — for business meetings, city sightseeing or a day of errands, on your schedule.",
    href: "/fleet#local",
    cta: "See local fares",
  },
  {
    icon: "calendar",
    title: "Outstation · day basis",
    text: "Keep a car and driver for the whole day. One per-day price covers the rent and driver bata, with free kilometres included.",
    href: "/fleet#outstation-day",
    cta: "See day rates",
  },
  {
    icon: "route",
    title: "Outstation · km basis",
    text: "Pay per kilometre with a daily minimum. Works well for long one-off drives across Tamil Nadu and South India.",
    href: "/fleet#outstation-km",
    cta: "See per-km rates",
  },
  {
    icon: "plane",
    title: "Airport drop & transfer",
    text: "Flat fares from Coimbatore Airport to your hotel within 10 km, then a simple per-km rate. Punctual pickups, fares agreed up front.",
    href: "/fleet#airport",
    cta: "See airport fares",
  },
  {
    icon: "briefcase",
    title: "Corporate booking",
    text: "Travel arrangements shaped around how your business works, from client pickups to regular staff movement.",
    href: "/book?trip=corporate",
    cta: "Request a quote",
  },
  {
    icon: "mountain",
    title: "South India tour packages",
    text: "Private-cab tours of 1 to 9 days to hill stations, backwaters, beaches and heritage towns, with itineraries you can customise.",
    href: "/tours",
    cta: "Browse tours",
  },
  {
    icon: "temple",
    title: "Temple & pilgrimage tours",
    text: "The two-day Navagraha circuit and temple yatras across South India, priced as all-inclusive private cab fares.",
    href: "/tours#temple",
    cta: "View temple tours",
  },
];

export const WHY_CHOOSE_US = [
  { title: "Verified, route-expert drivers", text: "Drivers who know the ghat roads, temple towns and highways you're travelling on." },
  { title: "Itineraries built around you", text: "Tell us your dates and stops — we tailor the route instead of forcing a fixed plan." },
  { title: "Transparent per-km pricing", text: "Published tariffs for every vehicle, with tolls and parking shown separately." },
  { title: "Clean, well-maintained fleet", text: "Sedans, MUVs, SUVs and 14-seat travellers, kept sanitised and road-ready." },
  { title: "Easy booking", text: "Book in a minute online, or simply call or WhatsApp — whichever suits you." },
  { title: "Support around the clock", text: "Our desk is reachable 24/7 before, during and after your trip." },
];

export const BOOKING_STEPS = [
  { title: "Send your request", text: "Use the form, call or WhatsApp with your pickup, drop, date and vehicle." },
  { title: "We confirm by phone", text: "Our team calls you back to confirm the route, vehicle and fare." },
  { title: "Ride with us", text: "Your driver arrives at your doorstep at the agreed time." },
];

export const AREAS_SERVED = [
  "Coimbatore",
  "Mettupalayam",
  "Pollachi",
  "Tirupur",
  "Valparai",
  "Ooty",
  "Kodaikanal",
  "Munnar",
  "Cochin",
  "Madurai",
  "Coorg",
  "Rameshwaram",
];

export const TARIFF_TABS = [
  { id: "local", label: "Local · 10 hrs", short: "Local · 10 hrs" },
  { id: "outstation-day", label: "Outstation · per day", short: "Outstation · day" },
  { id: "outstation-km", label: "Outstation · per km", short: "Outstation · km" },
  { id: "airport", label: "Airport · one-way", short: "Airport drop" },
] as const;

export type TariffTab = (typeof TARIFF_TABS)[number]["id"];
