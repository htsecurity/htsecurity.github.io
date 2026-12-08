import localFont from "next/font/local";

// Atkinson Hyperlegible Next and Mono (OFL), the same family AbueloOS uses.
// Self-hosted so the build needs no network and nothing loads from a font CDN.
export const atkinson = localFont({
  src: [
    { path: "./fonts/atkinson-hyperlegible-next-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/atkinson-hyperlegible-next-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/atkinson-hyperlegible-next-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-atkinson",
  display: "swap",
});

export const atkinsonMono = localFont({
  src: [
    { path: "./fonts/atkinson-hyperlegible-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/atkinson-hyperlegible-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-atkinson-mono",
  display: "swap",
});
