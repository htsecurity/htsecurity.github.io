export type Locale = "es" | "en";

const es = {
  brand: {
    homeAria: "htsecurity, volver al inicio",
  },
  header: {
    projects: "Proyectos",
    philosophy: "Filosofía",
    contact: "Contacto",
    mainNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    viewProfile: "Ver perfil en GitHub",
    tagline: "Open source · Hecho con intención",
    switchTo: "English",
    switchShort: "EN",
    switchAria: "Switch to English",
    switchHref: "/en/",
  },
  hero: {
    badge: (count: number) => `${count} proyectos · Código abierto`,
    titleLine1: "Pequeñas apps.",
    titleLine2: "Grandes superpoderes.",
    intro:
      "Herramientas nativas y abiertas para macOS, PS5 y desarrolladores. Diseñadas para resolver problemas reales. Sin suscripciones, sin telemetría y sin humo.",
    explore: "Explorar proyectos",
    github: "Ver en GitHub",
    ownProjects: "Proyectos propios",
    stars: "GitHub stars",
    philosophy: "Filosofía",
    localFirst: "Local.first",
    stageAlt:
      "Composición con capturas reales de HTransferPS5, sbtfix y MacVibe",
    verified: "SHA-256 verified",
    onDevice: "Todo en tu equipo",
    openSource: "Open source",
    scroll: "Scroll para descubrir",
    platforms: "macOS · Windows · Linux",
    designed: "Diseñado para ser útil",
  },
  projects: {
    eyebrow: "Proyectos seleccionados",
    titleLine1: "Hechas para resolver",
    titleLine2: "algo real.",
    intro: (count: number) =>
      `${count} herramientas nacidas de una necesidad concreta. Cada una enlaza con su código, sus releases y sus instrucciones.`,
    allRepos: "Ver todos los repositorios",
  },
  card: {
    openOnGitHub: (name: string) => `Abrir ${name} en GitHub`,
    stars: "Estrellas",
    forks: "Forks",
    download: "Descargar",
    install: "Instalar",
    video: "Ver el vídeo",
  },
  philosophy: {
    eyebrow: "Manifiesto",
    titleLine1: "Menos ruido.",
    titleLine2: "Más herramientas.",
    intro:
      "El software debería darte más control, no quitártelo. Por eso cada proyecto empieza con una pregunta sencilla: ¿cómo hacerlo útil, comprensible y seguro?",
    principles: [
      {
        title: "Local por defecto",
        description:
          "Tus archivos y tus decisiones se quedan en tu equipo. La nube puede ser una opción, nunca un peaje obligatorio.",
      },
      {
        title: "Nativo cuando importa",
        description:
          "Interfaces ligeras e integradas con el sistema. La tecnología está al servicio de la herramienta, no al revés.",
      },
      {
        title: "Abierto para inspeccionar",
        description:
          "Código público, licencias claras y releases que puedes examinar antes de ejecutar nada en tu equipo.",
      },
    ],
    codePurpose: "Código con propósito",
  },
  footer: {
    eyebrow: "El código está ahí",
    titleLine1: "¿Te resulta útil?",
    titleLine2: "Pásate por GitHub.",
    intro:
      "Descarga una release, abre una issue o deja una estrella. Cada gesto ayuda a que estas herramientas lleguen más lejos.",
    cta: "Explorar @htsecurity",
    madeWith: "Hecho con intención",
    andOpenSource: "y código abierto",
    backToTop: "Volver arriba",
  },
  marquee: [
    "SWIFTUI",
    "PYTHON",
    "ELECTRON",
    "BLUETOOTH",
    "LIQUID GLASS",
    "SHA-256",
    "CÓDIGO ABIERTO",
    "LOCAL FIRST",
  ],
};

export type Dictionary = typeof es;

const en: Dictionary = {
  brand: {
    homeAria: "htsecurity, back to home",
  },
  header: {
    projects: "Projects",
    philosophy: "Philosophy",
    contact: "Contact",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    viewProfile: "View GitHub profile",
    tagline: "Open source · Made with intent",
    switchTo: "Español",
    switchShort: "ES",
    switchAria: "Cambiar a español",
    switchHref: "/",
  },
  hero: {
    badge: (count: number) => `${count} projects · Open source`,
    titleLine1: "Small apps.",
    titleLine2: "Big superpowers.",
    intro:
      "Native, open tools for macOS, PS5 and developers. Built to solve real problems. No subscriptions, no telemetry, no nonsense.",
    explore: "Explore projects",
    github: "View on GitHub",
    ownProjects: "Original projects",
    stars: "GitHub stars",
    philosophy: "Philosophy",
    localFirst: "Local.first",
    stageAlt:
      "Composition with real screenshots of HTransferPS5, sbtfix and MacVibe",
    verified: "SHA-256 verified",
    onDevice: "All on your device",
    openSource: "Open source",
    scroll: "Scroll to discover",
    platforms: "macOS · Windows · Linux",
    designed: "Designed to be useful",
  },
  projects: {
    eyebrow: "Selected projects",
    titleLine1: "Built to solve",
    titleLine2: "real problems.",
    intro: (count: number) =>
      `${count} tools born from a concrete need. Each one links to its code, releases and setup instructions.`,
    allRepos: "View all repositories",
  },
  card: {
    openOnGitHub: (name: string) => `Open ${name} on GitHub`,
    stars: "Stars",
    forks: "Forks",
    download: "Download",
    install: "Install",
    video: "Watch the video",
  },
  philosophy: {
    eyebrow: "Manifesto",
    titleLine1: "Less noise.",
    titleLine2: "More tools.",
    intro:
      "Software should give you more control, not take it away. That's why every project starts with a simple question: how do we make it useful, understandable and safe?",
    principles: [
      {
        title: "Local by default",
        description:
          "Your files and decisions stay on your machine. The cloud can be an option, never a mandatory toll.",
      },
      {
        title: "Native when it matters",
        description:
          "Lightweight interfaces that feel at home on your OS. Technology serves the tool, not the other way around.",
      },
      {
        title: "Open to inspect",
        description:
          "Public code, clear licenses and releases you can inspect before running anything on your machine.",
      },
    ],
    codePurpose: "Code with a purpose",
  },
  footer: {
    eyebrow: "The code is right there",
    titleLine1: "Find it useful?",
    titleLine2: "Come say hi on GitHub.",
    intro:
      "Download a release, open an issue or leave a star. Every bit helps these tools reach further.",
    cta: "Explore @htsecurity",
    madeWith: "Made with intent",
    andOpenSource: "and open source",
    backToTop: "Back to top",
  },
  marquee: [
    "SWIFTUI",
    "PYTHON",
    "ELECTRON",
    "BLUETOOTH",
    "LIQUID GLASS",
    "SHA-256",
    "OPEN SOURCE",
    "LOCAL FIRST",
  ],
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}