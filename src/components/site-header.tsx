import { Brand, GitHubIcon } from "@/components/brand";
import { getDictionary, type Locale } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).header;
  const links = [
    { href: "#top", label: t.nav.apps },
    { href: "#abueloos", label: t.nav.abueloos },
    { href: "#freevibe", label: t.nav.freevibe },
    { href: "#tools", label: t.nav.tools },
  ];

  return (
    <header className="site-header">
      <div className="section-shell header-layout">
        <Brand locale={locale} />
        <nav aria-label={t.mainNav} className="header-nav">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a className="header-link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <a
            className="key key--chip"
            href={t.switchHref}
            hrefLang={t.switchLang}
            lang={t.switchLang}
            aria-label={t.switchAria}
          >
            <span className="key-cap">{t.switchShort}</span>
          </a>
          <a className="key key--chip" href="https://github.com/htsecurity" aria-label={t.viewProfile}>
            <span className="key-cap">
              <GitHubIcon className="size-4" />
              <span className="hidden sm:inline">GitHub</span>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
