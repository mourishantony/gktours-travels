import "server-only";
import { revalidatePath } from "next/cache";
import { z } from "zod";

/** State returned by admin server actions to <AdminForm>. */
export type ActionState = { error?: string; fieldErrors?: Record<string, string>; success?: string } | undefined;

export function fail(error: string, fieldErrors?: Record<string, string>): ActionState {
  return { error, fieldErrors };
}

export function zodFail(err: z.ZodError): ActionState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = issue.path.join(".");
    if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { error: "Please fix the highlighted fields.", fieldErrors };
}

/** Refresh every statically rendered public page after a content change. */
export function revalidateSite() {
  revalidatePath("/", "layout");
}

export function parseId(value: unknown): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) throw new Error("Invalid id");
  return id;
}

/* ------------------------------ zod helpers ------------------------------ */

export const text = (max = 200) => z.string().trim().max(max, `Keep this under ${max} characters.`);
export const required = (label: string, max = 200) => text(max).min(1, `${label} is required.`);

/** "" → null, otherwise a non-negative integer. */
export const optionalInt = (label: string, max = 10_000_000) =>
  z.preprocess(
    (v) => (v === "" || v == null ? null : Number(v)),
    z.number({ error: `${label} must be a number.` }).int(`${label} must be a whole number.`).min(0, `${label} can't be negative.`).max(max).nullable(),
  );

export const requiredInt = (label: string, min = 0, max = 10_000_000) =>
  z.preprocess(
    (v) => (v === "" || v == null ? undefined : Number(v)),
    z.number({ error: `${label} is required.` }).int(`${label} must be a whole number.`).min(min, `${label} must be at least ${min}.`).max(max, `${label} is too large.`),
  );

export const slug = z
  .string()
  .trim()
  .toLowerCase()
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes only.");

export const checkbox = (form: FormData, name: string) => form.get(name) === "on";

/** Lines of a textarea → trimmed, non-empty, de-duplicated list. */
export function lines(value: FormDataEntryValue | null, maxItems = 30): string[] {
  return [...new Set(String(value ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean))].slice(0, maxItems).map((l) => l.slice(0, 160));
}

export function formObject(form: FormData) {
  const out: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") out[k] = v;
  return out;
}

/** True for SQLite UNIQUE constraint violations. */
export function isUniqueViolation(err: unknown) {
  return /UNIQUE constraint failed/i.test(String((err as Error)?.message ?? err)) || /UNIQUE constraint failed/i.test(String((err as { cause?: Error })?.cause?.message ?? ""));
}

export function isForeignKeyViolation(err: unknown) {
  const msg = `${(err as Error)?.message ?? ""} ${(err as { cause?: Error })?.cause?.message ?? ""}`;
  return /FOREIGN KEY constraint failed/i.test(msg);
}
