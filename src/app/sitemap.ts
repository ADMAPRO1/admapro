import type { Metadata } from "next";
import type { MetadataRoute } from "next";
import { site, projects } from "@/lib/site";

const lastModified = "2026-04-16";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/projects`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/creative`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/services`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
