import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// The date the content last changed meaningfully; bump it when pages are updated.
const UPDATED = new Date("2026-11-28");
const PAGES: [string, number][] = [
  ["", 1],
  ["/pricing", 0.8],
  ["/about", 0.7],
  ["/book-a-demo", 0.9],
  ["/privacy-policy", 0.3],
  ["/terms-and-conditions", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, lastModified: UPDATED, changeFrequency: "monthly", priority }));
}
