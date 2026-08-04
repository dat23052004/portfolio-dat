import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export default function Home() {
  return (
    <main>
      <HeroSection
        name={personalInfo.name}
        title={personalInfo.title}
        tagline={personalInfo.tagline}
        bio={personalInfo.bio}
        skills={skills}
        resumeUrl={personalInfo.resumeUrl}
      />
      <ProjectsSection projects={projects} />
      <ContactSection
        email={personalInfo.email}
        socialLinks={personalInfo.socialLinks}
        resumeUrl={personalInfo.resumeUrl}
      />
    </main>
  );
}
