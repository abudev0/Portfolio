import { ImageResponse } from "next/og"

export const alt = "Abdulazizbek Abdusodiqov — Full-stack dasturchi"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "linear-gradient(135deg, #07090d 0%, #111827 55%, #0f3d32 100%)",
          color: "#f8fafc",
          display: "flex",
          height: "100%",
          padding: "72px 82px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            background: "#19c98b",
            borderRadius: 999,
            height: 260,
            opacity: 0.16,
            position: "absolute",
            right: 80,
            top: 70,
            width: 260,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div style={{ color: "#19c98b", display: "flex", fontSize: 30, fontWeight: 700, marginBottom: 28 }}>
            ABDULAZIZBEK.UZ
          </div>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 800, letterSpacing: -2, lineHeight: 1.06 }}>
            Abdulazizbek Abdusodiqov
          </div>
          <div style={{ color: "#cbd5e1", display: "flex", fontSize: 34, marginTop: 26 }}>
            Full-stack dasturchi · Next.js · React · Node.js · NestJS
          </div>
        </div>
      </div>
    ),
    size,
  )
}
