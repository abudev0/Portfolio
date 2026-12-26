import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Abdulazizbek Abdusodiqov — Full-stack dasturchi",
    short_name: "abdulazizbek.uz",
    description:
      "Abdulazizbek Abdusodiqovning portfolio sayti, loyihalari va dasturlash ko‘nikmalari.",
    start_url: "/",
    display: "standalone",
    background_color: "#07090d",
    theme_color: "#07090d",
    lang: "uz",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "256x256",
        type: "image/x-icon",
      },
    ],
  }
}
