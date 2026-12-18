import type { MetadataRoute } from "next";
import { getPrimarySpecs } from "@/lib/specs";

export const dynamic = "force-static";

const SITE_URL = "https://threaddrillguide.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const specs = getPrimarySpecs();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/affiliate-disclosure`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const threadRoutes: MetadataRoute.Sitemap = specs.map((item) => ({
    url: `${SITE_URL}/threads/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...threadRoutes];
}
