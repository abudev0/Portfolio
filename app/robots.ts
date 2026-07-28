import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://abdulazizdev.uz/sitemap.xml",
    host: "https://abdulazizdev.uz",
  }
}
