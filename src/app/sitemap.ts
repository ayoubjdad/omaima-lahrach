import type { MetadataRoute } from "next";
import { services } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/dentaire", "/esthetique", "/soins", "/cabinet", "/rendez-vous", "/contact", "/confidentialite"];
  return [...pages, ...services.map((s) => `/soins/${s.slug}`)].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
