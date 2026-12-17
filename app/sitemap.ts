import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed date string keeps the sitemap fully static/prerenderable.
  // URLs use the non-slash canonical form (the slash forms 308-redirect).
  const lastModified = "2026-12-12";
  return [
    { url: `${SITE_URL}`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/gaster-translator`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/wingdings-alphabet-chart`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/wingdings-2-translator`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/wingdings-3-translator`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/webdings-translator`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/wingdings-generator`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/wingdings-image-translator`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/how-to-write-in-wingdings`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/how-to-speak-wingdings`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/webdings-vs-wingdings`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/english-to-wingdings`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/wingdings-to-english`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/tools`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/tools/wingdings-chart`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog/what-is-wingdings`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog/how-to-type-wingdings-on-keyboard`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog/is-wingdings-a-real-language`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/disclaimer`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
