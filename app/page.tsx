import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import { personalInfo, education } from "@/data/personal";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export default function Home() {
  const [lead, ...others] = [...projects].sort((a, b) => a.order - b.order);
  return (
    <main>
      <HeroSection project={lead} />
      <ProjectsSection projects={others} />
      <section id="skills" className="wrap grid gap-10 border-t border-card-border py-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2>Kỹ năng</h2>
          <dl className="mt-6">
            {skills.map(({category, items}) => (
              <div key={category} className="grid gap-1 border-t border-card-border py-4 text-sm leading-6 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold">{category}</dt>
                <dd className="text-muted">{items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2>Học vấn</h2>
          {education.map(e => (
            <div key={e.institution} className="mt-6 border-l-2 border-accent-1/60 pl-5">
              <p className="font-mono text-xs text-accent-1">{e.period}</p>
              <h3 className="mt-2 text-lg font-semibold">{e.institution}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{e.degree} · {e.details}</p>
            </div>
          ))}
        </div>
      </section>
      <ContactSection {...personalInfo} />
    </main>
  );
}
