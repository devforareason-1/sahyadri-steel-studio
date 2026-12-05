import type { MetadataRoute } from "next";
import { locations, site } from "@/data/site";
import { services } from "@/data/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1.0 },
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...locations.map((loc) => ({
      url: `${site.url}/studios/${loc.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/finishes`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/process`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}