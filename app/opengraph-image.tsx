import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "HR AUDIT — Cabinet d'audit, d'expertise comptable et de conseil fiscal à Casablanca";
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
          background: "#081C2D",
          color: "#F5F7FA",
          padding: "68px 76px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", width: 12, height: 54, background: "#1F7A63" }} />
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 4 }}>
            HR AUDIT
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 62, fontWeight: 700, lineHeight: 1.06 }}>
            Audit, expertise comptable &amp; fiscalité à Casablanca
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#9AA3A8" }}>
            Cabinet indépendant depuis 2017 · Aïn Chock, Casablanca
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: 22,
            fontSize: 20,
            color: "#9AA3A8",
          }}
        >
          www.hrauditconseil.com
        </div>
      </div>
    ),
    size,
  );
}
