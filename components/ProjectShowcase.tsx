import Link from "next/link";
import ProjectVideo from "./ProjectVideo";
import type { Project } from "@/types";

export default function ProjectShowcase({project, lead = false}: {project: Project; lead?: boolean}) {
  const href = "/projects/" + project.slug;
  const Heading = lead ? "h2" : "h3";
  const wide = !lead && project.cardLayout === "wide";
  return (
    <article id={project.slug} className={wide
      ? "min-w-0 scroll-mt-4 border-y border-card-border py-9 md:col-span-2 md:grid md:grid-cols-[1.4fr_1fr] md:items-center md:gap-9 lg:gap-14"
      : "flex min-w-0 scroll-mt-4 flex-col"}>
      {lead && <p className="eyebrow mb-4">Dự án nổi bật</p>}
      <div className="overflow-hidden rounded-2xl border border-card-border bg-card-bg">
        <ProjectVideo project={project} />
      </div>
      <div className={wide ? "mt-5 md:mt-0" : "flex grow flex-col pt-5"}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Heading className="font-display text-3xl font-bold"><Link href={href}>{project.title}</Link></Heading>
          <span className="text-xs text-muted">{project.role} · {project.duration}</span>
        </div>
        <p className="mt-3 grow text-sm leading-6 text-muted">{project.shortDescription}</p>
        <p className="mt-4 font-mono text-xs leading-5 text-accent-1">{project.techStack.slice(2,5).join(" · ")}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
          <Link className="btn" aria-label={"Chi tiết " + project.title} href={href}>Xem chi tiết →</Link>
          {project.playUrl && <a href={project.playUrl} target="_blank" rel="noopener noreferrer">Chơi trên itch.io ↗</a>}
          {project.links.map(link => <a href={link.url} key={link.url} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}
        </div>
      </div>
    </article>
  );
}