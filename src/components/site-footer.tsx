import { ArrowUp } from "lucide-react";
import { BrandGlyph, GitHubIcon, XIcon, YouTubeIcon } from "@/components/brand";
import { getDictionary, type Locale } from "@/lib/i18n";

const GITHUB_URL = "https://github.com/htsecurity";
const YOUTUBE_URL = "https://www.youtube.com/@htsecuritygithub";
const X_URL = "https://x.com/htsecuritydev";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="section-shell footer-layout">
        <a href={GITHUB_URL} className="big-key" aria-label={t.footer.keyLabel}>
          <span className="big-key-cap">
            <BrandGlyph className="big-key-glyph" />
          </span>
        </a>
        <div className="footer-copy">
          <h2 className="section-title">{t.footer.title}</h2>
          <p className="section-intro text-muted">{t.footer.text}</p>
          <ul className="footer-links">
            <li>
              <a className="btn btn-signal" href={GITHUB_URL}>
                <GitHubIcon className="size-4" />
                {t.footer.github}
              </a>
            </li>
            <li>
              <a className="btn btn-quiet" href={YOUTUBE_URL}>
                <YouTubeIcon className="size-4" />
                {t.footer.youtube}
              </a>
            </li>
            <li>
              <a className="btn btn-quiet" href={X_URL}>
                <XIcon className="size-4" />
                {t.footer.x}
              </a>
            </li>
            <li>
              <a
                className="btn btn-quiet"
                href={t.header.switchHref}
                hrefLang={t.header.switchLang}
                lang={t.header.switchLang}
              >
                {t.footer.switchLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="section-shell footer-base">
        <p>{t.footer.copyright(year)}</p>
        <a className="footer-top link-line" href="#top">
          <ArrowUp aria-hidden="true" className="size-4" />
          {t.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
