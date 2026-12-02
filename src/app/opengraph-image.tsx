import { ImageResponse } from "next/og";
import { LOGO_RATIO, logoSvg } from "@/components/ui/logo-paths";

const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(logoSvg({ navy: "#ffffff" })).toString("base64")}`;

export const alt = "GK Tours & Travels — Cab & Travel Services in Coimbatore & Mettupalayam";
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
          padding: 72,
          background: "linear-gradient(120deg, #070e22 0%, #172548 60%, #2c4278 100%)",
          color: "white",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
          <img src={LOGO_SRC} width={Math.round(84 * LOGO_RATIO)} height={84} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 700 }}>GK Tours &amp; Travels</span>
            <span style={{ fontSize: 22, color: "#c3cee8", letterSpacing: 6 }}>COIMBATORE · METTUPALAYAM</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 700 }}>Professional travel &amp; cab services</span>
          <span style={{ fontSize: 72, lineHeight: 1.05, color: "#ffc05c", fontStyle: "italic" }}>in Coimbatore</span>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#e1e7f4" }}>
          {["Local cabs", "Outstation", "Airport transfers", "South India tours"].map((t) => (
            <span key={t} style={{ padding: "10px 22px", borderRadius: 999, border: "2px solid rgba(255,255,255,0.25)" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
