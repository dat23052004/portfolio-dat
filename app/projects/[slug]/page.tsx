import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import SkillBadge from "@/components/SkillBadge";

const ACCENTS = ["#00eaff", "#ff2e97", "#00ff9d", "#ffcf2e"];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const project = projects.find((p) => p.slug === slug);
    return {
      title: project ? `${project.title} | Đỗ Tiến Đạt` : "Dự án",
      description: project?.shortDescription,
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

  const accent = ACCENTS[(project.order - 1) % ACCENTS.length];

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
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent-1"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Quay lại dự án
        </Link>

        {/* Title & Meta */}
        <h1 className="font-display text-4xl font-black uppercase sm:text-5xl">
          <span className="accent-text">{project.title}</span>
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-sm text-muted">
          <span>{project.role}</span>
          <span className="h-1 w-1 rounded-full bg-muted" />
          <span>{project.duration}</span>
        </div>

        {/* YouTube Video */}
        {project.youtubeVideoId && (
          <div className="scanlines accent-glow mt-8 overflow-hidden rounded-xl">
            <YouTubeEmbed videoId={project.youtubeVideoId} title={project.title} />
          </div>
        )}

        {/* Screenshots */}
        {project.images.length > 0 && (
          <div className="mt-8 flex gap-4 overflow-x-auto pb-2">
            {project.images.map((img, i) => (
              <div
                key={i}
                className="relative aspect-[9/16] w-52 flex-shrink-0 overflow-hidden rounded-xl border border-card-border bg-card-bg"
              >
                <Image
                  src={img}
                  alt={`${project.title} ảnh ${i + 1}`}
                  fill
                  className="object-contain"
                  sizes="208px"
                />
              </div>
            ))}
          </div>
        )}

        {/* Description */}
        <div className="mt-10">
          <h2 className="mb-4 font-display text-xl font-bold uppercase accent-text">
            Về dự án
          </h2>
          <p className="leading-relaxed text-muted">{project.fullDescription}</p>
        </div>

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
