import SectionHeading from "./SectionHeading";
import SkillBadge from "./SkillBadge";
import type { Skill } from "@/types";

interface AboutSectionProps {
  bio: string[];
  skills: Skill[];
}

export default function AboutSection({ bio, skills }: AboutSectionProps) {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About Me" subtitle="Who I am and what I do" />

        <div className="grid gap-12 md:grid-cols-2">
          {/* Bio */}
          <div className="space-y-4">
            {bio.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.category}>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
                  {skill.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <SkillBadge key={item} label={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
