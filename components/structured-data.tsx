const siteUrl = "https://abdulazizdev.uz"

export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Abdulazizbek Abdusodiqov Portfolio",
        description: "Full-stack dasturchi Abdulazizbek Abdusodiqovning portfolio sayti.",
        inLanguage: ["uz", "en", "ru"],
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: `${siteUrl}/`,
        name: "Abdulazizbek Abdusodiqov — Full-stack dasturchi",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
        inLanguage: "uz",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Abdulazizbek Abdusodiqov",
        alternateName: ["Abdulaziz-dev", "abu-dev", "abudev"],
        url: `${siteUrl}/`,
        image: `${siteUrl}/hero-portrait-v2.png`,
        jobTitle: "Full-stack dasturchi",
        description:
          "Next.js, React, Node.js va NestJS yordamida zamonaviy veb-ilovalar yaratadigan o‘zbekistonlik full-stack dasturchi.",
        sameAs: [
          "https://github.com/abudev0",
          "https://t.me/dev_abu0",
          "https://www.instagram.com/abu_dev0",
        ],
        knowsAbout: [
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Node.js",
          "NestJS",
          "REST API",
          "MongoDB",
          "PostgreSQL",
          "MySQL",
          "Docker",
        ],
        knowsLanguage: ["uz", "ru", "en"],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
    />
  )
}
