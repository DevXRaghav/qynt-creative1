import { ImageResponse } from "next/og";

export const alt = "QYNT Creatives — Creative Agency, Film Studio & Digital Growth in Delhi NCR";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "#E61E32" }}>QYNT</span>
            <span>CREATIVES</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#A1A1AA",
              letterSpacing: "0.08em",
            }}
          >
            NOIDA · DELHI · GURUGRAM · GREATER NOIDA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            Creative production, social growth & web engineering for Delhi NCR.
          </div>
          <div style={{ fontSize: 24, color: "#A1A1AA", lineHeight: 1.4 }}>
            700+ monthly videos · Ad Films · Influencer Campaigns · Next.js & Local SEO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#D4D4D8",
          }}
        >
          <span>qyntcreatives.com</span>
          <span style={{ color: "#E61E32", fontWeight: 600 }}>5.0★ Google Verified · Sector 77, Noida</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
