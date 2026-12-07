"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Fragment, type MouseEvent } from "react";
import {
  ArrowUpRight,
  Download,
  GitFork,
  Headphones,
  Play,
  Star,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { Reveal } from "./reveal";

const PLATFORM_SEPARATOR = " · ";

// Keeps each "·" with the segment before it, so a narrow card wraps the
// platform line after a separator instead of starting a line with one.
function PlatformLine({ platform }: { platform: string }) {
  const segments = platform.split(PLATFORM_SEPARATOR);

  return segments.map((segment, index) => {
    const isLast = index === segments.length - 1;
    return (
      <Fragment key={`${index}-${segment}`}>
        <span className="whitespace-nowrap">
          {isLast ? segment : `${segment} ·`}
        </span>
        {!isLast && " "}
      </Fragment>
    );
  });
}

const visualStyles = {
  // The purple of freevibe's capybara mascot (its suit), over a deep plum card.
  freevibe: {
    card: "bg-[#140d1c]",
    glow: "from-[#a855f7]/28",
    accent: "text-[#d4a5ff]",
    icon: "bg-[#c77dff] text-[#1b0a26]",
  },
  // AbueloOS's night status bar, the blue of its FOTOS button as the glow,
  // and its sun yellow for the eyebrow; green and blue are too dim for text.
  abueloos: {
    card: "bg-abuelo-night",
    glow: "from-abuelo-photos/45",
    accent: "text-abuelo-sun",
    icon: "bg-abuelo-call text-abuelo-sky",
  },
  sbtfix: {
    card: "bg-[#17131f]",
    glow: "from-violet/24",
    accent: "text-[#c7adff]",
    icon: "bg-[#b895ff] text-[#1c1328]",
  },
  macvibe: {
    card: "bg-[#13204a]",
    glow: "from-signal/18",
    accent: "text-signal",
    icon: "bg-signal text-[#0e1b3d]",
  },
  htransfer: {
    card: "bg-[#10171c]",
    glow: "from-[#64c7ff]/20",
    accent: "text-[#8dd6ff]",
    icon: "bg-[#8dd6ff] text-[#10202a]",
  },
  savelab: {
    card: "bg-[#1b1412]",
    glow: "from-[#ff9d66]/18",
    accent: "text-[#ffae7d]",
    icon: "bg-[#ffae7d] text-[#2a170e]",
  },
  ippdoctor: {
    card: "bg-[#13204a]",
    glow: "from-signal/18",
    accent: "text-signal",
    icon: "bg-signal text-[#0e1b3d]",
  },
  cupsbundle: {
    card: "bg-[#17131f]",
    glow: "from-violet/24",
    accent: "text-[#c7adff]",
    icon: "bg-[#b895ff] text-[#1c1328]",
  },
  llmguard: {
    card: "bg-[#13204a]",
    glow: "from-signal/22",
    accent: "text-signal",
    icon: "bg-signal text-[#0e1b3d]",
  },
  headerreplay: {
    card: "bg-[#10171c]",
    glow: "from-[#64c7ff]/20",
    accent: "text-[#8dd6ff]",
    icon: "bg-[#8dd6ff] text-[#10202a]",
  },
};

const actionIcons: Record<NonNullable<Project["action"]>, LucideIcon> = {
  install: Terminal,
  video: Play,
};

type ProjectCardProps = {
  project: Project;
  index: number;
  columnClass?: string;
  locale?: Locale;
};

export function ProjectCard({
  project,
  index,
  columnClass,
  locale = "es",
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const t = getDictionary(locale).card;
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 130, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 130, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2, -2]);
  const style = visualStyles[project.visual];
  const wide = index === 0 || index === 3;
  const ActionIcon = project.action ? actionIcons[project.action] : Download;
  const actionLabel = project.action ? t[project.action] : t.download;

  function handleMove(event: MouseEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    event.currentTarget.style.setProperty("--mx", `${x}px`);
    event.currentTarget.style.setProperty("--my", `${y}px`);

    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    pointerX.set(x / bounds.width - 0.5);
    pointerY.set(y / bounds.height - 0.5);
  }

  function reset() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <Reveal
      className={columnClass ?? (wide ? "md:col-span-7" : "md:col-span-5")}
      delay={(index % 2) * 0.08}
    >
      <motion.article
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        className={`bento-card group relative overflow-hidden rounded-[30px] ${style.card}`}
        aria-labelledby={`${project.slug}-title`}
      >
        <div
          aria-hidden="true"
          className={`absolute -top-32 -right-24 -z-10 size-96 rounded-full bg-gradient-to-br ${style.glow} to-transparent blur-3xl`}
        />

        <div className="relative z-10 flex h-full flex-col p-6 sm:p-8">
          <div className="flex items-start justify-between gap-5">
            <div className="flex items-center gap-3">
              {project.icon ? (
                <Image
                  src={project.icon}
                  alt=""
                  width={52}
                  height={52}
                  className="size-[52px] rounded-[15px] shadow-lg"
                />
              ) : (
                <span
                  className={`grid size-[52px] place-items-center rounded-[15px] ${style.icon}`}
                >
                  <Headphones className="size-6" strokeWidth={1.8} />
                </span>
              )}
              <div>
                <p className="font-medium tracking-[-0.025em]">
                  {project.shortName}
                </p>
                <p className="eyebrow mt-1.5 text-[0.56rem] text-white/35">
                  <PlatformLine platform={project.platform} />
                </p>
              </div>
            </div>

            <a
              href={project.repository}
              target="_blank"
              rel="noreferrer"
              aria-label={t.openOnGitHub(project.name)}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/12 bg-black/10 transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="mt-8 max-w-[590px]">
            <p className={`eyebrow ${style.accent}`}>{project.eyebrow}</p>
            <h3
              id={`${project.slug}-title`}
              className="mt-4 text-[clamp(2rem,3.2vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.055em]"
            >
              <a
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                className="link-line"
              >
                {project.headline}
              </a>
            </h3>
            <p className="mt-5 max-w-[540px] text-[0.94rem] leading-6 text-white/52">
              {project.description}
            </p>
          </div>

          <div className="relative z-20 mt-8 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-black/15 px-3 py-1.5 font-mono text-[0.61rem] tracking-wide text-white/52 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs text-white/45">
              <span className="flex items-center gap-1.5" title={t.stars}>
                <Star className="size-3.5" />
                {project.stars}
              </span>
              <span className="flex items-center gap-1.5" title={t.forks}>
                <GitFork className="size-3.5" />
                {project.forks}
              </span>
            </div>
          </div>

          <div className="mt-auto pt-7">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] border border-white/10 bg-black/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${style.glow} to-transparent opacity-45`}
              />
              <Image
                src={project.image}
                alt=""
                width={project.imageWidth}
                height={project.imageHeight}
                sizes={wide ? "(max-width: 768px) 90vw, 52vw" : "(max-width: 768px) 90vw, 38vw"}
                className="card-image relative h-full w-full object-contain p-3"
              />
            </div>
          </div>
        </div>

        <a
          href={project.release}
          target="_blank"
          rel="noreferrer"
          className="absolute right-10 bottom-10 z-20 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#111d3f] shadow-xl transition-[opacity,transform] duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100 sm:right-12 sm:bottom-12"
        >
          <ActionIcon aria-hidden="true" className="size-3.5" />
          {actionLabel}
        </a>
      </motion.article>
    </Reveal>
  );
}

type ProjectGridProps = {
  projects: Project[];
  locale?: Locale;
};

// Column spans for catalogue sizes that the default 7/5 · 5/7 rhythm leaves
// uneven. Nine cards: 7/5 · 5/7 · 4/4/4 · 7/5 on wide screens. Ten cards:
// five 7/5 · 5/7 pairs. Below xl a 5- or 4-column card is too narrow for the
// headline, so tablets and small laptops get the featured projects full
// width (one with nine cards, two with ten) and then even pairs.
const gridLayouts: Partial<Record<number, readonly string[]>> = {
  7: [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
  ],
  9: [
    "md:col-span-12 xl:col-span-7",
    "md:col-span-6 xl:col-span-5",
    "md:col-span-6 xl:col-span-5",
    "md:col-span-6 xl:col-span-7",
    "md:col-span-6 xl:col-span-4",
    "md:col-span-6 xl:col-span-4",
    "md:col-span-6 xl:col-span-4",
    "md:col-span-6 xl:col-span-7",
    "md:col-span-6 xl:col-span-5",
  ],
  10: [
    "md:col-span-12 xl:col-span-7",
    "md:col-span-12 xl:col-span-5",
    "md:col-span-6 xl:col-span-5",
    "md:col-span-6 xl:col-span-7",
    "md:col-span-6 xl:col-span-7",
    "md:col-span-6 xl:col-span-5",
    "md:col-span-6 xl:col-span-5",
    "md:col-span-6 xl:col-span-7",
    "md:col-span-6 xl:col-span-7",
    "md:col-span-6 xl:col-span-5",
  ],
};

export function ProjectGrid({ projects, locale = "es" }: ProjectGridProps) {
  const layout = gridLayouts[projects.length];

  return (
    <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-12">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          index={index}
          locale={locale}
          columnClass={layout?.[index]}
        />
      ))}
    </div>
  );
}