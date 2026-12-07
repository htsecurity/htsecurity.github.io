import { ArrowUp, ArrowUpRight, Heart } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { Brand, GitHubIcon } from "./brand";
import { MagneticLink } from "./magnetic-link";
import { Reveal } from "./reveal";

type SiteFooterProps = {
  locale?: Locale;
};

export function SiteFooter({ locale = "es" }: SiteFooterProps) {
  const t = getDictionary(locale).footer;

  return (
    <footer id="contacto" className="relative overflow-hidden pt-24 sm:pt-32">
      <div
        aria-hidden="true"
        className="absolute bottom-[-320px] left-1/2 -z-10 size-[700px] -translate-x-1/2 rounded-full bg-signal/12 blur-[150px]"
      />
      <div className="section-shell">
        <Reveal>
          <div className="border-b border-white/9 pb-20 text-center sm:pb-28">
            <div className="flex items-center justify-center gap-3">
              <span className="eyebrow text-signal">03</span>
              <span className="h-px w-10 bg-white/18" />
              <span className="eyebrow text-white/38">{t.eyebrow}</span>
            </div>
            <h2 className="display-title mx-auto mt-9 text-[clamp(3.5rem,8vw,8.4rem)] font-medium">
              {t.titleLine1}
              <br />
              <span className="text-gradient">{t.titleLine2}</span>
            </h2>
            <p className="mx-auto mt-7 max-w-[560px] text-lg leading-8 text-white/45">
              {t.intro}
            </p>
            <div className="mt-9 flex justify-center">
              <MagneticLink
                href="https://github.com/htsecurity"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-15 items-center gap-3 rounded-full bg-signal px-8 py-4 font-semibold text-[#0e1b3d]"
              >
                <GitHubIcon className="size-5" />
                {t.cta}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </MagneticLink>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-7 py-8 md:flex-row md:items-center md:justify-between">
          <Brand locale={locale} />
          <p className="flex items-center gap-2 text-sm text-white/32">
            {t.madeWith}
            <Heart className="size-3.5 fill-signal/80 text-signal" />
            {t.andOpenSource}
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/htsecurity"
              target="_blank"
              rel="noreferrer"
              className="link-line inline-flex min-h-11 items-center text-sm text-white/45 hover:text-white"
            >
              GitHub
            </a>
            <a
              href="#inicio"
              className="group inline-flex min-h-11 items-center gap-2 text-sm text-white/45 hover:text-white"
            >
              {t.backToTop}
              <span className="grid size-8 place-items-center rounded-full border border-white/12 transition-colors group-hover:border-signal/50 group-hover:text-signal">
                <ArrowUp className="size-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}