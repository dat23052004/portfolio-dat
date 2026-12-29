import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectPlayLink from "@/components/ProjectPlayLink";
import ProjectVideo from "@/components/ProjectVideo";
import SkillBadge from "@/components/SkillBadge";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const project = projects.find((p) => p.slug === slug);
    return {
      title: project ? `${project.title} | Đỗ Tiến Đạt` : "Dự án",
      description: project?.shortDescription,
      openGraph: project && {
        title: project.title + " | Đỗ Tiến Đạt",
        description: project.shortDescription,
        images: [{ url: project.thumbnailUrl, alt: project.title }],
      },
    };
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const accent = "var(--accent-1)";

  const portraitGrid = project.imageLayout === "portrait-grid";
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main
      style={{ "--accent": accent } as React.CSSProperties}
      className="px-6 pb-24 pt-32"
    >
      <div className="mx-auto max-w-4xl">
        {/* Back link */}
        <Link
          href={"/#" + project.slug}
          className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent-1"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Quay lại danh sách
        </Link>

        {/* Title & Meta */}
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <h1 className="font-display text-4xl font-black uppercase sm:text-5xl">
              <span className="accent-text">{project.title}</span>
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-sm text-muted">
              <span>{project.role}</span>
              <span className="h-1 w-1 rounded-full bg-muted" />
              <span>{project.duration}</span>
            </div>
          </div>
          {project.playUrl && <ProjectPlayLink href={project.playUrl} label={project.playLabel} />}
        </div>

        {(project.showcase || project.trailerUrl || project.youtubeVideoId) && (
          <div className="border border-card-border mt-8 overflow-hidden rounded-xl">
            <ProjectVideo project={project} detailed />
          </div>
        )}

        {/* Description */}
        <div className="mt-10">
          <h2 className="mb-4 font-display text-xl font-bold uppercase accent-text">
            Về dự án
          </h2>
          <p className="whitespace-pre-line leading-relaxed text-muted">{project.fullDescription}</p>
        </div>

        <section className="mt-9">
          <h2 className="mb-4 font-display text-xl font-bold">Phần mình thực hiện</h2>
          {project.engineering.map(({title,text}) => (
            <div key={title} className="grid gap-2 border-t border-card-border py-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
              <h3 className="font-semibold text-accent-1">{title}</h3>
              <p className="leading-7 text-muted">{text}</p>
            </div>
          ))}
        </section>

        {/* Tech Stack */}
        <div className="mt-10">
          <h2 className="mb-4 font-display text-xl font-bold uppercase accent-text">
            Công nghệ sử dụng
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <SkillBadge key={tech} label={tech} />
            ))}
          </div>
        </div>

        {project.images.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 font-display text-xl font-bold uppercase accent-text">
              Hình ảnh trong game
            </h2>
            <div className={portraitGrid ? "grid grid-cols-2 gap-4 md:grid-cols-4" : "grid gap-4 sm:grid-cols-2"}>
              {project.images.map((img) => (
                <a
                  key={img.src}
                  href={img.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <span
                    className={`relative block overflow-hidden rounded-xl border border-card-border bg-card-bg transition-colors group-hover:border-[var(--accent)] ${
                      portraitGrid ? "aspect-[9/16]" : "aspect-video"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      sizes={portraitGrid ? "(max-width: 767px) 45vw, 212px" : "(max-width: 640px) 100vw, 440px"}
                      className="object-contain"
                    />
                  </span>
                  <span className="mt-2 block text-sm text-muted group-hover:text-foreground">
                      {img.alt}
                    </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {project.youtubeVideoId && <a className="btn mt-8" href={"https://www.youtube.com/watch?v=" + project.youtubeVideoId} target="_blank" rel="noopener noreferrer">Xem trên YouTube ↗</a>}
        {/* Links */}
        {project.links.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-card-border px-5 py-2.5 font-mono text-sm transition-colors hover:border-accent-1/60 hover:text-accent-1"
              >
                {link.label}
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            ))}
          </div>
        )}

        {/* Prev / Next Navigation */}
        <div className="mt-16 flex items-center justify-between border-t border-card-border pt-8 font-mono text-sm">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group text-muted transition-colors hover:text-accent-1"
            >
              <span className="flex items-center gap-1">
                <svg className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group text-muted transition-colors hover:text-accent-1"
            >
              <span className="flex items-center gap-1">
                {nextProject.title}
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
    </main>
  );
}
