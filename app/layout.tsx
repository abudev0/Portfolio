import type { Metadata, Viewport } from "next"
import type React from "react"

import "@/app/globals.css"
import { LanguageProvider } from "@/components/language-provider"
import { Snowfall } from "@/components/snowfall"
import { ThemeProvider } from "@/components/theme-provider"

const siteUrl = "https://abdulazizdev.uz"
const title = "Abdulazizbek Abdusodiqov — Full-stack dasturchi"
const description =
  "Abdulazizbek Abdusodiqovning portfolio sayti. Next.js, React, Node.js va NestJS yordamida yaratilgan veb-ilovalar, amaliy loyihalar va dasturlash ko‘nikmalari."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Abdulazizbek Abdusodiqov Portfolio",
  authors: [{ name: "Abdulazizbek Abdusodiqov", url: siteUrl }],
  creator: "Abdulazizbek Abdusodiqov",
  publisher: "Abdulazizbek Abdusodiqov",
  category: "technology",
  keywords: [
    "Abdulazizbek Abdusodiqov",
    "Abdulaziz-dev",
    "abudev",
    "O‘zbekiston full-stack dasturchi",
    "Uzbek full-stack developer",
    "Next.js dasturchi",
    "React dasturchi",
    "Node.js dasturchi",
    "NestJS dasturchi",
    "veb dasturchi portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "uz_UZ",
    url: "/",
    title,
    description,
    siteName: "Abdulazizbek Abdusodiqov Portfolio",
    firstName: "Abdulazizbek",
    lastName: "Abdusodiqov",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090d",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false} disableTransitionOnChange>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <Snowfall />
      </body>
    </html>
  )
}
