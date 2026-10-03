/**
 * The admin panel is served from a secret URL segment (ADMIN_PATH) instead of
 * /admin. proxy.ts rewrites /<ADMIN_PATH>/* to the internal /admin/* routes and
 * returns 404 for direct /admin requests. Server-only: never expose to clients
 * other than through hrefs rendered inside the authenticated admin UI.
 */
const VALID = /^[a-z0-9][a-z0-9-]{10,62}[a-z0-9]$/;

export function getAdminSegment(): string | null {
  const raw = process.env.ADMIN_PATH?.trim().replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!raw || !VALID.test(raw) || raw === "admin") return null;
  return raw;
}

/** Public URL for an admin page, e.g. adminHref("/tours") → "/<secret>/tours". */
export function adminHref(path = ""): string {
  const seg = getAdminSegment();
  if (!seg) throw new Error("ADMIN_PATH is not configured (12–64 chars: a-z, 0-9, dash).");
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${seg}/${clean}` : `/${seg}`;
}
