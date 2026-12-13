import type { MetadataRoute } from "next";
import { profileData } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profileData.siteUrl,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
