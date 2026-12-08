import type { Metadata, Viewport } from "next";
import { atkinson, atkinsonMono } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://htsecurity.github.io"),
  title: {
    default: "htsecurity — Pequeñas apps. Grandes superpoderes.",
    template: "%s · htsecurity",
  },
  description:
    "Herramientas de código abierto para Android, macOS, Linux, PS5 y desarrolladores. Descubre AbueloOS, freevibe, ghostbill, Downloady, llm-web-guard, header-replay, sbtfix, MacVibe, HTransferPS5, GTA VI Save Lab, ipp-doctor y cups-support-bundle.",
  applicationName: "htsecurity",
  authors: [{ name: "htsecurity", url: "https://github.com/htsecurity" }],
  creator: "htsecurity",
  keywords: [
    "htsecurity",
    "código abierto",
    "AbueloOS",
    "freevibe",
    "ghostbill",
    "Downloady",
    "movil-abuelos",
    "móvil para mayores",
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
    locale: "es_ES",
    url: "https://htsecurity.github.io",
    siteName: "htsecurity",
    title: "htsecurity — Software útil. Sin humo.",
    description:
      "Pequeñas herramientas abiertas para Android, macOS, PS5 y desarrolladores.",
  },
  twitter: {
    card: "summary_large_image",
    title: "htsecurity — Pequeñas apps. Grandes superpoderes.",
    description:
      "Herramientas de código abierto para Android, macOS, PS5 y desarrolladores.",
  },
  alternates: {
    canonical: "/",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${atkinson.variable} ${atkinsonMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}