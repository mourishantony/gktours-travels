import "server-only";
import { cache } from "react";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { dropFares, faqs, gallery, offers, settings, testimonials, tourCategories, tours, vehicles } from "@/db/schema";
import type { SiteSettings, TourCategory } from "@/db/schema";
import { tourStartingPrice } from "./data-utils";
import { DEFAULT_SETTINGS } from "./settings-defaults";

/* Public, read-only queries. Pages using these are statically rendered and
   refreshed on demand when an admin saves (revalidatePath in admin actions). */

export const getSettings = cache(async (): Promise<SiteSettings> => {
  const [row] = await db.select().from(settings).where(eq(settings.id, 1)).limit(1);
  return { ...DEFAULT_SETTINGS, ...(row?.data ?? {}) };
});

export const getVehicles = cache(() =>
  db.select().from(vehicles).where(eq(vehicles.active, true)).orderBy(asc(vehicles.sortOrder), asc(vehicles.id)),
);

export { tourStartingPrice };

export type CategoryWithStats = TourCategory & { routeCount: number; startingPrice: number | null };

export const getCategories = cache(async (): Promise<CategoryWithStats[]> => {
  const [cats, rows] = await Promise.all([
    db.select().from(tourCategories).where(eq(tourCategories.active, true)).orderBy(asc(tourCategories.sortOrder), asc(tourCategories.id)),
    db.select({ categoryId: tours.categoryId, startingPrice: tours.startingPrice, fares: tours.fares }).from(tours).where(eq(tours.active, true)),
  ]);
  return cats.map((c) => {
    const own = rows.filter((r) => r.categoryId === c.id);
    const prices = own.map(tourStartingPrice).filter((p): p is number => p != null);
    return { ...c, routeCount: own.length, startingPrice: prices.length ? Math.min(...prices) : null };
  });
});

export const getCategoryBySlug = cache(async (slug: string) => {
  const [cat] = await db
    .select()
    .from(tourCategories)
    .where(and(eq(tourCategories.slug, slug), eq(tourCategories.active, true)))
    .limit(1);
  return cat ?? null;
});

export const getToursByCategory = cache((categoryId: number) =>
  db
    .select()
    .from(tours)
    .where(and(eq(tours.categoryId, categoryId), eq(tours.active, true)))
    .orderBy(asc(tours.sortOrder), asc(tours.id)),
);

export const getTour = cache(async (categorySlug: string, slug: string) => {
  const cat = await getCategoryBySlug(categorySlug);
  if (!cat) return null;
  const [tour] = await db
    .select()
    .from(tours)
    .where(and(eq(tours.categoryId, cat.id), eq(tours.slug, slug), eq(tours.active, true)))
    .limit(1);
  return tour ? { tour, category: cat } : null;
});

export const getAllTourParams = cache(async () => {
  const rows = await db
    .select({ category: tourCategories.slug, route: tours.slug, updatedAt: tours.updatedAt })
    .from(tours)
    .innerJoin(tourCategories, eq(tourCategories.id, tours.categoryId))
    .where(and(eq(tours.active, true), eq(tourCategories.active, true)));
  return rows;
});

export const getFeaturedTours = cache(async () => {
  const rows = await db
    .select({ tour: tours, category: tourCategories })
    .from(tours)
    .innerJoin(tourCategories, eq(tourCategories.id, tours.categoryId))
    .where(and(eq(tours.featured, true), eq(tours.active, true), eq(tourCategories.active, true)))
    .orderBy(asc(tourCategories.sortOrder), asc(tours.sortOrder))
    .limit(8);
  return rows;
});

export const getActiveOffers = cache(async () => {
  const rows = await db.select().from(offers).where(eq(offers.active, true)).orderBy(asc(offers.sortOrder), asc(offers.id));
  const today = new Date().toISOString().slice(0, 10);
  return rows.filter((o) => !o.validUntil || o.validUntil >= today);
});

export const getDropFares = cache(() =>
  db.select().from(dropFares).where(eq(dropFares.active, true)).orderBy(asc(dropFares.sortOrder), asc(dropFares.id)),
);

export const getFaqs = cache(() =>
  db.select().from(faqs).where(eq(faqs.active, true)).orderBy(asc(faqs.sortOrder), asc(faqs.id)),
);

export const getGallery = cache(() =>
  db.select().from(gallery).where(eq(gallery.active, true)).orderBy(asc(gallery.sortOrder), asc(gallery.id)),
);

export const getTestimonials = cache(() =>
  db.select().from(testimonials).where(eq(testimonials.active, true)).orderBy(asc(testimonials.sortOrder), asc(testimonials.id)),
);
