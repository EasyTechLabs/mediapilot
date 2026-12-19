import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "MediaPilot — Owner-controlled AI media production";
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
          background: "#070f1d",
          color: "#e8edf4",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="8" fill="#12213a" />
            <path d="M6 22c4-1 6-4 8-8s5-7 12-8" fill="none" stroke="#7fd6cc" strokeWidth="2" strokeLinecap="round" />
            <path d="M13 12.5v8l6.5-4z" fill="#7fd6cc" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 600 }}>MediaPilot</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#ffffff" }}>
            AI does the groundwork.
          </div>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#7fd6cc" }}>
            You make every call.
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#a9b6c8" }}>Owner-controlled AI media production · EasyTechLabs</div>
      </div>
    ),
    size,
  );
}
