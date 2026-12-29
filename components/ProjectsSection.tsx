import ProjectShowcase from "./ProjectShowcase";
import type { Project } from "@/types";

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="wrap py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h2>Dự án khác</h2>
        <a className="text-sm text-muted hover:text-accent-1" href="#paw-arena">↑ Paw Arena</a>
      </div>
      <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
        {projects.map(project => <ProjectShowcase key={project.slug} project={project} />)}
      </div>
    </section>
  );
}
