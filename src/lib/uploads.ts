import "server-only";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import sharp from "sharp";

export const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR ?? "./storage/uploads");
const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

/**
 * Validates and stores an uploaded image as an optimised WebP (max 1920px wide).
 * Re-encoding strips metadata and neutralises malformed/polyglot files.
 * Returns the public URL (/uploads/<file>.webp).
 */
export async function saveImage(file: File): Promise<string> {
  if (!ALLOWED.has(file.type)) throw new Error("Upload a JPG, PNG, WebP or AVIF image.");
  if (file.size > MAX_BYTES) throw new Error("Images must be 8 MB or smaller.");
  const input = Buffer.from(await file.arrayBuffer());
  const output = await sharp(input, { limitInputPixels: 50_000_000 })
    .rotate()
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();
  await mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${randomUUID()}.webp`;
  await writeFile(path.join(UPLOAD_DIR, name), output);
  return `/uploads/${name}`;
}

/** Delete a previously uploaded file (only /uploads/<uuid>.webp; bundled /images are never touched). */
export async function removeUpload(url: string | null | undefined) {
  const match = url?.match(/^\/uploads\/([a-f0-9-]{36}\.webp)$/);
  if (!match) return;
  await unlink(path.join(UPLOAD_DIR, match[1])).catch(() => undefined);
}

/**
 * Resolve the image for a form submission: a new upload wins, then a pasted
 * URL/path, then the existing value. Empty string clears the image.
 */
export async function resolveImageField(form: FormData, field = "image"): Promise<string | null> {
  const file = form.get(`${field}File`);
  if (file instanceof File && file.size > 0) return saveImage(file);
  const value = String(form.get(field) ?? "").trim();
  if (!value) return null;
  if (!/^(\/(images|uploads)\/[\w./-]+|https:\/\/[^\s"'<>]+)$/.test(value)) {
    throw new Error("Image must be an uploaded file, a /images/… path or an https:// URL.");
  }
  return value;
}
