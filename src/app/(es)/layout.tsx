import type { Metadata, Viewport } from "next";
import { DM_Mono, Space_Grotesk } from "next/font/google";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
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
    default: "htsecurity — Pequeñas apps. Grandes superpoderes.",
    template: "%s · htsecurity",
  },
  description:
    "Herramientas de código abierto para Android, macOS, Linux, PS5 y desarrolladores. Descubre freevibe, AbueloOS, header-replay, llm-web-guard, ipp-doctor, cups-support-bundle, sbtfix, MacVibe, HTransferPS5 y GTA VI Save Lab.",
  applicationName: "htsecurity",
  authors: [{ name: "htsecurity", url: "https://github.com/htsecurity" }],
  creator: "htsecurity",
  keywords: [
    "htsecurity",
    "código abierto",
    "freevibe",
    "AbueloOS",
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
  themeColor: "#080908",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}