import type { MetadataRoute } from "next";
import { getAllSpecs } from "@/lib/specs";

export const dynamic = "force-static";

const SITE_URL = "https://thread-drill-spec.pages.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const specs = getAllSpecs();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/affiliate-disclosure`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const threadRoutes: MetadataRoute.Sitemap = specs.map((item) => ({
    url: `${SITE_URL}/threads/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...threadRoutes];
}
