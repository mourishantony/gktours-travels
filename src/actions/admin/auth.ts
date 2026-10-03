"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { admins } from "@/db/schema";
import { adminHref } from "@/lib/admin-path";
import { createSession, destroySession, requireAdmin } from "@/lib/auth";
import { fail, type ActionState } from "@/lib/admin-actions";
import { hashPassword, verifyPassword } from "@/lib/password";
import { rateLimit, resetRateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";

// Constant-time-ish dummy hash so unknown emails cost the same as wrong passwords.
const DUMMY_HASH = "scrypt$AAAAAAAAAAAAAAAAAAAAAA==$" + "A".repeat(86) + "==";

export async function login(_prev: ActionState, form: FormData): Promise<ActionState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const password = String(form.get("password") ?? "").slice(0, 200);
  if (!email || !password) return fail("Enter your email and password.");

  const key = `login:${await clientIp()}`;
  const limit = rateLimit(key, 5, 15 * 60 * 1000);
  if (!limit.ok) return fail(`Too many attempts. Try again in ${Math.ceil(limit.retryAfterMs / 60000)} minutes.`);

  const [admin] = await db.select().from(admins).where(eq(admins.email, email)).limit(1);
  const valid = await verifyPassword(password, admin?.passwordHash ?? DUMMY_HASH);
  if (!admin || !valid) return fail("Incorrect email or password.");

  resetRateLimit(key);
  await createSession(admin.id);
  redirect(adminHref());
}

export async function logout() {
  await destroySession();
  redirect(adminHref("/login"));
}

export async function changePassword(_prev: ActionState, form: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const current = String(form.get("currentPassword") ?? "");
  const next = String(form.get("newPassword") ?? "");
  const confirm = String(form.get("confirmPassword") ?? "");

  if (next.length < 10) return fail("Use at least 10 characters.", { newPassword: "Use at least 10 characters." });
  if (next !== confirm) return fail("Passwords don't match.", { confirmPassword: "Passwords don't match." });

  const [admin] = await db.select().from(admins).where(eq(admins.id, me.id)).limit(1);
  if (!admin || !(await verifyPassword(current, admin.passwordHash))) {
    return fail("Current password is incorrect.", { currentPassword: "Current password is incorrect." });
  }
  await db.update(admins).set({ passwordHash: await hashPassword(next), updatedAt: new Date() }).where(eq(admins.id, me.id));
  return { success: "Password updated." };
}
