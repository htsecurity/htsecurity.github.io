import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "htsecurity — Pequeñas apps. Grandes superpoderes.";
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
          padding: "68px 74px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(174,140,255,.28), transparent 42%), #080908",
          color: "#f3f4ee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 15,
              background: "#c8ff3d",
              color: "#10120d",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            HT
          </div>
          <span style={{ fontSize: 30, letterSpacing: -1 }}>htsecurity.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 82,
              lineHeight: 1.02,
              letterSpacing: -5,
            }}
          >
            Pequeñas apps.
          </span>
          <span
            style={{
              fontSize: 82,
              lineHeight: 1.02,
              letterSpacing: -5,
              color: "#c8ff3d",
            }}
          >
            Grandes superpoderes.
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "rgba(243,244,238,.55)",
            fontSize: 21,
            letterSpacing: 2,
          }}
        >
          <span>OPEN SOURCE · LOCAL FIRST</span>
          <span>github.com/htsecurity</span>
        </div>
      </div>
    ),
    size,
  );
}