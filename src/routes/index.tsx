import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ExperienceSection } from "@/components/experience-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import portfolioData from "@/data/portfolio.json";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection data={portfolioData.personal} />
        <ProjectsSection professional={portfolioData.professionalProjects} personal={portfolioData.projects} />
        <ExperienceSection data={portfolioData.experience} />
        <SkillsSection data={portfolioData.skills} />
        <AboutSection data={portfolioData.personal} education={portfolioData.education} />
        <ContactSection data={portfolioData.contact} personal={portfolioData.personal} />
      </main>
      <Footer data={portfolioData.personal} />
    </>
  );
}
