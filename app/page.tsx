import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import CVSection from "@/components/CVSection";
import ContactSection from "@/components/ContactSection";
import { personalInfo, experiences, education } from "@/data/personal";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export default function Home() {
  return (
    <main>
      <HeroSection
        name={personalInfo.name}
        title={personalInfo.title}
        tagline={personalInfo.tagline}
      />
      <AboutSection bio={personalInfo.bio} skills={skills} />
      <ProjectsSection projects={projects} />
      <CVSection
        experiences={experiences}
        education={education}
        resumeUrl={personalInfo.resumeUrl}
      />
      <ContactSection
        email={personalInfo.email}
        socialLinks={personalInfo.socialLinks}
      />
    </main>
  );
}
