import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = [
    "",
    "/about",
    "/ai-solutions",
    "/web-development",
    "/app-development",
    "/portfolio",
    "/ai-tools",
    "/services",
    "/contact",
  ];

  return [
    ...pages.map((path) => ({
      url: `${company.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...projects.map((project) => ({
      url: `${company.url}/portfolio/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
