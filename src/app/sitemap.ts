import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return [
    {
      url: `${baseUrl}/homepage`,
      lastModified: new Date("2026-03-29"),
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}