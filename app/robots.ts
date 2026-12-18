import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://www.abudev.uz/sitemap.xml",
    host: "https://www.abudev.uz",
  }
}
