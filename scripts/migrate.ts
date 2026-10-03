/**
 * Applies SQL migrations in ./drizzle to the configured database.
 * Usage: npm run db:migrate
 */
import { mkdirSync } from "node:fs";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";

const url = process.env.DATABASE_URL ?? "file:./data/gk.db";
if (url.startsWith("file:")) mkdirSync("./data", { recursive: true });

const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });

migrate(drizzle(client), { migrationsFolder: "./drizzle" })
  .then(() => {
    console.log("✓ Migrations applied");
    client.close();
  })
  .catch((err) => {
    console.error("✗ Migration failed:", err);
    process.exit(1);
  });
