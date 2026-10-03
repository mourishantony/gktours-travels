import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

// The admin URL is deliberately NOT listed here (that would reveal it);
// admin responses carry X-Robots-Tag: noindex instead.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
