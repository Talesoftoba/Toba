import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const host = new URL(site.url).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1b2f27",
          padding: "72px",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 38, fontWeight: 800 }}>
          <span>Toba</span>
          <span style={{ color: "#e11d62" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#b4c8bc", letterSpacing: 4, textTransform: "uppercase" }}>
            {site.role}
          </div>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 800, lineHeight: 1.02, marginTop: 18 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#d9f477", marginTop: 24 }}>
            Next.js · TypeScript · Node.js · {site.location}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#b4c8bc" }}>{host}</div>
      </div>
    ),
    { ...size }
  );
}
