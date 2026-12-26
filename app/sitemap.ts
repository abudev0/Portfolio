import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://abdulazizbek.uz/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ]
}
