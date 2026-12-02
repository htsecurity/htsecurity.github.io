import { Hero } from "@/components/hero";
import { Philosophy } from "@/components/philosophy";
import { ProjectsSection } from "@/components/projects-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TechMarquee } from "@/components/tech-marquee";
import { getProjects } from "@/lib/projects";

export default async function Home() {
  const projects = await getProjects("es");
  const totalStars = projects.reduce((total, project) => total + project.stars, 0);

  return (
    <>
      <ScrollProgress />
      <div aria-hidden="true" className="noise" />
      <SiteHeader locale="es" />
      <main>
        <Hero projectCount={projects.length} totalStars={totalStars} locale="es" />
        <TechMarquee locale="es" />
        <ProjectsSection projects={projects} locale="es" />
        <Philosophy locale="es" />
      </main>
      <SiteFooter locale="es" />
    </>
  );
}