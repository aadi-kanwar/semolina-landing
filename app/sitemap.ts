import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { solutions } from "@/lib/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.updated);
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/pricing`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...solutions.map((s) => ({ url: `${site.url}${s.path}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site.url}/mo`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ];
}
