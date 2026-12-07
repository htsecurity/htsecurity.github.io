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

export type Project = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  description: string;
  repository: string;
  /** Target of the card's main button: the latest release, the install
   * instructions, or the README video for a project without release
   * downloads. */
  release: string;
  /** "install" labels the main button for a project installed from source;
   * "video" for one whose README opens with a demo video. */
  action?: "install" | "video";
  language: string;
  license: string;
  stars: number;
  forks: number;
  platform: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  icon?: string;
  visual:
    | "freevibe"
    | "abueloos"
    | "sbtfix"
    | "macvibe"
    | "htransfer"
    | "savelab"
    | "ippdoctor"
    | "cupsbundle"
    | "llmguard"
    | "headerreplay";
};

type CuratedProject = Omit<Project, "stars" | "forks"> & {
  fallbackStars: number;
  fallbackForks: number;
};

const curatedProjects: CuratedProject[] = [
  {
    slug: "freevibe",
    name: "freevibe",
    shortName: "freevibe",
    eyebrow: "TODAS LAS IA GRATIS, UN PROGRAMA",
    headline: "Todas las IA gratis para programar, en un solo programa.",
    description:
      "Un agente de programación para la terminal, como Claude Code, que empieza con IA gratis (Gemini, Groq, NVIDIA, Kilo, OpenRouter o la de tu ordenador) y solo usa modelos de pago cuando tú lo dices. Edita archivos y ejecuta comandos con tu permiso, cambia de IA cuando se agota un límite y te enseña lo que gastas. Empieza con Kilo sin clave.",
    repository: "https://github.com/htsecurity/freevibe",
    // freevibe installs with npx/npm from GitHub and has no release files.
    release: "https://github.com/htsecurity/freevibe#quick-start",
    action: "install",
    language: "TypeScript",
    license: "MIT",
    fallbackStars: 0,
    fallbackForks: 0,
    platform: "CLI · Agente de código · 10 fuentes de IA",
    tags: ["IA gratis", "Agente de código", "Vibecoding"],
    image: "/projects/freevibe-dashboard.png",
    imageAlt:
      "Panel local de freevibe respondiendo con un modelo gratis y diciendo qué proveedor contestó",
    imageWidth: 1200,
    imageHeight: 825,
    icon: "/projects/freevibe-icon.png",
    visual: "freevibe",
  },
  {
    slug: "movil-abuelos",
    name: "AbueloOS",
    shortName: "AbueloOS",
    eyebrow: "LA FAMILIA, A UN TOQUE",
    headline: "Un móvil que tus abuelos sí saben usar.",
    description:
      "Un Android con botones enormes con dibujos y las caras de la familia arriba. La familia lo cuida a distancia desde su app, en iPhone o Android. Gratis y de código abierto (MIT).",
    repository: "https://github.com/htsecurity/movil-abuelos",
    // AbueloOS has no APK in its releases: the README opens with the
    // 1-minute video and the build steps.
    release: "https://github.com/htsecurity/movil-abuelos#readme",
    action: "video",
    language: "Java",
    license: "MIT",
    fallbackStars: 8,
    fallbackForks: 0,
    platform: "Android 9+ · App familiar · iOS y Android",
    tags: ["Mayores", "Familia", "Accesibilidad"],
    image: "/projects/abueloos-banner.png",
    imageAlt:
      "AbueloOS en un Android con botones grandes y las caras de la familia, junto a la app de la familia en un iPhone, con datos de ejemplo",
    imageWidth: 1280,
    imageHeight: 640,
    icon: "/projects/abueloos-icon.png",
    visual: "abueloos",
  },
  {
    slug: "header-replay",
    name: "header-replay",
    shortName: "header-replay",
    eyebrow: "SEGURIDAD SIN SUSTOS",
    headline: "Prueba tus cabeceras antes de romper producción.",
    description:
      "Simula CSP y otras cabeceras en Chromium, compara el antes y el después, y detecta scripts, estilos o peticiones rotas antes de desplegar. CLI, MCP y GitHub Action.",
    repository: "https://github.com/htsecurity/header-replay",
    release: "https://github.com/htsecurity/header-replay/releases/latest",
    language: "Python",
    license: "MIT",
    fallbackStars: 0,
    fallbackForks: 0,
    platform: "CLI · MCP · GitHub Action",
    tags: ["Playwright", "CSP", "Web Security"],
    image: "/projects/header-replay-report.png",
    imageAlt:
      "Informe de header-replay con capturas del antes y el después",
    imageWidth: 1200,
    imageHeight: 825,
    icon: "/projects/header-replay-icon.png",
    visual: "headerreplay",
  },
  {
    slug: "llm-web-guard",
    name: "llm-web-guard",
    shortName: "llm-web-guard",
    eyebrow: "SEGURIDAD PARA APPS CON IA",
    headline: "Tu app usa IA. Que no sea tu talón de Aquiles.",
    description:
      "CLI, GitHub Action y MCP para apps con IA: claves expuestas, prompts manipulables, salidas hacia eval/shell/URLs y herramientas con shell o SQL. Baseline, supresiones y revisión con Ollama o OpenRouter.",
    repository: "https://github.com/htsecurity/llm-web-guard",
    release: "https://github.com/htsecurity/llm-web-guard/releases/latest",
    language: "Python",
    license: "MIT",
    fallbackStars: 0,
    fallbackForks: 0,
    platform: "CLI · MCP · GitHub Action",
    tags: ["MCP", "OWASP LLM", "AI Security"],
    image: "/projects/llm-web-guard-terminal.png",
    imageAlt:
      "llm-web-guard mostrando hallazgos y una revisión con Ollama",
    imageWidth: 1200,
    imageHeight: 825,
    icon: "/projects/llm-web-guard-icon.png",
    visual: "llmguard",
  },
  {
    slug: "ipp-doctor",
    name: "ipp-doctor",
    shortName: "ipp-doctor",
    eyebrow: "IMPRESIÓN SIN MISTERIOS",
    headline: "Tu impresora no imprime. Averigua por qué.",
    description:
      "Diagnóstico IPP de solo lectura para Linux y macOS. Revisa DNS, conexión, formatos driverless, cola y consumibles, y te explica el siguiente paso. Sin root.",
    repository: "https://github.com/htsecurity/ipp-doctor",
    release: "https://github.com/htsecurity/ipp-doctor/releases/latest",
    language: "Python",
    license: "MIT",
    fallbackStars: 0,
    fallbackForks: 0,
    platform: "Linux · macOS",
    tags: ["Python", "CUPS", "IPP"],
    image: "/projects/ipp-doctor-terminal.png",
    imageAlt:
      "Salida de ipp-doctor con un diagnóstico IPP correcto y recomendaciones",
    imageWidth: 1200,
    imageHeight: 825,
    icon: "/projects/ipp-doctor-icon.png",
    visual: "ippdoctor",
  },
  {
    slug: "cups-support-bundle",
    name: "cups-support-bundle",
    shortName: "Support Bundle",
    eyebrow: "SOPORTE SIN EXPONERTE",
    headline: "Un informe de CUPS. Sin datos de más.",
    description:
      "Recopila diagnóstico de CUPS en un archivo comprimido y sustituye IPs, hostnames, credenciales y otros datos privados antes de compartirlo.",
    repository: "https://github.com/htsecurity/cups-support-bundle",
    release: "https://github.com/htsecurity/cups-support-bundle/releases/latest",
    language: "Python",
    license: "MIT",
    fallbackStars: 0,
    fallbackForks: 0,
    platform: "Linux · macOS",
    tags: ["Python", "CUPS", "Privacidad"],
    image: "/projects/cups-support-bundle-terminal.png",
    imageAlt:
      "Terminal creando un archivo de soporte de CUPS saneado",
    imageWidth: 1200,
    imageHeight: 825,
    icon: "/projects/cups-support-bundle-icon.png",
    visual: "cupsbundle",
  },
  {
    slug: "sbtfix",
    name: "sbtfix",
    shortName: "sbtfix",
    eyebrow: "SONIDO SIN ATADURAS",
    headline: "Tus Sony, por fin entendidos con tu Mac.",
    description:
      "Cambia entre cancelación y modo ambiente, ajusta el sonido y consulta la batería desde la barra de menús. Sin móvil y sin procesos en segundo plano.",
    repository: "https://github.com/htsecurity/sbtfix",
    release: "https://github.com/htsecurity/sbtfix/releases/latest",
    language: "Swift",
    license: "MIT",
    fallbackStars: 10,
    fallbackForks: 4,
    platform: "macOS 14+",
    tags: ["SwiftUI", "Bluetooth", "Menu bar"],
    image: "/projects/sbtfix-panel.png",
    imageAlt:
      "Panel de sbtfix controlando el modo ambiente de unos auriculares Sony",
    imageWidth: 600,
    imageHeight: 666,
    visual: "sbtfix",
  },
  {
    slug: "macvibe",
    name: "macvibe",
    shortName: "MacVibe",
    eyebrow: "AGENTES QUE NO SE DUERMEN",
    headline: "Cierra la tapa. Ellos siguen trabajando.",
    description:
      "Mantiene tu MacBook despierto con la tapa cerrada mientras tus agentes de IA trabajan, con protección de batería, temperatura y apagado automático.",
    repository: "https://github.com/htsecurity/macvibe",
    release: "https://github.com/htsecurity/macvibe/releases/latest",
    language: "Shell",
    license: "MIT",
    fallbackStars: 2,
    fallbackForks: 0,
    platform: "macOS 26+",
    tags: ["Liquid Glass", "CLI", "AI agents"],
    image: "/projects/macvibe-panel.png",
    imageAlt:
      "Panel de MacVibe mostrando dos agentes trabajando y el estado de la batería",
    imageWidth: 904,
    imageHeight: 1438,
    icon: "/projects/macvibe-icon.png",
    visual: "macvibe",
  },
  {
    slug: "HTransferPS5",
    name: "HTransferPS5",
    shortName: "HTransfer",
    eyebrow: "COPIAS CON PRUEBAS",
    headline: "Tus partidas de PS5, a salvo y verificadas.",
    description:
      "Importa descargas de GarlicTransfer, conserva varias versiones, comprueba cada archivo con SHA-256 y exporta una copia cuando la necesites.",
    repository: "https://github.com/htsecurity/HTransferPS5",
    release: "https://github.com/htsecurity/HTransferPS5/releases/latest",
    language: "JavaScript",
    license: "GPL-3.0",
    fallbackStars: 0,
    fallbackForks: 0,
    platform: "macOS · Windows · Linux",
    tags: ["Electron", "SHA-256", "Local first"],
    image: "/projects/htransfer-home.png",
    imageAlt:
      "Biblioteca de HTransferPS5 con una copia de seguridad de demostración",
    imageWidth: 1440,
    imageHeight: 900,
    icon: "/projects/htransfer-icon.png",
    visual: "htransfer",
  },
  {
    slug: "GTA-VI-Save-Lab",
    name: "GTA-VI-Save-Lab",
    shortName: "Save Lab",
    eyebrow: "EXPERIMENTA SIN MIEDO",
    headline: "Tu partida. Tus reglas. El original intacto.",
    description:
      "Edita dinero, personajes, estadísticas y partes del 100% en partidas descifradas de GTA VI. Cada cambio se guarda en una copia nueva y se verifica.",
    repository: "https://github.com/htsecurity/GTA-VI-Save-Lab",
    release: "https://github.com/htsecurity/GTA-VI-Save-Lab/releases/latest",
    language: "Python",
    license: "GPL-3.0",
    fallbackStars: 2,
    fallbackForks: 0,
    platform: "macOS · Windows · Linux",
    tags: ["Python", "Desktop", "Story mode"],
    image: "/projects/save-lab-overview.png",
    imageAlt:
      "Vista general de GTA VI Save Lab con datos ficticios de una partida",
    imageWidth: 2560,
    imageHeight: 1600,
    icon: "/projects/save-lab-icon.png",
    visual: "savelab",
  },
];

type ProjectCopy = Pick<
  Project,
  "eyebrow" | "headline" | "description" | "imageAlt"
> &
  Partial<Pick<Project, "tags" | "platform">>;

const englishCopy: Record<string, ProjectCopy> = {
  freevibe: {
    eyebrow: "EVERY FREE AI, ONE PROGRAM",
    headline: "Every free AI for coding, in one program.",
    description:
      "A coding agent for your terminal, like Claude Code, that starts on free AI (Gemini, Groq, NVIDIA, Kilo, OpenRouter or the one on your computer) and uses paid models only when you say so. It edits files and runs commands with your approval, switches AI when a limit runs out and shows what you spend. Start with Kilo without a key.",
    imageAlt:
      "freevibe local dashboard answering with a free model and naming the provider that replied",
    platform: "CLI · Coding agent · 10 AI sources",
    tags: ["Free AI", "Coding agent", "Vibecoding"],
  },
  "movil-abuelos": {
    eyebrow: "FAMILY, ONE TAP AWAY",
    headline: "A phone your grandparents can actually use.",
    description:
      "Android with huge picture buttons and the family's faces on top. The family looks after it remotely from their own app, on iPhone or Android. Free and open source (MIT).",
    imageAlt:
      "AbueloOS on an Android phone with big buttons and family faces, next to the family app on an iPhone, with sample data",
    platform: "Android 9+ · Family app · iOS and Android",
    tags: ["Seniors", "Family", "Accessibility"],
  },
  "header-replay": {
    eyebrow: "SECURITY WITHOUT SURPRISES",
    headline: "Test your headers before you break production.",
    description:
      "Simulates CSP and other headers in Chromium, compares before and after, and catches broken scripts, styles or requests before you deploy. CLI, MCP and GitHub Action.",
    imageAlt: "header-replay report with before-and-after screenshots",
  },
  "llm-web-guard": {
    eyebrow: "SECURITY FOR AI APPS",
    headline: "Your app uses AI. Don't let it be your Achilles' heel.",
    description:
      "CLI, GitHub Action and MCP for AI apps: exposed keys, prompt injection paths, output flowing into eval/shell/URLs, and tools with shell or SQL access. Baselines, suppressions and review with Ollama or OpenRouter.",
    imageAlt: "llm-web-guard showing findings and an Ollama review",
  },
  "ipp-doctor": {
    eyebrow: "PRINTING WITHOUT MYSTERIES",
    headline: "Your printer won't print. Find out why.",
    description:
      "Read-only IPP diagnostics for Linux and macOS. Checks DNS, connectivity, driverless formats, queue and supplies, then explains the next step. No root.",
    imageAlt:
      "ipp-doctor output with a successful IPP diagnosis and recommendations",
  },
  "cups-support-bundle": {
    eyebrow: "SUPPORT WITHOUT OVERSHARING",
    headline: "A CUPS report. Without the extra data.",
    description:
      "Collects CUPS diagnostics into an archive and redacts IPs, hostnames, credentials and other private data before you share it.",
    imageAlt: "Terminal creating a sanitized CUPS support bundle",
    tags: ["Python", "CUPS", "Privacy"],
  },
  sbtfix: {
    eyebrow: "SOUND WITHOUT TETHERS",
    headline: "Your Sony gear, finally in sync with your Mac.",
    description:
      "Switch between noise cancelling and ambient mode, tune the sound and check battery from the menu bar. No phone and no background processes.",
    imageAlt: "sbtfix panel controlling ambient mode on Sony headphones",
  },
  macvibe: {
    eyebrow: "AGENTS THAT DON'T SLEEP",
    headline: "Close the lid. They keep working.",
    description:
      "Keeps your MacBook awake with the lid closed while your AI agents work, with battery protection, temperature limits and automatic shutdown.",
    imageAlt: "MacVibe panel showing two agents working and battery status",
  },
  HTransferPS5: {
    eyebrow: "BACKUPS WITH PROOF",
    headline: "Your PS5 saves, safe and verified.",
    description:
      "Imports GarlicTransfer downloads, keeps multiple versions, verifies every file with SHA-256 and exports a copy whenever you need it.",
    imageAlt: "HTransferPS5 library with a demo save backup",
  },
  "GTA-VI-Save-Lab": {
    eyebrow: "EXPERIMENT WITHOUT FEAR",
    headline: "Your save. Your rules. The original untouched.",
    description:
      "Edit money, characters, stats and completion progress in decrypted GTA VI saves. Every change is written to a new copy and verified.",
    imageAlt: "GTA VI Save Lab overview with fictional save data",
  },
};

function localize(project: CuratedProject, locale: Locale): CuratedProject {
  if (locale === "es") return project;
  const copy = englishCopy[project.slug];
  return copy ? { ...project, ...copy } : project;
}

function toProject(project: CuratedProject): Project {
  const { fallbackStars, fallbackForks, ...rest } = project;
  return {
    ...rest,
    stars: fallbackStars,
    forks: fallbackForks,
  };
}

export function mergeRepositories(
  repositories: Repository[],
  locale: Locale = "es",
): Project[] {
  return curatedProjects.map((original) => {
    const project = localize(original, locale);
    const live = repositories.find(
      (repository) =>
        repository.name.toLowerCase() === project.slug.toLowerCase() &&
        !repository.fork,
    );

    if (!live) return toProject(project);

    return {
      ...toProject(project),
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

export const fallbackProjects = curatedProjects.map(toProject);

export function getFallbackProjects(locale: Locale): Project[] {
  return curatedProjects.map((project) => toProject(localize(project, locale)));
}

export async function getProjects(
  locale: Locale = "es",
): Promise<Project[]> {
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
