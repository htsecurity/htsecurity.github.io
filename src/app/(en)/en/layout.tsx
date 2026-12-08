import type { Metadata, Viewport } from "next";
import { atkinson, atkinsonMono } from "../../fonts";
import "../../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://htsecurity.github.io"),
  title: {
    default: "htsecurity — Small apps. Big superpowers.",
    template: "%s · htsecurity",
  },
  description:
    "Open-source tools for Android, macOS, Linux, PS5 and developers. Discover AbueloOS, freevibe, ghostbill, Downloady, llm-web-guard, header-replay, sbtfix, MacVibe, HTransferPS5, GTA VI Save Lab, ipp-doctor and cups-support-bundle.",
  applicationName: "htsecurity",
  authors: [{ name: "htsecurity", url: "https://github.com/htsecurity" }],
  creator: "htsecurity",
  keywords: [
    "htsecurity",
    "open source",
    "AbueloOS",
    "freevibe",
    "ghostbill",
    "Downloady",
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
    <html lang="en" className={`${atkinson.variable} ${atkinsonMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}