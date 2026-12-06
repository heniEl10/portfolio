import { ImageResponse } from "next/og";

// Link preview shown when the site is shared (LinkedIn, WhatsApp, Slack…).
export const alt = "Hani El Khalfi · Backend Engineer, Payments & Fintech APIs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fafaf7",
          color: "#16181d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#6b6f7a", letterSpacing: 3 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#0e6b4f" }} />
          BACKEND ENGINEER · PAYMENTS & FINTECH APIS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>Hani El Khalfi</div>
          <div style={{ marginTop: 24, fontSize: 38, color: "#3a3e47", lineHeight: 1.3, maxWidth: 900 }}>
            I build the APIs that move money, and the systems around them.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#6b6f7a", borderTop: "2px solid #e4e2dc", paddingTop: 28 }}>
          <span>Node.js · Fastify · PostgreSQL · HMAC · Ledgers</span>
          <span style={{ color: "#0e6b4f" }}>Casablanca, Morocco</span>
        </div>
      </div>
    ),
    size,
  );
}
