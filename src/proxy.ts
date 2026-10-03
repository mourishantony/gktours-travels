import { NextResponse, type NextRequest } from "next/server";
import { getAdminSegment } from "@/lib/admin-path";
import { SESSION_COOKIE } from "@/lib/session-cookie";

/**
 * - Serves the admin panel only from the secret /<ADMIN_PATH> URL (rewritten to /admin internally).
 * - Hides the internal /admin route (404).
 * - Optimistic redirect to the login page when no session cookie is present.
 *   Real authorisation is enforced again in every admin page and server action.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.rewrite(new URL("/__not-found", req.url), { status: 404 });
  }

  const seg = getAdminSegment();
  if (seg && (pathname === `/${seg}` || pathname.startsWith(`/${seg}/`))) {
    const rest = pathname.slice(seg.length + 1);
    if (!req.cookies.has(SESSION_COOKIE) && rest !== "/login") {
      return NextResponse.redirect(new URL(`/${seg}/login`, req.url));
    }
    const url = req.nextUrl.clone();
    url.pathname = `/admin${rest}`;
    const res = NextResponse.rewrite(url);
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    res.headers.set("Cache-Control", "no-store");
    res.headers.set("Referrer-Policy", "same-origin");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|uploads/|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|manifest.webmanifest).*)"],
};
