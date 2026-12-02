"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { dropFares, faqs, gallery, offers, settings, testimonials } from "@/db/schema";
import { adminHref } from "@/lib/admin-path";
import { requireAdmin } from "@/lib/auth";
import { checkbox, fail, formObject, optionalInt, parseId, required, requiredInt, revalidateSite, text, zodFail, type ActionState } from "@/lib/admin-actions";
import { getSettings } from "@/lib/data";
import { resolveImageField } from "@/lib/uploads";

async function imageOrError(form: FormData, mustExist = false): Promise<{ image: string | null } | { error: ActionState }> {
  try {
    const image = await resolveImageField(form);
    if (mustExist && !image) return { error: fail("An image is required.", { image: "Upload an image or paste a URL." }) };
    return { image };
  } catch (e) {
    return { error: fail((e as Error).message, { image: (e as Error).message }) };
  }
}

/* ================================= Offers ================================= */

const offerSchema = z.object({
  title: required("Title", 120),
  description: text(400),
  badge: text(30),
  code: text(30),
  validUntil: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date.")]),
  ctaLabel: text(40),
  ctaHref: z.union([z.literal(""), z.string().trim().max(300).regex(/^(\/[^\s]*|https:\/\/[^\s]+)$/, "Use a site path like /tours or an https:// link.")]),
  sortOrder: optionalInt("Sort order"),
});

export async function saveOffer(id: number | null, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = offerSchema.safeParse(formObject(form));
  if (!r.success) return zodFail(r.error);
  const img = await imageOrError(form);
  if ("error" in img) return img.error;
  const data = {
    ...r.data,
    validUntil: r.data.validUntil || null,
    ctaLabel: r.data.ctaLabel || "Book now",
    ctaHref: r.data.ctaHref || "/book",
    sortOrder: r.data.sortOrder ?? 0,
    image: img.image,
    active: checkbox(form, "active"),
  };
  if (id) await db.update(offers).set({ ...data, updatedAt: new Date() }).where(eq(offers.id, parseId(id)));
  else await db.insert(offers).values(data);
  revalidateSite();
  redirect(adminHref("/offers?saved=1"));
}

export async function deleteOffer(id: number) {
  await requireAdmin();
  await db.delete(offers).where(eq(offers.id, parseId(id)));
  revalidateSite();
  redirect(adminHref("/offers?deleted=1"));
}

/* ============================ One-way drop fares =========================== */

const dropFareSchema = z.object({
  title: required("Title", 80),
  vehicle: text(40),
  price: requiredInt("Price", 1),
  note: text(60),
  sortOrder: optionalInt("Sort order"),
});

export async function saveDropFare(id: number | null, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = dropFareSchema.safeParse(formObject(form));
  if (!r.success) return zodFail(r.error);
  const data = { ...r.data, sortOrder: r.data.sortOrder ?? 0, active: checkbox(form, "active") };
  if (id) await db.update(dropFares).set({ ...data, updatedAt: new Date() }).where(eq(dropFares.id, parseId(id)));
  else await db.insert(dropFares).values(data);
  revalidateSite();
  redirect(adminHref("/drops?saved=1"));
}

export async function deleteDropFare(id: number) {
  await requireAdmin();
  await db.delete(dropFares).where(eq(dropFares.id, parseId(id)));
  revalidateSite();
  redirect(adminHref("/drops?deleted=1"));
}

/* ================================== FAQs ================================== */

const faqSchema = z.object({ question: required("Question", 200), answer: required("Answer", 1500), sortOrder: optionalInt("Sort order") });

export async function saveFaq(id: number | null, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = faqSchema.safeParse(formObject(form));
  if (!r.success) return zodFail(r.error);
  const data = { ...r.data, sortOrder: r.data.sortOrder ?? 0, active: checkbox(form, "active") };
  if (id) await db.update(faqs).set({ ...data, updatedAt: new Date() }).where(eq(faqs.id, parseId(id)));
  else await db.insert(faqs).values(data);
  revalidateSite();
  redirect(adminHref("/faqs?saved=1"));
}

export async function deleteFaq(id: number) {
  await requireAdmin();
  await db.delete(faqs).where(eq(faqs.id, parseId(id)));
  revalidateSite();
  redirect(adminHref("/faqs?deleted=1"));
}

/* ================================ Gallery ================================= */

const gallerySchema = z.object({ title: required("Title", 100), alt: text(200), sortOrder: optionalInt("Sort order") });

export async function saveGalleryItem(id: number | null, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = gallerySchema.safeParse(formObject(form));
  if (!r.success) return zodFail(r.error);
  const img = await imageOrError(form, true);
  if ("error" in img) return img.error;
  const data = { ...r.data, image: img.image!, sortOrder: r.data.sortOrder ?? 0, active: checkbox(form, "active") };
  if (id) await db.update(gallery).set({ ...data, updatedAt: new Date() }).where(eq(gallery.id, parseId(id)));
  else await db.insert(gallery).values(data);
  revalidateSite();
  redirect(adminHref("/gallery?saved=1"));
}

export async function deleteGalleryItem(id: number) {
  await requireAdmin();
  await db.delete(gallery).where(eq(gallery.id, parseId(id)));
  revalidateSite();
  redirect(adminHref("/gallery?deleted=1"));
}

/* ============================== Testimonials ============================== */

const testimonialSchema = z.object({
  name: required("Name", 80),
  location: text(80),
  text: required("Review text", 1000),
  rating: z.preprocess((v) => (v === "" || v == null ? null : Number(v)), z.number().int().min(1).max(5).nullable()),
  source: z.enum(["google", "direct"]).catch("google"),
  sortOrder: optionalInt("Sort order"),
});

export async function saveTestimonial(id: number | null, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = testimonialSchema.safeParse(formObject(form));
  if (!r.success) return zodFail(r.error);
  const data = { ...r.data, sortOrder: r.data.sortOrder ?? 0, active: checkbox(form, "active") };
  if (id) await db.update(testimonials).set({ ...data, updatedAt: new Date() }).where(eq(testimonials.id, parseId(id)));
  else await db.insert(testimonials).values(data);
  revalidateSite();
  redirect(adminHref("/testimonials?saved=1"));
}

export async function deleteTestimonial(id: number) {
  await requireAdmin();
  await db.delete(testimonials).where(eq(testimonials.id, parseId(id)));
  revalidateSite();
  redirect(adminHref("/testimonials?deleted=1"));
}

/* ================================ Settings ================================ */

const url = z.union([z.literal(""), z.string().trim().max(300).regex(/^https:\/\/[^\s]+$/, "Use a full https:// link.")]);
const phone = z.union([z.literal(""), z.string().trim().regex(/^\+?[\d\s-]{10,18}$/, "Use a phone number like +91 98765 43210.")]);

const settingsSchema = z.object({
  businessName: required("Business name", 80),
  tagline: text(120),
  phone,
  whatsapp: phone,
  email: z.union([z.literal(""), z.email("Use a valid email address.").max(120)]),
  address: text(300),
  city: text(80),
  mapQuery: text(300),
  hours: text(80),
  facebook: url,
  instagram: url,
  googleReviewUrl: url,
  googleProfileUrl: url,
  googleRating: z.preprocess(
    (v) => (v === "" || v == null ? null : Number(String(v).replace(",", "."))),
    z
      .number({ error: "Enter a rating like 4.8." })
      .min(1, "Google ratings are between 1 and 5.")
      .max(5, "Google ratings are between 1 and 5.")
      .transform((n) => Math.round(n * 10) / 10)
      .nullable(),
  ),
  googleReviewCount: optionalInt("Number of reviews", 1_000_000),
  // Hidden JSON field written by <BranchEditor>.
  branches: z.preprocess(
    (v) => {
      try {
        return JSON.parse(String(v ?? "[]"));
      } catch {
        return null;
      }
    },
    z.array(z.object({ name: required("Branch town", 60), address: text(300), phone })).max(10, "Up to 10 branches."),
  ),
});

export async function saveSettings(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const r = settingsSchema.safeParse(formObject(form));
  if (!r.success) {
    const failed = zodFail(r.error);
    // Row-level errors ("branches.0.name") are shown under the branch editor as a whole.
    const branchError = Object.entries(failed?.fieldErrors ?? {}).find(([k]) => k.startsWith("branches"));
    if (branchError && failed?.fieldErrors) failed.fieldErrors.branches = `Branches: ${branchError[1]}`;
    return failed;
  }
  const data = { ...(await getSettings()), ...r.data };
  await db
    .insert(settings)
    .values({ id: 1, data })
    .onConflictDoUpdate({ target: settings.id, set: { data, updatedAt: new Date() } });
  revalidateSite();
  return { success: "Settings saved. The website has been updated." };
}

/* ======================== Quick publish / unpublish ======================= */

const TOGGLE_TABLES = { offers, dropFares, faqs, gallery, testimonials } as const;

export async function toggleContentActive(table: keyof typeof TOGGLE_TABLES, id: number, active: boolean) {
  await requireAdmin();
  const t = TOGGLE_TABLES[table];
  if (!t) throw new Error("Unknown table");
  await db.update(t).set({ active, updatedAt: new Date() }).where(eq(t.id, parseId(id)));
  revalidateSite();
}
