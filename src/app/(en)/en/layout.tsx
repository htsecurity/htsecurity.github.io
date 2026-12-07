import type { Metadata, Viewport } from "next";
import { DM_Mono } from "next/font/google";
import localFont from "next/font/local";
import "../../globals.css";

const atkinson = localFont({
  src: [
    { path: "../../fonts/atkinson-hyperlegible-next-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/atkinson-hyperlegible-next-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../fonts/atkinson-hyperlegible-next-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-atkinson",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://htsecurity.github.io"),
  title: {
    default: "htsecurity — Small apps. Big superpowers.",
    template: "%s · htsecurity",
  },
  description:
    "Open-source tools for Android, macOS, Linux, PS5 and developers. Discover freevibe, AbueloOS, header-replay, llm-web-guard, ipp-doctor, cups-support-bundle, sbtfix, MacVibe, HTransferPS5 and GTA VI Save Lab.",
  applicationName: "htsecurity",
  authors: [{ name: "htsecurity", url: "https://github.com/htsecurity" }],
  creator: "htsecurity",
  keywords: [
    "htsecurity",
    "open source",
    "freevibe",
    "AbueloOS",
    "movil-abuelos",
    "phone for seniors",
    "Android",
    "macOS",
    "PS5",
    "sbtfix",
    "MacVibe",
    "HTransferPS5",
    "GTA VI Save Lab",
    "ipp-doctor",
    "cups-support-bundle",
    "llm-web-guard",
    "header-replay",
    "Linux",
    "MCP",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://htsecurity.github.io/en/",
    siteName: "htsecurity",
    title: "htsecurity — Useful software. No nonsense.",
    description:
      "Small open tools for Android, macOS, PS5 and developers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "htsecurity — Small apps. Big superpowers.",
    description:
      "Open-source tools for Android, macOS, PS5 and developers.",
  },
  alternates: {
    canonical: "/en/",
    languages: {
      es: "/",
      en: "/en/",
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08122b",
  colorScheme: "dark",
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${atkinson.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}