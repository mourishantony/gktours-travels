import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/uploads";

/** Serves admin-uploaded images from UPLOAD_DIR (filenames are random UUIDs → safe to cache forever). */
export async function GET(_req: Request, { params }: RouteContext<"/uploads/[...path]">) {
  const { path: parts } = await params;
  const name = parts.join("/");
  if (!/^[a-f0-9-]{36}\.webp$/.test(name)) return new Response("Not found", { status: 404 });
  try {
    const file = await readFile(path.join(UPLOAD_DIR, name));
    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
