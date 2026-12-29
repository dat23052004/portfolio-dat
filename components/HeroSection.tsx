import { personalInfo } from "@/data/personal";
import type { Project } from "@/types";
import ProjectShowcase from "./ProjectShowcase";

export default function HeroSection({ project }: { project: Project }) {
  const {name, title, bio, resumeUrl, socialLinks} = personalInfo;
  return (
    <section id="hero" className="hero">
      <div className="wrap grid items-center gap-10 pb-14 pt-28 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:pb-20 lg:pt-36">
        <div>
          <p className="eyebrow flex items-center gap-3"><span className="size-2 rounded-full bg-accent-1"/>Hà Nội · Việt Nam</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.2vw,4.7rem)] leading-[1.1] font-extrabold tracking-tight">
            {name}
            <span className="mt-2 block text-[0.64em] font-semibold tracking-normal text-accent-1">{title}</span>
          </h1>
          <p className="mt-6 max-w-lg leading-7 text-muted">{bio}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn primary" href={resumeUrl} target="_blank" rel="noopener">Xem CV ↗</a>
            <a className="btn" href={socialLinks.find(s => s.platform === "GitHub")?.url} target="_blank" rel="noopener">GitHub ↗</a>
          </div>
          <a className="mt-6 inline-block text-sm text-muted hover:text-accent-1" href={'mailto:' + personalInfo.email}>{personalInfo.email}</a>
        </div>
        <ProjectShowcase project={project} lead />
      </div>
    </section>
  );
}
