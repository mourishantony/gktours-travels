"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { tourCategories, tours, vehicles, type Fare } from "@/db/schema";
import { adminHref } from "@/lib/admin-path";
import { requireAdmin } from "@/lib/auth";
import {
  checkbox,
  fail,
  formObject,
  isForeignKeyViolation,
  isUniqueViolation,
  lines,
  optionalInt,
  parseId,
  required,
  requiredInt,
  revalidateSite,
  slug,
  text,
  zodFail,
  type ActionState,
} from "@/lib/admin-actions";
import { slugify } from "@/lib/format";
import { removeUpload, resolveImageField } from "@/lib/uploads";

/* ================================ Vehicles ================================ */

const vehicleSchema = z.object({
  name: required("Name", 80),
  slug: slug.or(z.literal("")),
  category: required("Category", 40),
  bodyStyle: z.enum(["sedan", "suv", "van"]),
  seats: requiredInt("Seats", 1, 60),
  ac: z.enum(["ac", "non-ac", "unspecified"]),
  description: text(600),
  sortOrder: optionalInt("Sort order"),
});

const localSchema = z.object({
  local_price10h: requiredInt("10-hour fare", 1),
  local_freeKm: requiredInt("Free km", 0),
  local_extraHour: requiredInt("Extra hour", 0),
  local_extraKm: requiredInt("Extra km", 0),
});
const dayRequired = z.object({
  day_perDay: requiredInt("Per-day fare", 1),
  day_rentPerDay: optionalInt("Rent per day"),
  day_freeKmPerDay: requiredInt("Free km per day", 0),
  day_extraKm: requiredInt("Extra km", 0),
});
const kmSchema = z.object({
  km_minFare: requiredInt("Minimum fare", 1),
  km_minKmPerDay: requiredInt("Min km per day", 1),
  km_perKm: requiredInt("Fare per km", 1),
  km_driverBata: requiredInt("Driver bata", 0),
});
const airportSchema = z.object({
  airport_hotelFare: optionalInt("Hotel drop fare"),
  airport_hotelKm: optionalInt("Hotel drop distance", 200),
  airport_fare: optionalInt("Route fare"),
});

async function parseVehicle(form: FormData) {
  const raw = formObject(form);
  const base = vehicleSchema.safeParse(raw);
  if (!base.success) return { error: zodFail(base.error) };
  const v = base.data;

  const tariffs: Pick<typeof vehicles.$inferInsert, "local" | "outstationDay" | "outstationKm" | "airport"> = {
    local: null,
    outstationDay: null,
    outstationKm: null,
    airport: null,
  };
  if (checkbox(form, "local_enabled")) {
    const r = localSchema.safeParse(raw);
    if (!r.success) return { error: zodFail(r.error) };
    tariffs.local = { price10h: r.data.local_price10h, freeKm: r.data.local_freeKm, extraHour: r.data.local_extraHour, extraKm: r.data.local_extraKm, has8h: checkbox(form, "local_has8h") };
  }
  if (checkbox(form, "day_enabled")) {
    const r = dayRequired.safeParse(raw);
    if (!r.success) return { error: zodFail(r.error) };
    tariffs.outstationDay = { perDay: r.data.day_perDay, rentPerDay: r.data.day_rentPerDay, freeKmPerDay: r.data.day_freeKmPerDay, extraKm: r.data.day_extraKm };
  }
  if (checkbox(form, "km_enabled")) {
    const r = kmSchema.safeParse(raw);
    if (!r.success) return { error: zodFail(r.error) };
    tariffs.outstationKm = { minFare: r.data.km_minFare, minKmPerDay: r.data.km_minKmPerDay, perKm: r.data.km_perKm, driverBata: r.data.km_driverBata };
  }
  if (checkbox(form, "airport_enabled")) {
    const r = airportSchema.safeParse(raw);
    if (!r.success) return { error: zodFail(r.error) };
    const { airport_hotelFare: hotelFare, airport_hotelKm: hotelKm, airport_fare: fare } = r.data;
    const routes = lines(form.get("airport_routes"), 10);
    if (routes.length && !fare) return { error: fail("Enter the fare for the listed airport routes.", { airport_fare: "Enter the fare for these routes." }) };
    if (!hotelFare && !routes.length) {
      return { error: fail("Enter an airport → hotel fare or at least one route, or switch airport transfer off.", { airport_hotelFare: "Enter a fare or add routes." }) };
    }
    tariffs.airport = { fare: fare ?? 0, routes, hotel: hotelFare ? { fare: hotelFare, km: hotelKm || 10 } : null };
  }

  let image: string | null;
  try {
    image = await resolveImageField(form);
  } catch (e) {
    return { error: fail((e as Error).message, { image: (e as Error).message }) };
  }

  return {
    data: {
      ...v,
      slug: v.slug || slugify(v.name),
      sortOrder: v.sortOrder ?? 0,
      image,
      featured: checkbox(form, "featured"),
      active: checkbox(form, "active"),
      ...tariffs,
    },
  };
}

export async function saveVehicle(id: number | null, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const parsed = await parseVehicle(form);
  if ("error" in parsed) return parsed.error;
  const [previous] = id ? await db.select({ image: vehicles.image }).from(vehicles).where(eq(vehicles.id, parseId(id))).limit(1) : [];
  try {
    if (id) await db.update(vehicles).set({ ...parsed.data, updatedAt: new Date() }).where(eq(vehicles.id, parseId(id)));
    else await db.insert(vehicles).values(parsed.data);
  } catch (err) {
    if (parsed.data.image !== previous?.image) await removeUpload(parsed.data.image); // discard the just-uploaded file
    if (isUniqueViolation(err)) return fail("Another vehicle already uses this slug.", { slug: "Slug must be unique." });
    throw err;
  }
  // Photo replaced or removed → delete the old uploaded file.
  if (previous?.image && previous.image !== parsed.data.image) await removeUpload(previous.image);
  revalidateSite();
  redirect(adminHref("/vehicles?saved=1"));
}

export async function deleteVehicle(id: number) {
  await requireAdmin();
  const [deleted] = await db.delete(vehicles).where(eq(vehicles.id, parseId(id))).returning({ image: vehicles.image });
  await removeUpload(deleted?.image);
  revalidateSite();
  redirect(adminHref("/vehicles?deleted=1"));
}

/* ============================ Tour categories ============================ */

const categorySchema = z.object({
  name: required("Name", 80),
  slug: slug.or(z.literal("")),
  kind: z.enum(["tour", "temple"]),
  days: optionalInt("Days", 60),
  summary: text(400),
  sortOrder: optionalInt("Sort order"),
});

export async function saveCategory(id: number | null, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = categorySchema.safeParse(formObject(form));
  if (!r.success) return zodFail(r.error);
  let image: string | null;
  try {
    image = await resolveImageField(form);
  } catch (e) {
    return fail((e as Error).message, { image: (e as Error).message });
  }
  const data = { ...r.data, slug: r.data.slug || slugify(r.data.name), sortOrder: r.data.sortOrder ?? 0, image, active: checkbox(form, "active") };
  try {
    if (id) await db.update(tourCategories).set({ ...data, updatedAt: new Date() }).where(eq(tourCategories.id, parseId(id)));
    else await db.insert(tourCategories).values(data);
  } catch (err) {
    if (isUniqueViolation(err)) return fail("Another category already uses this slug.", { slug: "Slug must be unique." });
    throw err;
  }
  revalidateSite();
  redirect(adminHref("/categories?saved=1"));
}

export async function deleteCategory(id: number): Promise<ActionState> {
  await requireAdmin();
  try {
    await db.delete(tourCategories).where(eq(tourCategories.id, parseId(id)));
  } catch (err) {
    if (isForeignKeyViolation(err)) return fail("This category still has tours. Move or delete its tours first.");
    throw err;
  }
  revalidateSite();
  redirect(adminHref("/categories?deleted=1"));
}

/* ================================= Tours ================================= */

const fareSchema = z.object({
  label: required("Vehicle name", 80),
  type: text(40),
  seats: text(10),
  price: z.number().int().min(1, "Fare must be at least ₹1.").max(10_000_000),
  vehicleId: z.number().int().positive().nullable(),
});

const tourSchema = z.object({
  categoryId: requiredInt("Category", 1),
  title: required("Title", 160),
  slug: slug.or(z.literal("")),
  origin: text(60),
  summary: text(600),
  startingPrice: optionalInt("Starting price"),
  sortOrder: optionalInt("Sort order"),
});

export async function saveTour(id: number | null, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = tourSchema.safeParse(formObject(form));
  if (!r.success) return zodFail(r.error);

  let fares: Fare[];
  try {
    const parsed = z.array(fareSchema).max(30).safeParse(JSON.parse(String(form.get("fares") ?? "[]")));
    if (!parsed.success) return fail(`Fares: ${parsed.error.issues[0]?.message ?? "invalid rows"}`, { fares: "Check the fare rows." });
    fares = parsed.data;
  } catch {
    return fail("Fares could not be read.", { fares: "Check the fare rows." });
  }

  let image: string | null;
  try {
    image = await resolveImageField(form);
  } catch (e) {
    return fail((e as Error).message, { image: (e as Error).message });
  }

  const data = {
    ...r.data,
    slug: r.data.slug || slugify(r.data.title),
    sortOrder: r.data.sortOrder ?? 0,
    highlights: lines(form.get("highlights"), 12),
    inclusions: lines(form.get("inclusions"), 12),
    fares,
    image,
    featured: checkbox(form, "featured"),
    active: checkbox(form, "active"),
  };
  try {
    if (id) await db.update(tours).set({ ...data, updatedAt: new Date() }).where(eq(tours.id, parseId(id)));
    else await db.insert(tours).values(data);
  } catch (err) {
    if (isUniqueViolation(err)) return fail("This category already has a tour with this slug.", { slug: "Slug must be unique within the category." });
    if (isForeignKeyViolation(err)) return fail("Choose a valid category.", { categoryId: "Choose a valid category." });
    throw err;
  }
  revalidateSite();
  redirect(adminHref(`/tours?saved=1&category=${data.categoryId}`));
}

export async function deleteTour(id: number) {
  await requireAdmin();
  await db.delete(tours).where(eq(tours.id, parseId(id)));
  revalidateSite();
  redirect(adminHref("/tours?deleted=1"));
}

/* ======================= Quick publish / unpublish ======================= */

const TOGGLE_TABLES = { vehicles, tours, categories: tourCategories } as const;

export async function toggleCatalogueActive(table: keyof typeof TOGGLE_TABLES, id: number, active: boolean) {
  await requireAdmin();
  const t = TOGGLE_TABLES[table];
  if (!t) throw new Error("Unknown table");
  await db.update(t).set({ active, updatedAt: new Date() }).where(eq(t.id, parseId(id)));
  revalidateSite();
}
