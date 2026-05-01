import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import SkillBadge from "@/components/SkillBadge";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const project = projects.find((p) => p.slug === slug);
    return {
      title: project ? `${project.title} | Portfolio` : "Project",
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

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main className="px-6 pb-24 pt-32">
      <div className="mx-auto max-w-4xl">
        {/* Back link */}
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Projects
        </Link>

        {/* Title & Meta */}
        <h1 className="text-4xl font-bold sm:text-5xl">
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            {project.title}
          </span>
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">
          <span>{project.role}</span>
          <span className="h-1 w-1 rounded-full bg-muted" />
          <span>{project.duration}</span>
        </div>

        {/* YouTube Video */}
        {project.youtubeVideoId && (
          <div className="mt-8">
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
                  alt={`${project.title} screenshot ${i + 1}`}
                  fill
                  className="object-contain"
                  sizes="208px"
                />
              </div>
            ))}
          </div>
        )}

        {/* Description */}
        <div className="mt-8">
          <h2 className="mb-4 text-xl font-semibold">About this project</h2>
          <p className="leading-relaxed text-muted">{project.fullDescription}</p>
        </div>

        {/* Tech Stack */}
        <div className="mt-8">
          <h2 className="mb-4 text-xl font-semibold">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <SkillBadge key={tech} label={tech} />
            ))}
          </div>
        </div>

        {/* Links */}
        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-card-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-purple-500/50 hover:bg-card-bg"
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
        <div className="mt-16 flex items-center justify-between border-t border-card-border pt-8">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group text-sm text-muted transition-colors hover:text-foreground"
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
              className="group text-sm text-muted transition-colors hover:text-foreground"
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
