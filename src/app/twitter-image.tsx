import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — flower studio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted, onAccent } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "40%",
            background: accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: onAccent,
          }}
        >
          <svg width="200" height="200" viewBox="0 0 40 40">
            <circle cx="10" cy="16" r="6" fill={onAccent} />
            <circle cx="30" cy="16" r="6" fill={onAccent} />
            <circle cx="20" cy="8" r="6" fill={onAccent} />
            <path d="M 20 22 C 20 30 14 34 8 34" stroke={onAccent} strokeWidth="1.4" fill="none" />
            <path d="M 20 22 C 20 30 26 34 32 34" stroke={onAccent} strokeWidth="1.4" fill="none" />
          </svg>
        </div>
        <div
          style={{
            width: "60%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: 56,
            color: ink,
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "serif",
              fontSize: 56,
              color: accent,
              marginBottom: 24,
            }}
          >
            {business.name.toLowerCase()}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "serif",
              fontSize: 62,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: 32,
              color: ink,
            }}
          >
            <span>Bouquets that arrive</span>
            <span style={{ fontStyle: "italic", color: accent }}>like a small Saturday.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: inkMuted,
            }}
          >
            {new URL(business.url).hostname}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
