import { Hero } from "@/components/hero";
import { Philosophy } from "@/components/philosophy";
import { ProjectsSection } from "@/components/projects-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TechMarquee } from "@/components/tech-marquee";
import { getProjects } from "@/lib/projects";

export default async function EnglishHome() {
  const projects = await getProjects("en");
  const totalStars = projects.reduce((total, project) => total + project.stars, 0);

  return (
    <>
      <ScrollProgress />
      <div aria-hidden="true" className="noise" />
      <SiteHeader locale="en" />
      <main>
        <Hero projectCount={projects.length} totalStars={totalStars} locale="en" />
        <TechMarquee locale="en" />
        <ProjectsSection projects={projects} locale="en" />
        <Philosophy locale="en" />
      </main>
      <SiteFooter locale="en" />
    </>
  );
}