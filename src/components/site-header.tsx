"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { Brand, GitHubIcon } from "./brand";

type SiteHeaderProps = {
  locale?: Locale;
};

export function SiteHeader({ locale = "es" }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const t = getDictionary(locale);
  const links = [
    { label: t.header.projects, href: "#proyectos" },
    { label: t.header.philosophy, href: "#filosofia" },
    { label: t.header.contact, href: "#contacto" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-white/8 bg-[#08122b]/82 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="section-shell flex h-[76px] items-center justify-between">
        <Brand locale={locale} />

        <nav aria-label={t.header.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="link-line py-2 text-sm text-white/65 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={t.header.switchHref}
            hrefLang={locale === "es" ? "en" : "es"}
            aria-label={t.header.switchAria}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/14 px-4 text-sm text-white/75 transition-colors hover:border-signal/60 hover:text-white"
          >
            <Languages className="size-4 text-signal" />
            {t.header.switchShort}
          </a>
          <a
            href="https://github.com/htsecurity"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/14 py-2 pr-3 pl-4 text-sm transition-colors hover:border-signal/60 hover:bg-signal/6"
          >
            <GitHubIcon className="size-4" />
            <span>GitHub</span>
            <ArrowUpRight className="size-3.5 text-signal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? t.header.closeMenu : t.header.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 place-items-center rounded-full border border-white/12 bg-white/5 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[76px] bottom-0 border-t border-white/8 bg-[#08122b] px-6 py-8 md:hidden"
          >
            <nav aria-label={t.header.mobileNav}>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * index }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between border-b border-white/8 py-5 text-3xl font-medium tracking-[-0.045em]"
                    >
                      {link.label}
                      <ArrowUpRight className="size-5 text-signal" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <a
              href={t.header.switchHref}
              hrefLang={locale === "es" ? "en" : "es"}
              aria-label={t.header.switchAria}
              className="mt-8 flex items-center justify-center gap-3 rounded-2xl border border-white/14 px-5 py-4 font-medium"
            >
              <Languages className="size-5 text-signal" />
              {t.header.switchTo}
            </a>
            <a
              href="https://github.com/htsecurity"
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-3 rounded-2xl bg-signal px-5 py-4 font-semibold text-[#0e1b3d]"
            >
              <GitHubIcon className="size-5" />
              {t.header.viewProfile}
            </a>
            <p className="eyebrow mt-8 text-center text-white/35">
              {t.header.tagline}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}