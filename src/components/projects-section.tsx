import { ArrowUpRight } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { GitHubIcon } from "./brand";
import { ProjectGrid } from "./project-card";
import { Reveal } from "./reveal";

type ProjectsSectionProps = {
  projects: Project[];
  locale?: Locale;
};

export function ProjectsSection({
  projects,
  locale = "es",
}: ProjectsSectionProps) {
  const t = getDictionary(locale).projects;

  return (
    <section id="proyectos" className="relative py-24 sm:py-32 lg:py-40">
      <div className="section-shell">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="eyebrow text-signal">01</span>
                <span className="h-px w-10 bg-white/18" />
                <span className="eyebrow text-white/38">{t.eyebrow}</span>
              </div>
              <h2 className="display-title max-w-[850px] text-[clamp(3rem,5.8vw,6rem)] font-medium">
                {t.titleLine1}
                <br />
                <span className="text-white/35">{t.titleLine2}</span>
              </h2>
            </div>
            <div className="max-w-[390px] lg:pb-2">
              <p className="leading-7 text-white/48">
                {t.intro(projects.length)}
              </p>
              <a
                href="https://github.com/htsecurity?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="link-line mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium"
              >
                <GitHubIcon className="size-4" />
                {t.allRepos}
                <ArrowUpRight className="size-4 text-signal" />
              </a>
            </div>
          </div>
        </Reveal>

        <ProjectGrid projects={projects} locale={locale} />
      </div>
    </section>
  );
}