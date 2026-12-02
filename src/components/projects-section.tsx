import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { GitHubIcon } from "./brand";
import { ProjectGrid } from "./project-card";
import { Reveal } from "./reveal";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="proyectos" className="relative py-24 sm:py-32 lg:py-40">
      <div className="section-shell">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="eyebrow text-acid">01</span>
                <span className="h-px w-10 bg-white/18" />
                <span className="eyebrow text-white/38">Proyectos seleccionados</span>
              </div>
              <h2 className="display-title max-w-[850px] text-[clamp(3rem,5.8vw,6rem)] font-medium">
                Hechas para resolver
                <br />
                <span className="text-white/35">algo real.</span>
              </h2>
            </div>
            <div className="max-w-[390px] lg:pb-2">
              <p className="leading-7 text-white/48">
                Cuatro herramientas nacidas de una necesidad concreta. Cada una
                enlaza con su código, sus releases y sus instrucciones.
              </p>
              <a
                href="https://github.com/htsecurity?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="link-line mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium"
              >
                <GitHubIcon className="size-4" />
                Ver todos los repositorios
                <ArrowUpRight className="size-4 text-acid" />
              </a>
            </div>
          </div>
        </Reveal>

        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}