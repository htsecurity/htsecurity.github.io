"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { GitHubIcon, YouTubeIcon } from "@/components/brand";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";

const SITE_URL = "https://htsecurity.github.io/movil-abuelos/";
const WAITLIST_URL = "https://htsecurity.github.io/movil-abuelos/#lista";
// The install tutorial on YouTube. It is in Spanish, like the app.
const INSTALL_TUTORIAL_URL = "https://youtu.be/6awlkdtrnnU";
const SCREEN_WIDTH = 600;
const SCREEN_HEIGHT = 1333;
/** A step becomes active when it crosses the middle band of the viewport. */
const ACTIVE_BAND = "-45% 0px -45% 0px";

function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">{children}</div>
    </div>
  );
}

type AbueloosStoryProps = { project: Project; locale: Locale };

export function AbueloosStory({ project, locale }: AbueloosStoryProps) {
  const t = getDictionary(locale).abueloos;
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter((node): node is HTMLLIElement => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit && hit.target instanceof HTMLElement) {
          setActive(Number(hit.target.dataset.step ?? 0));
        }
      },
      { rootMargin: ACTIVE_BAND },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="abueloos" aria-labelledby="abueloos-title" className="abuelo-section on-light">
      <div className="section-shell">
        <header className="abuelo-header">
          <div>
            <p className="abuelo-brand">
              <Image src={project.icon} alt="" width={48} height={48} className="rounded-[14px]" />
              AbueloOS
            </p>
            <h2 id="abueloos-title" className="section-title">
              {t.title}
            </h2>
            <p className="section-intro text-abuelo-night/80">{t.intro}</p>
          </div>
          <div className="abuelo-aside">
            <ul className="chip-row">
              {t.chips.map((chip) => (
                <li key={chip} className="chip">
                  {chip}
                </li>
              ))}
            </ul>
            {/* The copy under the sticky phone is hidden below lg and from
                screen readers, so this one is seen on small screens and read
                once at every width. */}
            <p className="phone-note lg:sr-only">{t.screenshotsNote}</p>
            <div className="cta-row">
              <a className="btn btn-night" href={project.action.href}>
                <Play aria-hidden="true" className="size-4 fill-current" />
                {t.video}
              </a>
              <a className="btn btn-outline-night" href={SITE_URL}>
                {t.site}
              </a>
              <a className="btn btn-outline-night" href={project.repository}>
                <GitHubIcon className="size-4" />
                {t.code}
              </a>
            </div>
            <ul className="abuelo-links">
              <li>
                <a className="abuelo-link link-line" href={INSTALL_TUTORIAL_URL}>
                  <YouTubeIcon className="size-4" />
                  {t.installTutorial}
                </a>
              </li>
            </ul>
          </div>
        </header>

        <div className="abuelo-story">
          <div className="abuelo-sticky" aria-hidden="true">
            <PhoneFrame className="phone--sticky">
              {t.steps.map((step, index) => (
                <Image
                  key={step.screen}
                  src={`/abueloos/${step.screen}.webp`}
                  alt=""
                  width={SCREEN_WIDTH}
                  height={SCREEN_HEIGHT}
                  className="phone-shot"
                  data-active={index === active}
                  loading="lazy"
                />
              ))}
            </PhoneFrame>
            <p className="phone-note">{t.screenshotsNote}</p>
          </div>

          <ul className="abuelo-steps">
            {t.steps.map((step, index) => (
              <li
                key={step.screen}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                data-step={index}
                data-active={index === active}
                className="abuelo-step"
              >
                <PhoneFrame className="phone--inline">
                  <Image
                    src={`/abueloos/${step.screen}.webp`}
                    alt={step.alt}
                    width={SCREEN_WIDTH}
                    height={SCREEN_HEIGHT}
                    className="phone-shot"
                    data-active="true"
                    loading="lazy"
                  />
                </PhoneFrame>
                <div>
                  <p className="step-phone">{t.phones[step.phone]}</p>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-text">{step.text}</p>
                  {/* The inline screenshot is hidden on wide screens, so the
                      description stays available next to the sticky phone. */}
                  <p className="hidden lg:block lg:sr-only">{step.alt}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="abuelo-waitlist">
          {t.waitlistLead}{" "}
          <a className="link-line font-bold" href={WAITLIST_URL}>
            {t.waitlist}
          </a>
        </p>
      </div>
    </section>
  );
}
