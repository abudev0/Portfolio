import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://abdulazizbek.uz/sitemap.xml",
    host: "https://abdulazizbek.uz",
  }
}
