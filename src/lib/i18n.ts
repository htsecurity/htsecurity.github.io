import type { ActionKind, Category } from "./projects";

export type Locale = "es" | "en";

type Step = {
  screen: "home" | "call" | "incoming-call" | "family-medicines" | "family-buttons";
  /** Whose phone the screenshot comes from. */
  phone: "theirs" | "yours";
  title: string;
  text: string;
  alt: string;
};

type Principle = { title: string; text: string };

export type Dictionary = {
  brand: { homeAria: string };
  header: {
    mainNav: string;
    nav: { apps: string; abueloos: string; freevibe: string; tools: string };
    viewProfile: string;
    switchShort: string;
    switchAria: string;
    switchHref: string;
    switchLang: Locale;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    intro: string;
    hintKeyboard: string;
    hintTouch: string;
    seeAll: string;
    keyboardLabel: string;
    spacebar: string;
    sound: string;
    soundAria: string;
    shortcuts: string;
    shortcutsAria: string;
    on: string;
    off: string;
    code: string;
    more: (name: string) => string;
    announce: (name: string, tagline: string) => string;
  };
  actions: Record<ActionKind, string>;
  stars: (count: number) => string;
  abueloos: {
    title: string;
    intro: string;
    chips: string[];
    video: string;
    installTutorial: string;
    site: string;
    code: string;
    phones: Record<Step["phone"], string>;
    steps: Step[];
    screenshotsNote: string;
    waitlistLead: string;
    waitlist: string;
  };
  freevibe: {
    title: string;
    intro: string;
    commandLead: string;
    copy: string;
    copied: string;
    copyAria: string;
    copyFailed: string;
    requirement: string;
    facts: Principle[];
    quickStart: string;
    tutorial: string;
    promo: string;
    release: string;
    feedback: string;
    code: string;
    demoAlt: string;
  };
  tools: {
    title: string;
    intro: (count: number) => string;
    filtersLabel: string;
    filters: Record<"all" | Category, string>;
    showing: (count: number) => string;
    allRepos: string;
    openOnGitHub: (name: string) => string;
  };
  principles: { title: string; items: Principle[] };
  footer: {
    title: string;
    text: string;
    keyLabel: string;
    github: string;
    youtube: string;
    x: string;
    switchLabel: string;
    copyright: (year: number) => string;
    backToTop: string;
  };
};

const es: Dictionary = {
  brand: { homeAria: "htsecurity, volver al inicio" },
  header: {
    mainNav: "Navegación principal",
    nav: { apps: "Apps", abueloos: "AbueloOS", freevibe: "freevibe", tools: "Herramientas" },
    viewProfile: "Ver perfil en GitHub",
    switchShort: "EN",
    switchAria: "Switch to English",
    switchHref: "/en/",
    switchLang: "en",
  },
  hero: {
    titleLine1: "Pequeñas apps.",
    titleLine2: "Grandes superpoderes.",
    intro:
      "Apps gratis y de código abierto para tu familia, tu Mac, tu PS5 y tu terminal. Este teclado está hecho con ellas: cada tecla con icono abre una.",
    hintKeyboard: "Escribe una letra con tu teclado, por ejemplo",
    hintTouch: "Toca una tecla para ver su app.",
    seeAll: "Ver la lista completa",
    keyboardLabel: "Teclado de apps. Cada tecla con icono abre un proyecto.",
    spacebar: "htsecurity",
    sound: "Sonido",
    soundAria: "Sonido de las teclas",
    shortcuts: "Atajos",
    shortcutsAria: "Abrir apps con una letra del teclado",
    on: "sí",
    off: "no",
    code: "Código",
    more: (name) => `Conocer ${name}`,
    announce: (name, tagline) => `${name}. ${tagline}`,
  },
  actions: { video: "Ver el vídeo", install: "Instalar", download: "Descargar" },
  stars: (count) => (count === 1 ? "1 estrella" : `${count} estrellas`),
  abueloos: {
    title: "Un móvil que tus abuelos sí saben usar.",
    intro:
      "AbueloOS convierte un Android normal en un teléfono con botones enormes, las caras de la familia arriba y nada que se pueda romper o desconfigurar. Desde tu móvil ves cómo está y le cambias lo que haga falta.",
    chips: ["Gratis", "Licencia MIT", "Android 9 o superior"],
    video: "Ver el vídeo (1:11)",
    installTutorial: "Mira cómo se instala (5:39)",
    site: "Web y lista de espera",
    code: "Código en GitHub",
    phones: { theirs: "En su móvil", yours: "En el tuyo" },
    steps: [
      {
        screen: "home",
        phone: "theirs",
        title: "Botones enormes, con dibujos.",
        text: "La hora y el día bien grandes, las caras de la familia arriba y seis botones: Llamar, Fotos, Preguntar, Radio, Cámara y Más cosas. Un botón solo responde si se aprieta de verdad, así que un roce no abre nada.",
        alt: "Pantalla de inicio de AbueloOS: la hora y el día, las caras de Paco, Pilar y Manolo y los botones Llamar, Fotos, Preguntar, Radio, Cámara y Más cosas",
      },
      {
        screen: "call",
        phone: "theirs",
        title: "Llamar es tocar una cara.",
        text: "Cada persona sale con su foto, su nombre y quién es, en letra gigante. Un toque en Llamar y ya está; para cualquier otro número, Marcar un número.",
        alt: "Pantalla Llamar con Paco (hijo), Pilar (hija) y Manolo (hermano), cada uno con su foto y un botón verde Llamar, y debajo Marcar un número y Volver al inicio",
      },
      {
        screen: "incoming-call",
        phone: "theirs",
        title: "Cuando le llaman, sabe quién es.",
        text: "Salen la cara y el nombre de quien llama, con dos botones que no tienen pérdida, y contesta en manos libres. Si llama alguien marcado como «descolgar solo», lo anuncia en voz alta y descuelga.",
        alt: "Llamada entrante de Pilar, su hija, con su foto y los botones Contestar, en verde, y No contestar, en rojo",
      },
      {
        screen: "family-medicines",
        phone: "yours",
        title: "Las medicinas, a su hora.",
        text: "En AbueloOS Familia, para iPhone o Android, apuntas sus pastillas y a qué hora. A esa hora su móvil le avisa a pantalla completa, con un botón para decir que ya se la ha tomado y otro para que le vuelva a avisar en 15 minutos.",
        alt: "AbueloOS Familia en Android, con datos de ejemplo y sin nube: dos avisos al día para Manolo, la pastilla del colesterol a las 08:00 y la de la tensión a las 20:00, y arriba la batería de cada familiar",
      },
      {
        screen: "family-buttons",
        phone: "yours",
        title: "Y le cambias lo que haga falta.",
        text: "Contactos, medicinas y los botones de su pantalla, con vista previa en directo. Los cambios llegan a su móvil en la siguiente sincronización, cada 3 minutos.",
        alt: "AbueloOS Familia en iPhone: vista previa de la pantalla de inicio de Manolo con Llamar, WhatsApp, Fotos, Preguntar, Radio y Más cosas",
      },
    ],
    screenshotsNote: "Capturas reales con datos de ejemplo.",
    waitlistLead: "¿Prefieres recibirlo ya preparado?",
    waitlist: "Apúntate a la lista de espera",
  },
  freevibe: {
    title: "Programa con IA gratis, desde tu terminal.",
    intro:
      "freevibe es un agente de programación como Claude Code: lee tu proyecto, edita archivos y ejecuta comandos. Empieza con modelos gratis, sin cuenta, sin clave y sin tarjeta.",
    commandLead: "Pruébalo en la carpeta de tu proyecto:",
    copy: "Copiar",
    copied: "Copiado",
    copyAria: "Copiar el comando",
    copyFailed: "No se ha podido copiar. Selecciona el comando y cópialo a mano.",
    requirement: "Necesitas Node.js 22 o superior. La versión 0.3.3 es preliminar.",
    facts: [
      {
        title: "Gratis desde el primer minuto",
        text: "Los modelos gratis de Kilo responden sin cuenta y sin clave.",
      },
      {
        title: "Nunca se queda sin IA",
        text: "Cuando una IA gratis llega a su límite, responde la siguiente y ves cuál. Antes de pasar a un modelo de pago, te pregunta.",
      },
      {
        title: "Te pregunta antes de actuar",
        text: "Los cambios en archivos y los comandos esperan a que des el visto bueno.",
      },
    ],
    quickStart: "Guía rápida",
    tutorial: "Mira el tutorial (3:58)",
    promo: "Vídeo de la v0.3 (56 s)",
    release: "Versión 0.3.3",
    feedback: "Dar tu opinión",
    code: "Código en GitHub",
    demoAlt:
      "Grabación real de freevibe con un modelo gratis: se le pide arreglar el total de una factura, lee el código, ejecuta los tests que fallan, pide permiso antes de cambiar una línea y los 4 tests pasan",
  },
  tools: {
    title: "Todas las apps.",
    intro: (count) =>
      `${count} proyectos, cada uno con su código, sus versiones y sus instrucciones. La letra de cada uno es su tecla de arriba.`,
    filtersLabel: "Filtrar por tema",
    filters: {
      all: "Todas",
      family: "Familia",
      ai: "IA y desarrollo",
      security: "Seguridad",
      desktop: "Mac y escritorio",
      ps5: "PS5",
      printing: "Impresoras",
    },
    showing: (count) => (count === 1 ? "Se muestra 1 app" : `Se muestran ${count} apps`),
    allRepos: "Ver todos los repositorios",
    openOnGitHub: (name) => `Abrir ${name} en GitHub`,
  },
  principles: {
    title: "Cómo trabajo.",
    items: [
      { title: "Local por defecto", text: "Tus archivos y tus decisiones se quedan en tu equipo." },
      { title: "Abierto para revisar", text: "Código público, licencias claras y versiones fáciles de encontrar." },
      { title: "Nativo cuando importa", text: "Interfaces ligeras que encajan en tu sistema, sin procesos innecesarios." },
      { title: "Un problema real cada una", text: "Si una herramienta no resuelve un problema real, no se construye." },
    ],
  },
  footer: {
    title: "¿Te resulta útil?",
    text: "Deja una estrella, abre un issue o cuenta qué echas en falta. Todo está en GitHub.",
    keyLabel: "Ir al perfil de htsecurity en GitHub",
    github: "GitHub",
    youtube: "YouTube",
    x: "@htsecuritydev",
    switchLabel: "English",
    copyright: (year) => `© ${year} htsecurity. Cada proyecto lleva su licencia (MIT o GPL-3.0).`,
    backToTop: "Volver arriba",
  },
};

const en: Dictionary = {
  brand: { homeAria: "htsecurity, back to top" },
  header: {
    mainNav: "Main navigation",
    nav: { apps: "Apps", abueloos: "AbueloOS", freevibe: "freevibe", tools: "Tools" },
    viewProfile: "View GitHub profile",
    switchShort: "ES",
    switchAria: "Cambiar a español",
    switchHref: "/",
    switchLang: "es",
  },
  hero: {
    titleLine1: "Small apps.",
    titleLine2: "Big superpowers.",
    intro:
      "Free, open-source apps for your family, your Mac, your PS5 and your terminal. This keyboard is made of them: every key with an icon opens one.",
    hintKeyboard: "Type a letter on your keyboard, for example",
    hintTouch: "Tap a key to see its app.",
    seeAll: "See the full list",
    keyboardLabel: "App keyboard. Every key with an icon opens a project.",
    spacebar: "htsecurity",
    sound: "Sound",
    soundAria: "Key sounds",
    shortcuts: "Shortcuts",
    shortcutsAria: "Open apps with a single letter key",
    on: "on",
    off: "off",
    code: "Code",
    more: (name) => `More about ${name}`,
    announce: (name, tagline) => `${name}. ${tagline}`,
  },
  actions: { video: "Watch the video", install: "Install", download: "Download" },
  stars: (count) => (count === 1 ? "1 star" : `${count} stars`),
  abueloos: {
    title: "A phone your grandparents can actually use.",
    intro:
      "AbueloOS turns a regular Android phone into one with huge buttons, the family's faces at the top and nothing to break or change by accident. From your own phone you see how they're doing and change what they need.",
    chips: ["Free", "MIT licence", "Android 9 or later"],
    video: "Watch the video (1:11)",
    installTutorial: "Watch how to install it, in Spanish (5:39)",
    site: "Website and waitlist",
    code: "Code on GitHub",
    phones: { theirs: "On their phone", yours: "On yours" },
    steps: [
      {
        screen: "home",
        phone: "theirs",
        title: "Huge buttons, with pictures.",
        text: "The time and day in big letters, the family's faces at the top and six buttons: Call, Photos, Ask, Radio, Camera and More. A button only responds to a real press, so a brush of the finger opens nothing.",
        alt: "AbueloOS home screen: the time and day, the faces of Paco, Pilar and Manolo, and the Call, Photos, Ask, Radio, Camera and More buttons",
      },
      {
        screen: "call",
        phone: "theirs",
        title: "Calling is tapping a face.",
        text: "Each person has their photo, their name and who they are, in giant letters. One tap on Call and that's it; for any other number, Dial a number.",
        alt: "The Call screen with Paco (son), Pilar (daughter) and Manolo (brother), each with their photo and a green Call button, and below them Dial a number and Back to home",
      },
      {
        screen: "incoming-call",
        phone: "theirs",
        title: "When someone calls, they know who it is.",
        text: "The caller's face and name fill the screen, with two buttons you can't miss, and it answers on speaker. When someone marked as “auto-answer” calls, it says who it is out loud and picks up.",
        alt: "Incoming call from Pilar, their daughter, with her photo and the buttons Answer, in green, and Don't answer, in red",
      },
      {
        screen: "family-medicines",
        phone: "yours",
        title: "Medicines, right on time.",
        text: "In AbueloOS Family, for iPhone or Android, you add their pills and when to take them. At that time their phone shows a full-screen reminder, with one button to say they've taken it and another to remind them again in 15 minutes.",
        alt: "AbueloOS Family on Android with sample data and no cloud: two reminders a day for Manolo, the cholesterol pill at 08:00 and the blood-pressure pill at 20:00, with each relative's battery at the top",
      },
      {
        screen: "family-buttons",
        phone: "yours",
        title: "And change whatever they need.",
        text: "Contacts, medicines and the buttons on their screen, with a live preview. Changes reach their phone at the next sync, every 3 minutes.",
        alt: "AbueloOS Family on iPhone: a preview of Manolo's home screen with Call, WhatsApp, Photos, Ask, Radio and More",
      },
    ],
    screenshotsNote: "Real screenshots with sample data. The app is in Spanish.",
    waitlistLead: "Would you rather get it ready to use?",
    waitlist: "Join the waitlist",
  },
  freevibe: {
    title: "Code with free AI, right from your terminal.",
    intro:
      "freevibe is a coding agent like Claude Code: it reads your project, edits files and runs commands. It starts on free models, with no account, no key and no card.",
    commandLead: "Try it in your project folder:",
    copy: "Copy",
    copied: "Copied",
    copyAria: "Copy the command",
    copyFailed: "Couldn't copy. Select the command and copy it by hand.",
    requirement: "Needs Node.js 22 or newer. Version 0.3.3 is a preview.",
    facts: [
      {
        title: "Free from the first minute",
        text: "Kilo's free models answer with no account and no key.",
      },
      {
        title: "Never stuck on a limit",
        text: "When one free AI runs out, the next one answers and you see which. It asks before it ever switches to a paid model.",
      },
      {
        title: "Asks before it acts",
        text: "File edits and commands wait for your OK.",
      },
    ],
    quickStart: "Quick start",
    tutorial: "Watch the tutorial (3:58)",
    promo: "The v0.3 video (56 s)",
    release: "Version 0.3.3",
    feedback: "Share feedback",
    code: "Code on GitHub",
    demoAlt:
      "A real freevibe session on a free model: asked to fix a wrong invoice total, it reads the code, runs the failing tests, asks before changing one line, and all 4 tests pass",
  },
  tools: {
    title: "Every app.",
    intro: (count) =>
      `${count} projects, each with its code, releases and setup steps. Each one's letter is its key above.`,
    filtersLabel: "Filter by topic",
    filters: {
      all: "All",
      family: "Family",
      ai: "AI and dev",
      security: "Security",
      desktop: "Mac and desktop",
      ps5: "PS5",
      printing: "Printers",
    },
    showing: (count) => (count === 1 ? "Showing 1 app" : `Showing ${count} apps`),
    allRepos: "View all repositories",
    openOnGitHub: (name) => `Open ${name} on GitHub`,
  },
  principles: {
    title: "How I build.",
    items: [
      { title: "Local by default", text: "Your files and decisions stay on your machine." },
      { title: "Open to inspect", text: "Public code, clear licences and releases that are easy to find." },
      { title: "Native when it matters", text: "Lightweight interfaces that fit your system, with no needless background processes." },
      { title: "One real problem each", text: "If a tool doesn't solve a real problem, it doesn't get built." },
    ],
  },
  footer: {
    title: "Find it useful?",
    text: "Leave a star, open an issue or say what you're missing. It's all on GitHub.",
    keyLabel: "Go to the htsecurity profile on GitHub",
    github: "GitHub",
    youtube: "YouTube",
    x: "@htsecuritydev",
    switchLabel: "Español",
    copyright: (year) => `© ${year} htsecurity. Each project carries its own licence (MIT or GPL-3.0).`,
    backToTop: "Back to top",
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
