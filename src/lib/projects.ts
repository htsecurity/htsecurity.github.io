import { z } from "zod";
import type { Locale } from "./i18n";

const repositorySchema = z.object({
  name: z.string(),
  html_url: z.url(),
  description: z.string().nullable(),
  fork: z.boolean(),
  stargazers_count: z.number().int().nonnegative(),
  forks_count: z.number().int().nonnegative(),
  language: z.string().nullable(),
  license: z
    .object({
      spdx_id: z.string(),
    })
    .nullable(),
});

export type Repository = z.infer<typeof repositorySchema>;

export const categories = [
  "family",
  "ai",
  "security",
  "desktop",
  "ps5",
  "printing",
] as const;

export type Category = (typeof categories)[number];

/** What the main button of a project does. */
export type ActionKind = "video" | "install" | "download";

type Copy = {
  /** One sentence, shown on the key sheet and the toolbox card. */
  tagline: string;
  platform: string;
};

type CuratedProject = {
  slug: string;
  name: string;
  /** The letter that presses this project's key on the hero keyboard. */
  hotkey: string;
  category: Category;
  flagship?: boolean;
  repository: string;
  action: { kind: ActionKind; href: string };
  language: string;
  license: string;
  icon: string;
  fallbackStars: number;
  fallbackForks: number;
  copy: Record<Locale, Copy>;
};

export type Project = Omit<CuratedProject, "copy" | "fallbackStars" | "fallbackForks"> &
  Copy & {
    stars: number;
    forks: number;
  };

const GH = "https://github.com/htsecurity";

const curatedProjects: CuratedProject[] = [
  {
    slug: "movil-abuelos",
    name: "AbueloOS",
    hotkey: "A",
    category: "family",
    flagship: true,
    repository: `${GH}/movil-abuelos`,
    // AbueloOS ships no APK: the README opens with the 1-minute video and the build steps.
    action: { kind: "video", href: `${GH}/movil-abuelos#readme` },
    language: "Java",
    license: "MIT",
    icon: "/icons/abueloos.png",
    fallbackStars: 25,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Un móvil que tus abuelos sí saben usar, y una app para que la familia lo cuide desde casa.",
        platform: "Android 9+ · App familiar para iPhone y Android",
      },
      en: {
        tagline: "A phone your grandparents can actually use, and an app for the family to look after it from home.",
        platform: "Android 9+ · Family app for iPhone and Android",
      },
    },
  },
  {
    slug: "freevibe",
    name: "freevibe",
    hotkey: "F",
    category: "ai",
    flagship: true,
    repository: `${GH}/freevibe`,
    // freevibe installs with npx from GitHub and has no release files.
    action: { kind: "install", href: `${GH}/freevibe#quick-start` },
    language: "TypeScript",
    license: "MIT",
    icon: "/icons/freevibe.png",
    fallbackStars: 1,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Un agente de programación para la terminal, como Claude Code, con IA gratis. Sin cuenta, sin clave, sin tarjeta.",
        platform: "CLI · Node.js 22+",
      },
      en: {
        tagline: "A coding agent for your terminal, like Claude Code, on free AI. No account, no key, no card.",
        platform: "CLI · Node.js 22+",
      },
    },
  },
  {
    slug: "ghostbill",
    name: "ghostbill",
    hotkey: "G",
    category: "ai",
    repository: `${GH}/ghostbill`,
    action: { kind: "install", href: `${GH}/ghostbill#quick-start` },
    language: "TypeScript",
    license: "MIT",
    icon: "/icons/ghostbill.png",
    fallbackStars: 0,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Cada token que gastan Claude Code, Codex y OpenCode, y lo que costaría a precios de API. Nada sale de tu ordenador.",
        platform: "Panel local · npx ghostbill",
      },
      en: {
        tagline: "Every token Claude Code, Codex and OpenCode use, and what it would cost at API prices. Nothing leaves your computer.",
        platform: "Local dashboard · npx ghostbill",
      },
    },
  },
  {
    slug: "llm-web-guard",
    name: "llm-web-guard",
    hotkey: "L",
    category: "security",
    repository: `${GH}/llm-web-guard`,
    action: { kind: "download", href: `${GH}/llm-web-guard/releases/latest` },
    language: "Python",
    license: "MIT",
    icon: "/icons/llm-web-guard.png",
    fallbackStars: 0,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Revisa apps que usan LLMs: claves expuestas, prompt injection y salidas de la IA que llegan a eval, shell o URLs.",
        platform: "CLI · GitHub Action · MCP",
      },
      en: {
        tagline: "Checks apps that use LLMs for exposed keys, prompt injection and AI output that reaches eval, shell or URLs.",
        platform: "CLI · GitHub Action · MCP",
      },
    },
  },
  {
    slug: "header-replay",
    name: "header-replay",
    hotkey: "H",
    category: "security",
    repository: `${GH}/header-replay`,
    action: { kind: "download", href: `${GH}/header-replay/releases/latest` },
    language: "Python",
    license: "MIT",
    icon: "/icons/header-replay.png",
    fallbackStars: 0,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Ensaya la CSP y otras cabeceras en un navegador real y mira qué se rompería antes de desplegar.",
        platform: "CLI · GitHub Action · MCP",
      },
      en: {
        tagline: "Rehearse CSP and other headers in a real browser and see what would break before you ship.",
        platform: "CLI · GitHub Action · MCP",
      },
    },
  },
  {
    slug: "sbtfix",
    name: "sbtfix",
    hotkey: "S",
    category: "desktop",
    repository: `${GH}/sbtfix`,
    action: { kind: "download", href: `${GH}/sbtfix/releases/latest` },
    language: "Swift",
    license: "MIT",
    icon: "/icons/sbtfix.png",
    fallbackStars: 10,
    fallbackForks: 4,
    copy: {
      es: {
        tagline: "Tus auriculares Sony desde la barra de menús del Mac: cancelación de ruido, sonido ambiente y batería.",
        platform: "macOS 14+",
      },
      en: {
        tagline: "Your Sony headphones from the Mac menu bar: noise cancelling, ambient sound and battery.",
        platform: "macOS 14+",
      },
    },
  },
  {
    slug: "macvibe",
    name: "MacVibe",
    hotkey: "M",
    category: "desktop",
    repository: `${GH}/macvibe`,
    action: { kind: "download", href: `${GH}/macvibe/releases/latest` },
    language: "Shell",
    license: "MIT",
    icon: "/icons/macvibe.png",
    fallbackStars: 2,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Tu MacBook sigue despierto con la tapa cerrada mientras trabajan tus agentes de IA, sin pasarse de temperatura.",
        platform: "macOS 26+",
      },
      en: {
        tagline: "Keeps your MacBook awake with the lid closed while AI agents work, with battery and heat protection.",
        platform: "macOS 26+",
      },
    },
  },
  {
    slug: "downloady",
    name: "Downloady",
    hotkey: "D",
    category: "desktop",
    repository: `${GH}/downloady`,
    action: { kind: "install", href: `${GH}/downloady#install` },
    language: "Python",
    license: "MIT",
    icon: "/icons/downloady.png",
    fallbackStars: 0,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Descargador y biblioteca local para vídeo y música de más de 1.800 webs, con extensión de navegador.",
        platform: "App local · Extensión de navegador",
      },
      en: {
        tagline: "A local downloader and library for video and music from 1,800+ sites, with a browser extension.",
        platform: "Local app · Browser extension",
      },
    },
  },
  {
    slug: "HTransferPS5",
    name: "HTransferPS5",
    hotkey: "P",
    category: "ps5",
    repository: `${GH}/HTransferPS5`,
    action: { kind: "download", href: `${GH}/HTransferPS5/releases/latest` },
    language: "JavaScript",
    license: "GPL-3.0",
    icon: "/icons/htransfer.png",
    fallbackStars: 0,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Copias verificadas de tus partidas de PS5: cada archivo comprobado con SHA-256.",
        platform: "macOS · Windows · Linux",
      },
      en: {
        tagline: "Verified backups of your PS5 saves, with every file checked against SHA-256.",
        platform: "macOS · Windows · Linux",
      },
    },
  },
  {
    slug: "GTA-VI-Save-Lab",
    name: "GTA VI Save Lab",
    hotkey: "V",
    category: "ps5",
    repository: `${GH}/GTA-VI-Save-Lab`,
    action: { kind: "download", href: `${GH}/GTA-VI-Save-Lab/releases/latest` },
    language: "Python",
    license: "GPL-3.0",
    icon: "/icons/save-lab.png",
    fallbackStars: 7,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Edita dinero, estadísticas y progreso en partidas descifradas de GTA VI. Siempre en una copia nueva.",
        platform: "macOS · Windows · Linux",
      },
      en: {
        tagline: "Edit money, stats and progress in decrypted GTA VI saves. Always on a fresh copy.",
        platform: "macOS · Windows · Linux",
      },
    },
  },
  {
    slug: "ipp-doctor",
    name: "ipp-doctor",
    hotkey: "I",
    category: "printing",
    repository: `${GH}/ipp-doctor`,
    action: { kind: "download", href: `${GH}/ipp-doctor/releases/latest` },
    language: "Python",
    license: "MIT",
    icon: "/icons/ipp-doctor.png",
    fallbackStars: 0,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Te explica en lenguaje claro por qué tu impresora no imprime. Solo lectura y sin root.",
        platform: "Linux · macOS",
      },
      en: {
        tagline: "Explains in plain language why your printer isn't printing. Read-only, no root.",
        platform: "Linux · macOS",
      },
    },
  },
  {
    slug: "cups-support-bundle",
    name: "cups-support-bundle",
    hotkey: "C",
    category: "printing",
    repository: `${GH}/cups-support-bundle`,
    action: { kind: "download", href: `${GH}/cups-support-bundle/releases/latest` },
    language: "Python",
    license: "MIT",
    icon: "/icons/cups-support-bundle.png",
    fallbackStars: 0,
    fallbackForks: 0,
    copy: {
      es: {
        tagline: "Reúne los diagnósticos de CUPS en un paquete y oculta IPs, nombres y credenciales antes de compartirlo.",
        platform: "Linux · macOS",
      },
      en: {
        tagline: "Bundles CUPS diagnostics and redacts IPs, hostnames and credentials before you share them.",
        platform: "Linux · macOS",
      },
    },
  },
];

function toProject(project: CuratedProject, locale: Locale): Project {
  const { copy, fallbackStars, fallbackForks, ...rest } = project;
  return { ...rest, ...copy[locale], stars: fallbackStars, forks: fallbackForks };
}

export function mergeRepositories(
  repositories: Repository[],
  locale: Locale = "es",
): Project[] {
  return curatedProjects.map((curated) => {
    const project = toProject(curated, locale);
    const live = repositories.find(
      (repository) =>
        repository.name.toLowerCase() === project.slug.toLowerCase() && !repository.fork,
    );
    if (!live) return project;
    return {
      ...project,
      stars: live.stargazers_count,
      forks: live.forks_count,
      language: live.language ?? project.language,
      license:
        live.license?.spdx_id && live.license.spdx_id !== "NOASSERTION"
          ? live.license.spdx_id
          : project.license,
    };
  });
}

export function getFallbackProjects(locale: Locale): Project[] {
  return curatedProjects.map((project) => toProject(project, locale));
}

export const fallbackProjects = getFallbackProjects("es");

export async function getProjects(locale: Locale = "es"): Promise<Project[]> {
  try {
    const response = await fetch(
      "https://api.github.com/users/htsecurity/repos?per_page=100&sort=updated",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "htsecurity-portfolio",
        },
      },
    );
    if (!response.ok) return getFallbackProjects(locale);
    const repositories = z.array(repositorySchema).parse(await response.json());
    return mergeRepositories(repositories, locale);
  } catch {
    return getFallbackProjects(locale);
  }
}
