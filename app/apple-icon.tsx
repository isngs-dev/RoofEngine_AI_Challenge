import { ImageResponse } from "next/og";
import { MARK } from "@/components/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#101d35", alignItems: "center", justifyContent: "center" }}>
        <svg viewBox={MARK.viewBox} width="136" height="92">
          <path d={MARK.roof + MARK.window + MARK.gear} fill="#fff" />
          <path d={MARK.arc} fill="none" stroke="#e87535" strokeWidth="30" />
          <path d={MARK.arrow} fill="#e87535" />
        </svg>
      </div>
    ),
    size,
  );
}
