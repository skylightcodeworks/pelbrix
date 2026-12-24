import type { MetadataRoute } from "next";
import { pelbrixMegaMenus } from "@/content-data/pelbrix";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pelbrix.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now },
    { url: `${baseUrl}/audit`, lastModified: now },
    { url: `${baseUrl}/privacy`, lastModified: now },
    { url: `${baseUrl}/terms`, lastModified: now },
    { url: `${baseUrl}/company-details`, lastModified: now },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = pelbrixMegaMenus.services.items
    .filter((item) => item.href.startsWith("/"))
    .map((item) => ({
      url: `${baseUrl}${item.href}`,
      lastModified: now,
    }));

  const industryRoutes: MetadataRoute.Sitemap =
    pelbrixMegaMenus.industries.items
      .filter((item) => item.href.startsWith("/"))
      .map((item) => ({
        url: `${baseUrl}${item.href}`,
        lastModified: now,
      }));

  return [...staticRoutes, ...serviceRoutes, ...industryRoutes];
}