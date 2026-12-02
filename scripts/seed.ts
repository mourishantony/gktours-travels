/**
 * Seeds the database with the initial catalogue (vehicles, tours, FAQs, gallery),
 * default site settings and the first admin account.
 *
 * Safe to re-run: each table is only seeded while it is empty, so edits made in the
 * admin panel are never overwritten. Pass --reset-content to wipe and reload the
 * catalogue tables (bookings, settings and admins are never touched by the reset).
 *
 * Usage: npm run db:seed [-- --reset-content]
 */
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { count, eq } from "drizzle-orm";
import type { SQLiteTable } from "drizzle-orm/sqlite-core";
import * as schema from "../src/db/schema";
import { hashPassword } from "../src/lib/password";
import { DEFAULT_SETTINGS } from "../src/lib/settings-defaults";
import vehiclesData from "../src/db/seed-data/vehicles.json";
import categoriesData from "../src/db/seed-data/categories.json";
import toursData from "../src/db/seed-data/tours.json";
import faqsData from "../src/db/seed-data/faqs.json";
import galleryData from "../src/db/seed-data/gallery.json";
import dropsData from "../src/db/seed-data/drops.json";

const client = createClient({
  url: process.env.DATABASE_URL ?? "file:./data/gk.db",
  authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
});
const db = drizzle(client, { schema });
const reset = process.argv.includes("--reset-content");

async function isEmpty(table: SQLiteTable) {
  const [row] = await db.select({ n: count() }).from(table);
  return row.n === 0;
}

async function main() {
  if (reset) {
    await db.delete(schema.tours);
    await db.delete(schema.tourCategories);
    await db.delete(schema.vehicles);
    await db.delete(schema.faqs);
    await db.delete(schema.gallery);
    console.log("• Catalogue tables cleared");
  }

  if (await isEmpty(schema.settings)) {
    await db.insert(schema.settings).values({ id: 1, data: DEFAULT_SETTINGS });
    console.log("✓ Settings");
  }

  if (await isEmpty(schema.vehicles)) {
    await db.insert(schema.vehicles).values(vehiclesData as (typeof schema.vehicles.$inferInsert)[]);
    console.log(`✓ Vehicles (${vehiclesData.length})`);
  }

  if (await isEmpty(schema.tourCategories)) {
    await db.insert(schema.tourCategories).values(categoriesData as (typeof schema.tourCategories.$inferInsert)[]);
    console.log(`✓ Tour categories (${categoriesData.length})`);
  }

  if (await isEmpty(schema.tours)) {
    const cats = await db.select().from(schema.tourCategories);
    const vehicles = await db.select({ id: schema.vehicles.id, slug: schema.vehicles.slug }).from(schema.vehicles);
    const catId = new Map(cats.map((c) => [c.slug, c.id]));
    const vehicleId = new Map(vehicles.map((v) => [v.slug, v.id]));
    const rows = toursData.map(({ category, fares, ...t }) => {
      const id = catId.get(category);
      if (!id) throw new Error(`Unknown category ${category}`);
      return {
        ...t,
        categoryId: id,
        startingPrice: null, // derived from the cheapest fare unless an admin overrides it
        fares: fares.map(({ vehicleSlug, ...f }) => ({ ...f, vehicleId: vehicleSlug ? (vehicleId.get(vehicleSlug) ?? null) : null })),
      };
    });
    for (let i = 0; i < rows.length; i += 50) await db.insert(schema.tours).values(rows.slice(i, i + 50));
    console.log(`✓ Tours (${rows.length})`);
  }

  if (await isEmpty(schema.faqs)) {
    await db.insert(schema.faqs).values(faqsData);
    console.log(`✓ FAQs (${faqsData.length})`);
  }

  if (await isEmpty(schema.gallery)) {
    await db.insert(schema.gallery).values(galleryData);
    console.log(`✓ Gallery (${galleryData.length})`);
  }

  if (await isEmpty(schema.dropFares)) {
    await db.insert(schema.dropFares).values(dropsData);
    console.log(`✓ One-way drop fares (${dropsData.length})`);
  }

  if (await isEmpty(schema.admins)) {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    if (!email || !password || password.length < 10) {
      console.warn("! No admin created: set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 chars) in .env.local, then re-run db:seed");
    } else {
      await db.insert(schema.admins).values({ email, passwordHash: await hashPassword(password) });
      console.log(`✓ Admin account ${email}`);
    }
  } else if (process.env.ADMIN_EMAIL) {
    const [existing] = await db.select().from(schema.admins).where(eq(schema.admins.email, process.env.ADMIN_EMAIL.toLowerCase()));
    if (!existing) console.log("• Admin already exists; ADMIN_EMAIL/ADMIN_PASSWORD ignored (change the password from Settings)");
  }
}

main()
  .then(() => client.close())
  .catch((err) => {
    console.error("✗ Seed failed:", err);
    process.exit(1);
  });
