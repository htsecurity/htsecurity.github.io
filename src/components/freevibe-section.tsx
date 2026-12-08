import Image from "next/image";
import { BookOpen, Gift, MessageCircle, Repeat, ShieldCheck, Tag } from "lucide-react";
import { CopyCommand } from "@/components/copy-command";
import { GitHubIcon } from "@/components/brand";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";

const COMMAND = "npx github:htsecurity/freevibe";
const FACT_ICONS = [Gift, Repeat, ShieldCheck] as const;
const DEMO_WIDTH = 637;
const DEMO_HEIGHT = 444;

type FreevibeSectionProps = { project: Project; locale: Locale };

export function FreevibeSection({ project, locale }: FreevibeSectionProps) {
  const t = getDictionary(locale).freevibe;
  const links = [
    { href: `${project.repository}/releases/tag/v0.2.0`, label: t.release, Icon: Tag },
    { href: `${project.repository}/discussions`, label: t.feedback, Icon: MessageCircle },
  ];

  return (
    <section id="freevibe" aria-labelledby="freevibe-title" className="fv-section">
      <div className="section-shell fv-layout">
        <div className="fv-copy">
          <p className="fv-brand">
            <Image src={project.icon} alt="" width={48} height={48} className="rounded-[14px]" />
            freevibe
          </p>
          <h2 id="freevibe-title" className="section-title">
            {t.title}
          </h2>
          <p className="section-intro text-fv-cream/80">{t.intro}</p>

          <p className="fv-command-lead">{t.commandLead}</p>
          <CopyCommand
            command={COMMAND}
            labels={{
              copy: t.copy,
              copied: t.copied,
              copyAria: t.copyAria,
              copyFailed: t.copyFailed,
            }}
          />
          <p className="fv-requirement">{t.requirement}</p>

          <ul className="fv-facts">
            {t.facts.map((fact, index) => {
              const Icon = FACT_ICONS[index] ?? Gift;
              return (
                <li key={fact.title} className="fv-fact">
                  <Icon aria-hidden="true" className="fv-fact-icon" />
                  <div>
                    <h3 className="fv-fact-title">{fact.title}</h3>
                    <p className="fv-fact-text">{fact.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="cta-row">
            <a className="btn btn-signal" href={project.action.href}>
              <BookOpen aria-hidden="true" className="size-4" />
              {t.quickStart}
            </a>
            <a className="btn btn-outline-cream" href={project.repository}>
              <GitHubIcon className="size-4" />
              {t.code}
            </a>
          </div>
          <ul className="fv-links">
            {links.map(({ href, label, Icon }) => (
              <li key={href}>
                <a className="fv-link link-line" href={href}>
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="fv-stage">
          {/* The capybara climbs up behind the terminal as the section scrolls in. */}
          <Image
            src="/freevibe/mascot.png"
            alt=""
            width={139}
            height={240}
            className="fv-mascot"
            loading="lazy"
            unoptimized
          />
          <div className="fv-terminal">
            {/* An animated SVG recording of a real session. It stops on its own
                first frame when the visitor asks for reduced motion. */}
            <Image
              src={`/freevibe/demo-${locale}.svg`}
              alt={t.demoAlt}
              width={DEMO_WIDTH}
              height={DEMO_HEIGHT}
              className="block h-auto w-full"
              loading="lazy"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
