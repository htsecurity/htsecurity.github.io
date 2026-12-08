import type { Metadata } from "next";
import Link from "next/link";
import { BrandGlyph } from "@/components/brand";
import { atkinson, atkinsonMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · htsecurity",
  description: "Esta página no existe. This page does not exist.",
};

// GitHub Pages serves this for every unknown address, so it cannot tell the
// language: it speaks both and links to both sites.
export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${atkinson.variable} ${atkinsonMono.variable}`}>
      <body>
        <main className="not-found">
          <span aria-hidden="true" className="key key--blank not-found-key">
            <span className="key-cap">404</span>
          </span>
          <h1 className="section-title">Esta tecla no hace nada.</h1>
          <p lang="en" className="section-intro text-muted">
            This key does nothing. The page you were looking for isn&apos;t here.
          </p>
          <ul className="footer-links">
            <li>
              <Link className="btn btn-signal" href="/">
                <BrandGlyph className="h-3.5 w-auto" />
                Ir al inicio
              </Link>
            </li>
            <li>
              <Link className="btn btn-quiet" href="/en/" lang="en" hrefLang="en">
                Go to the English site
              </Link>
            </li>
          </ul>
        </main>
      </body>
    </html>
  );
}
