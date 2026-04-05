import type { MetadataRoute } from "next";
import { journalEntries, reviewEntries } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/standard",
    "/principles",
    "/framework",
    "/reviews",
    "/certification",
    "/families",
    "/builders",
    "/journal",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `https://safememory.org${path}`,
    lastModified: new Date("2026-04-05"),
  }));

  const reviewRoutes = reviewEntries.map((entry) => ({
    url: `https://safememory.org/reviews/${entry.slug}`,
    lastModified: new Date(entry.reviewedOn),
  }));

  const journalRoutes = journalEntries.map((entry) => ({
    url: `https://safememory.org/journal/${entry.slug}`,
    lastModified: new Date(entry.publishedOn),
  }));

  return [...staticRoutes, ...reviewRoutes, ...journalRoutes];
}
