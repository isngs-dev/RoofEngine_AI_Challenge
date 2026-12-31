import { ImageResponse } from "next/og";
import { MARK } from "@/components/logo";

export const alt = "iSN's Roof Engine: take the 30-Second Challenge and get a call from an AI Sales Assistant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const bars = Array.from({ length: 60 }, (_, i) => {
    const slope = 1 - Math.abs((i + 0.5) / 60 - 0.5) * 2;
    return Math.round((0.1 + 0.9 * slope) * (0.86 + 0.14 * Math.sin(i * 2.4) * Math.cos(i * 0.9)) * 230);
  });
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#101d35", color: "#fff", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 72px 0" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 32 }}>
            <svg viewBox={MARK.viewBox} width="96" height="65">
              <path d={MARK.roof + MARK.window + MARK.gear} fill="#fff" />
              <path d={MARK.arc} fill="none" stroke="#e87535" strokeWidth="30" />
              <path d={MARK.arrow} fill="#e87535" />
            </svg>
            <span style={{ marginLeft: 22 }}>iSN&apos;s Roof Engine</span>
          </div>
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1.1, marginTop: 34, letterSpacing: "-0.03em", maxWidth: 1000 }}>Give us 30 seconds. Experience your AI Sales Assistant.</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", height: 230, width: "100%" }}>
          {bars.map((h, i) => (
            <div key={i} style={{ width: 9, height: h, marginLeft: 5.5, marginRight: 5.5, background: "#e87535" }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
