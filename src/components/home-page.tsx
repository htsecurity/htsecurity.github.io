import { AbueloosStory } from "@/components/abueloos-story";
import { FreevibeSection } from "@/components/freevibe-section";
import { KeyboardHero } from "@/components/keyboard-hero";
import { Principles } from "@/components/principles";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toolbox } from "@/components/toolbox";
import type { Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";

export async function HomePage({ locale }: { locale: Locale }) {
  const projects = await getProjects(locale);
  const abueloos = projects.find((project) => project.slug === "movil-abuelos");
  const freevibe = projects.find((project) => project.slug === "freevibe");

  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <KeyboardHero projects={projects} locale={locale} />
        {abueloos && <AbueloosStory project={abueloos} locale={locale} />}
        {freevibe && <FreevibeSection project={freevibe} locale={locale} />}
        <Toolbox projects={projects} locale={locale} />
        <Principles locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
