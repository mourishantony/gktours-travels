import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, uniqueIndex, index } from "drizzle-orm/sqlite-core";

/* ----------------------------- JSON column shapes ----------------------------- */

/** A branch office. Empty `phone` means it uses the main booking number. */
export type Branch = { name: string; address: string; phone: string };

export type SiteSettings = {
  businessName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  mapQuery: string;
  hours: string;
  facebook: string;
  instagram: string;
  googleReviewUrl: string;
  /** Google Maps / Business Profile page where visitors can read all reviews. */
  googleProfileUrl: string;
  /** Overall Google rating and review count, copied from the Business Profile by the admin. */
  googleRating: number | null;
  googleReviewCount: number | null;
  /** Branch offices besides the head office (`address` / `city`). */
  branches: Branch[];
};

/** Local hourly duty (city use). Only the 10-hour fare is published. */
export type LocalTariff = {
  price10h: number;
  freeKm: number;
  extraHour: number;
  extraKm: number;
  has8h: boolean;
};

/** Outstation, billed on kilometres with a daily minimum. */
export type OutstationKmTariff = {
  minFare: number;
  minKmPerDay: number;
  perKm: number;
  driverBata: number;
};

/** Outstation, billed per day (rent + driver bata). */
export type OutstationDayTariff = {
  perDay: number;
  rentPerDay: number | null;
  freeKmPerDay: number;
  extraKm: number;
};

/**
 * One-way airport transfers: an optional airport → hotel drop (flat fare up to `hotel.km`;
 * beyond that, the vehicle's per-km rate) plus one fixed fare for the listed routes.
 */
export type AirportTariff = {
  fare: number;
  routes: string[];
  hotel?: { fare: number; km: number } | null;
};

export type Fare = {
  label: string;
  type: string;
  seats: string;
  price: number;
  vehicleId: number | null;
};

const timestamps = {
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
};

/* ---------------------------------- Tables ---------------------------------- */

export const settings = sqliteTable("settings", {
  id: integer("id").primaryKey(),
  data: text("data", { mode: "json" }).$type<SiteSettings>().notNull(),
  updatedAt: timestamps.updatedAt,
});

export const vehicles = sqliteTable("vehicles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  bodyStyle: text("body_style", { enum: ["sedan", "suv", "van"] }).notNull().default("sedan"),
  seats: integer("seats").notNull(),
  ac: text("ac", { enum: ["ac", "non-ac", "unspecified"] }).notNull().default("unspecified"),
  description: text("description").notNull().default(""),
  image: text("image"),
  local: text("local", { mode: "json" }).$type<LocalTariff | null>(),
  outstationKm: text("outstation_km", { mode: "json" }).$type<OutstationKmTariff | null>(),
  outstationDay: text("outstation_day", { mode: "json" }).$type<OutstationDayTariff | null>(),
  airport: text("airport", { mode: "json" }).$type<AirportTariff | null>(),
  featured: integer("featured", { mode: "boolean" }).notNull().default(false),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const tourCategories = sqliteTable("tour_categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  kind: text("kind", { enum: ["tour", "temple"] }).notNull().default("tour"),
  days: integer("days"),
  summary: text("summary").notNull().default(""),
  image: text("image"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const tours = sqliteTable(
  "tours",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    categoryId: integer("category_id")
      .notNull()
      .references(() => tourCategories.id, { onDelete: "restrict" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    origin: text("origin").notNull().default(""),
    summary: text("summary").notNull().default(""),
    highlights: text("highlights", { mode: "json" }).$type<string[]>().notNull().default([]),
    fares: text("fares", { mode: "json" }).$type<Fare[]>().notNull().default([]),
    inclusions: text("inclusions", { mode: "json" }).$type<string[]>().notNull().default([]),
    startingPrice: integer("starting_price"),
    image: text("image"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (t) => [uniqueIndex("tours_category_slug").on(t.categoryId, t.slug), index("tours_category").on(t.categoryId)],
);

export const offers = sqliteTable("offers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  badge: text("badge").notNull().default(""),
  code: text("code").notNull().default(""),
  validUntil: text("valid_until"),
  image: text("image"),
  ctaLabel: text("cta_label").notNull().default("Book now"),
  ctaHref: text("cta_href").notNull().default("/book"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

/** Flat one-way drop fares from Coimbatore (e.g. "Tiruppur Drop") and other fixed-price packages. */
export const dropFares = sqliteTable("drop_fares", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  vehicle: text("vehicle").notNull().default("Sedan"),
  price: integer("price").notNull(),
  note: text("note").notNull().default("Toll extra"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const faqs = sqliteTable("faqs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const gallery = sqliteTable("gallery", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  alt: text("alt").notNull().default(""),
  image: text("image").notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const testimonials = sqliteTable("testimonials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  location: text("location").notNull().default(""),
  text: text("text").notNull(),
  rating: integer("rating"),
  source: text("source", { enum: ["google", "direct"] }).notNull().default("google"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  ...timestamps,
});

export const BOOKING_STATUSES = ["new", "contacted", "confirmed", "completed", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const bookings = sqliteTable(
  "bookings",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    kind: text("kind", { enum: ["booking", "contact"] }).notNull().default("booking"),
    tripType: text("trip_type").notNull().default(""),
    pickup: text("pickup").notNull().default(""),
    drop: text("drop_location").notNull().default(""),
    travelDate: text("travel_date").notNull().default(""),
    travelTime: text("travel_time").notNull().default(""),
    returnDate: text("return_date").notNull().default(""),
    vehicle: text("vehicle").notNull().default(""),
    passengers: integer("passengers"),
    packageRef: text("package_ref").notNull().default(""),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email").notNull().default(""),
    message: text("message").notNull().default(""),
    status: text("status", { enum: BOOKING_STATUSES }).notNull().default("new"),
    adminNotes: text("admin_notes").notNull().default(""),
    ...timestamps,
  },
  (t) => [index("bookings_status").on(t.status), index("bookings_created").on(t.createdAt)],
);

export const admins = sqliteTable("admins", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  ...timestamps,
});

export const sessions = sqliteTable("sessions", {
  id: text("id").primaryKey(), // sha256 of the cookie token
  adminId: integer("admin_id")
    .notNull()
    .references(() => admins.id, { onDelete: "cascade" }),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
});

export type Vehicle = typeof vehicles.$inferSelect;
export type TourCategory = typeof tourCategories.$inferSelect;
export type Tour = typeof tours.$inferSelect;
export type Offer = typeof offers.$inferSelect;
export type DropFare = typeof dropFares.$inferSelect;
export type Faq = typeof faqs.$inferSelect;
export type GalleryItem = typeof gallery.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
