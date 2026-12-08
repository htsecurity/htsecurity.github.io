"use client";

import Image from "next/image";
import { Download, Keyboard, Play, Star, Terminal, Volume2, VolumeX } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { GitHubIcon } from "@/components/brand";
import { getDictionary, type Dictionary, type Locale } from "@/lib/i18n";
import { playKeyClick } from "@/lib/key-sound";
import {
  keySoundPreference,
  shortcutsPreference,
  usePreference,
} from "@/lib/preferences";
import type { ActionKind, Project } from "@/lib/projects";
import { sectionFor } from "@/lib/sections";

/** Each site shows its own keyboard layout, Ñ included on the Spanish one. */
const LAYOUTS: Record<Locale, readonly string[]> = {
  es: ["QWERTYUIOP", "ASDFGHJKLÑ", "ZXCVBNM,.-"],
  en: ["QWERTYUIOP", "ASDFGHJKL;", "ZXCVBNM,./"],
};
/** Real keyboards have a bump on F and J for your index fingers. */
const NUB_KEYS = new Set(["F", "J"]);
const DEFAULT_KEY = "A";
/** After the keys land, F presses itself once to show the keyboard works. */
const INTRO_KEY = "F";
const INTRO_PRESS_DELAY_MS = 2600;
const PRESS_FLASH_MS = 170;
const IN_VIEW_THRESHOLD = 0.3;
/** Every row has the same number of keys, so drop-in order is row * length + column. */
const KEYS_PER_ROW = 10;
const FN_ROW_START = KEYS_PER_ROW * 3;

const ACTION_ICONS: Record<ActionKind, typeof Play> = {
  video: Play,
  install: Terminal,
  download: Download,
};

function cssVars(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties;
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

type KeyboardHeroProps = { projects: Project[]; locale: Locale };

export function KeyboardHero({ projects, locale }: KeyboardHeroProps) {
  const t = getDictionary(locale);
  const rows = LAYOUTS[locale];
  const byKey = useMemo(
    () => new Map(projects.map((project) => [project.hotkey, project])),
    [projects],
  );
  const [selected, setSelected] = useState(DEFAULT_KEY);
  const [downKeys, setDownKeys] = useState<ReadonlySet<string>>(() => new Set());
  const [announcement, setAnnouncement] = useState("");
  const soundOn = usePreference(keySoundPreference);
  const shortcutsOn = usePreference(shortcutsPreference);
  const keyboardRef = useRef<HTMLDivElement>(null);
  const inView = useRef(false);
  const interacted = useRef(false);

  const flash = useCallback((letter: string) => {
    setDownKeys((previous) => new Set([...previous, letter]));
    window.setTimeout(() => {
      setDownKeys((previous) => new Set([...previous].filter((key) => key !== letter)));
    }, PRESS_FLASH_MS);
  }, []);

  const choose = useCallback(
    (letter: string) => {
      const project = byKey.get(letter);
      if (!project) return;
      interacted.current = true;
      setSelected(letter);
      setAnnouncement(t.hero.announce(project.name, project.tagline));
    },
    [byKey, t],
  );

  // Track whether the keyboard is on screen: shortcuts and the intro only run then.
  useEffect(() => {
    const node = keyboardRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry?.isIntersecting ?? false;
      },
      { threshold: IN_VIEW_THRESHOLD },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // The physical keyboard mirrors onto the one on screen.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!shortcutsOn || !inView.current) return;
      if (event.repeat || event.isComposing) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;
      const letter = event.key.length === 1 ? event.key.toUpperCase() : "";
      if (!rows.some((row) => row.includes(letter)) || letter === "") return;
      flash(letter);
      if (soundOn) playKeyClick();
      choose(letter);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [choose, flash, rows, shortcutsOn, soundOn]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      if (interacted.current || !inView.current) return;
      flash(INTRO_KEY);
      setSelected(INTRO_KEY);
    }, INTRO_PRESS_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [flash]);

  function pressOnScreen(letter: string) {
    if (soundOn) playKeyClick();
    choose(letter);
  }

  return (
    <section id="top" aria-labelledby="hero-title" className="hero">
      <div aria-hidden="true" className="hero-glow" />
      <div className="section-shell hero-layout">
        <h1 id="hero-title" className="hero-title">
          <span className="block">{t.hero.titleLine1}</span>
          <span className="block text-signal">{t.hero.titleLine2}</span>
        </h1>
        <div className="hero-copy">
          <p className="hero-intro">{t.hero.intro}</p>
          <p className="hero-hint">
            <span className="hint-fine">
              {t.hero.hintKeyboard} <kbd className="kbd">A</kbd> <kbd className="kbd">F</kbd>
            </span>
            <span className="hint-coarse">{t.hero.hintTouch}</span>
          </p>
          <a href="#tools" className="hero-more link-line">
            {t.hero.seeAll}
          </a>
        </div>

        <div className="hero-stage">
          <div
            ref={keyboardRef}
            role="group"
            aria-label={t.hero.keyboardLabel}
            className="kb-case"
          >
            <div className="kb">
              {rows.map((row, rowIndex) => (
                <div key={row} className={`kb-row kb-row-${rowIndex + 1}`}>
                  {[...row].map((letter, column) => {
                    const index = rowIndex * KEYS_PER_ROW + column;
                    const project = byKey.get(letter);
                    const down = downKeys.has(letter);
                    return project ? (
                      <AppKey
                        key={letter}
                        project={project}
                        index={index}
                        selected={selected === letter}
                        down={down}
                        shortcutsOn={shortcutsOn}
                        onPress={pressOnScreen}
                      />
                    ) : (
                      <BlankKey key={letter} letter={letter} index={index} down={down} />
                    );
                  })}
                </div>
              ))}
              <div className="kb-row kb-row-fn">
                <button
                  type="button"
                  className="key key--fn key--sound"
                  aria-pressed={soundOn}
                  aria-label={t.hero.soundAria}
                  onClick={() => keySoundPreference.set(!soundOn)}
                  style={cssVars({ "--i": FN_ROW_START })}
                >
                  <span className="key-cap">
                    {soundOn ? (
                      <Volume2 aria-hidden="true" className="size-4" />
                    ) : (
                      <VolumeX aria-hidden="true" className="size-4" />
                    )}
                    <span aria-hidden="true" className="key-fn-label">
                      {t.hero.sound}: {soundOn ? t.hero.on : t.hero.off}
                    </span>
                  </span>
                </button>
                <span
                  aria-hidden="true"
                  className="key key--space"
                  style={cssVars({ "--i": FN_ROW_START + 1 })}
                >
                  <span className="key-cap">{t.hero.spacebar}</span>
                </span>
                <button
                  type="button"
                  className="key key--fn key--shortcuts"
                  aria-pressed={shortcutsOn}
                  aria-label={t.hero.shortcutsAria}
                  onClick={() => shortcutsPreference.set(!shortcutsOn)}
                  style={cssVars({ "--i": FN_ROW_START + 2 })}
                >
                  <span className="key-cap">
                    <Keyboard aria-hidden="true" className="size-4" />
                    <span aria-hidden="true" className="key-fn-label">
                      {t.hero.shortcuts}: {shortcutsOn ? t.hero.on : t.hero.off}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div id="hero-sheet" className="sheet-stack">
            {projects.map((project) => (
              <Sheet
                key={project.slug}
                project={project}
                active={project.hotkey === selected}
                t={t}
              />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>
        </div>
      </div>
    </section>
  );
}

type AppKeyProps = {
  project: Project;
  index: number;
  selected: boolean;
  down: boolean;
  shortcutsOn: boolean;
  onPress: (letter: string) => void;
};

function AppKey({ project, index, selected, down, shortcutsOn, onPress }: AppKeyProps) {
  const classes = [
    "key",
    "key--app",
    project.flagship ? "key--flagship" : "",
    NUB_KEYS.has(project.hotkey) ? "key--nub" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      data-key={project.hotkey}
      data-down={down || undefined}
      aria-pressed={selected}
      aria-controls="hero-sheet"
      aria-keyshortcuts={shortcutsOn ? project.hotkey : undefined}
      aria-label={project.name}
      onClick={() => onPress(project.hotkey)}
      style={cssVars({ "--i": index })}
    >
      <span className="key-cap">
        <span aria-hidden="true" className="key-legend">
          {project.hotkey}
        </span>
        <Image
          src={project.icon}
          alt=""
          width={44}
          height={44}
          className="key-icon"
          priority={project.flagship}
        />
      </span>
      <span aria-hidden="true" className="key-tip">
        {project.name}
      </span>
    </button>
  );
}

function BlankKey({ letter, index, down }: { letter: string; index: number; down: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`key key--blank${NUB_KEYS.has(letter) ? " key--nub" : ""}`}
      data-down={down || undefined}
      style={cssVars({ "--i": index })}
    >
      <span className="key-cap">
        <span className="key-legend key-legend--center">{letter}</span>
      </span>
    </span>
  );
}

function Sheet({ project, active, t }: { project: Project; active: boolean; t: Dictionary }) {
  const ActionIcon = ACTION_ICONS[project.action.kind];
  const section = sectionFor(project.slug);

  return (
    <div className="sheet" data-active={active} aria-hidden={!active} inert={!active}>
      <div className="sheet-head">
        <Image
          src={project.icon}
          alt=""
          width={64}
          height={64}
          className="sheet-icon"
          loading="lazy"
        />
        <div className="min-w-0">
          <p className="sheet-name">
            <span aria-hidden="true" className="kbd kbd--sheet">
              {project.hotkey}
            </span>
            {project.name}
          </p>
          <p className="sheet-platform">{project.platform}</p>
        </div>
        {project.stars > 0 && (
          <p className="sheet-stars">
            <Star aria-hidden="true" className="size-3.5 fill-current" />
            {t.stars(project.stars)}
          </p>
        )}
      </div>
      <p className="sheet-tagline">{project.tagline}</p>
      <div className="sheet-actions">
        <a className="btn btn-signal" href={project.action.href}>
          <ActionIcon aria-hidden="true" className="size-4" />
          {t.actions[project.action.kind]}
        </a>
        <a className="btn btn-quiet" href={project.repository}>
          <GitHubIcon className="size-4" />
          {t.hero.code}
        </a>
        {section && (
          <a className="sheet-more link-line" href={`#${section}`}>
            {t.hero.more(project.name)}
          </a>
        )}
      </div>
    </div>
  );
}
