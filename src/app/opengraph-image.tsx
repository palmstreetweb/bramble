import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = `${business.name} — flower studio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 72,
          color: ink,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* decorative blobs */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: -120,
            width: 480,
            height: 480,
            borderRadius: "55% 45% 60% 40%",
            background: "rgba(199, 106, 130, 0.22)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            right: -80,
            width: 360,
            height: 360,
            borderRadius: "60% 40% 50% 50%",
            background: "rgba(148, 176, 151, 0.32)",
          }}
        />

        {/* mark + brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            zIndex: 1,
          }}
        >
          <svg width="38" height="38" viewBox="0 0 38 38">
            <circle cx="10" cy="14" r="5" fill={accent} />
            <circle cx="28" cy="14" r="5" fill={accent} />
            <circle cx="19" cy="6" r="5" fill={accent} />
          </svg>
          <span style={{ display: "flex", fontFamily: "serif", fontSize: 44, color: ink }}>
            {business.name.toLowerCase()}
          </span>
        </div>

        {/* big serif headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "serif",
              fontSize: 96,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              color: ink,
            }}
          >
            Bouquets that arrive
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "serif",
              fontSize: 96,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              color: accent,
              fontStyle: "italic",
            }}
          >
            like a small Saturday.
          </div>
        </div>

        {/* footer row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginTop: 48,
            fontSize: 22,
            color: inkMuted,
            zIndex: 1,
          }}
        >
          <span>A flower studio in Greenpoint · Saturday market at McCarren</span>
          <span style={{ color: accent }}>{new URL(business.url).hostname}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
