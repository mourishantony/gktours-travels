import type { MetadataRoute } from "next";
import { getAllTourParams, getCategories } from "@/lib/data";
import { SITE_URL } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, routes] = await Promise.all([getCategories(), getAllTourParams()]);
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/fleet`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/tours`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/book`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    ...categories.map((c) => ({ url: `${SITE_URL}/tours/${c.slug}`, lastModified: c.updatedAt, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...routes.map((r) => ({ url: `${SITE_URL}/tours/${r.category}/${r.route}`, lastModified: r.updatedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
