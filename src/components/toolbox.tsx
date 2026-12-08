"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, Download, Play, Star, Terminal } from "lucide-react";
import { useState } from "react";
import { GitHubIcon } from "@/components/brand";
import { getDictionary, type Dictionary, type Locale } from "@/lib/i18n";
import { categories, type ActionKind, type Category, type Project } from "@/lib/projects";

type Filter = "all" | Category;

const FILTERS: readonly Filter[] = ["all", ...categories];
const ACTION_ICONS: Record<ActionKind, typeof Play> = {
  video: Play,
  install: Terminal,
  download: Download,
};
const TILE_SPRING = { type: "spring", stiffness: 420, damping: 36 } as const;

type ToolboxProps = { projects: Project[]; locale: Locale };

export function Toolbox({ projects, locale }: ToolboxProps) {
  const t = getDictionary(locale);
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="tools" aria-labelledby="tools-title" className="tools-section">
      <div className="section-shell">
        <div className="tools-header">
          <div>
            <h2 id="tools-title" className="section-title">
              {t.tools.title}
            </h2>
            <p className="section-intro text-muted">{t.tools.intro(projects.length)}</p>
          </div>
          <a className="tools-all link-line" href="https://github.com/htsecurity?tab=repositories">
            {t.tools.allRepos}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div role="group" aria-label={t.tools.filtersLabel} className="filter-row">
          {FILTERS.map((option) => {
            const count =
              option === "all"
                ? projects.length
                : projects.filter((project) => project.category === option).length;
            return (
              <button
                key={option}
                type="button"
                className="key key--filter"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
              >
                <span className="key-cap">
                  {t.tools.filters[option]}
                  <span className="filter-count">{count}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p role="status" className="sr-only">
          {t.tools.showing(visible.length)}
        </p>

        <MotionConfig reducedMotion="user">
          <ul className="tools-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project) => (
                <motion.li
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={TILE_SPRING}
                  className="flex"
                >
                  <ProjectTile project={project} t={t} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </MotionConfig>
      </div>
    </section>
  );
}

function ProjectTile({ project, t }: { project: Project; t: Dictionary }) {
  const titleId = `${project.slug}-title`;
  const ActionIcon = ACTION_ICONS[project.action.kind];

  return (
    <article aria-labelledby={titleId} className="tile" data-flagship={project.flagship || undefined}>
      <div className="tile-head">
        <Image
          src={project.icon}
          alt=""
          width={56}
          height={56}
          className="tile-icon"
          loading="lazy"
        />
        <span aria-hidden="true" className="kbd kbd--tile">
          {project.hotkey}
        </span>
      </div>
      <h3 id={titleId} className="tile-name">
        {project.name}
      </h3>
      <p className="tile-tagline">{project.tagline}</p>
      <p className="tile-platform">{project.platform}</p>
      <div className="tile-foot">
        <a className="btn btn-signal btn-sm" href={project.action.href}>
          <ActionIcon aria-hidden="true" className="size-4" />
          {t.actions[project.action.kind]}
        </a>
        <a
          className="tile-github"
          href={project.repository}
          aria-label={t.tools.openOnGitHub(project.name)}
        >
          <GitHubIcon className="size-5" />
        </a>
        {project.stars > 0 && (
          <p className="tile-stars">
            <Star aria-hidden="true" className="size-3.5 fill-current" />
            <span className="sr-only">{t.stars(project.stars)}</span>
            <span aria-hidden="true">{project.stars}</span>
          </p>
        )}
      </div>
    </article>
  );
}
