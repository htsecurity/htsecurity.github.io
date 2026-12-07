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
          background: "#0e1b3d",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 512 512">
            <rect width="512" height="512" rx="123" fill="#ffc21a" />
            <g fill="#0e1b3d" transform="translate(71 394.7) scale(0.3919 -0.3919)">
              <path d="M51 0V708H216V432Q227 450 248.5 468.0Q270 486 301.0 498.5Q332 511 369 511Q430 511 467.0 489.0Q504 467 521.0 424.0Q538 381 538 318V0H373V283Q373 318 365.5 340.5Q358 363 342.5 374.0Q327 385 302 385Q256 385 236.0 351.0Q216 317 216 252V0Z" />
              <path
                transform="translate(530 0)"
                d="M263 0Q199 0 161.0 11.0Q123 22 106.5 52.5Q90 83 90 143V371H8V496H90V620H255V496H363V371H255V188Q255 154 269.5 143.5Q284 133 321 133H363V0Z"
              />
            </g>
          </svg>
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>htsecurity</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>Pequeñas apps.</span>
          <span style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>Grandes superpoderes.</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#b4bed3",
            fontSize: 26,
          }}
        >
          <span>Apps gratis y de código abierto</span>
          <span>github.com/htsecurity</span>
        </div>
      </div>
    ),
    size,
  );
}
