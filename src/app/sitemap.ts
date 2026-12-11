import type { MetadataRoute } from "next";
import { getProjects, getPublishedBlogs } from "@/lib/data";
import { getSiteUrl } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const staticRoutes = [
    "",
    "/about",
    "/projects",
    "/projects/ongoing",
    "/projects/upcoming",
    "/projects/completed",
    "/projects/residential",
    "/projects/commercial",
    "/investment",
    "/market-growth",
    "/portfolio",
    "/sustainability",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
  ];

  const [projectsRes, blogs] = await Promise.all([
    getProjects({ pageSize: 100 }),
    getPublishedBlogs(100),
  ]);

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })),
    ...projectsRes.items.map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...blogs.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: b.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
