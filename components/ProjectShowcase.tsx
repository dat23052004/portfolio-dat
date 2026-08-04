import Image from "next/image";
import Link from "next/link";
import YouTubeEmbed from "./YouTubeEmbed";
import type { Project } from "@/types";

interface ProjectShowcaseProps {
  project: Project;
  index: number;
}

const ACCENTS = ["#00eaff", "#ff2e97", "#00ff9d", "#ffcf2e"];

export default function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const accent = ACCENTS[index % ACCENTS.length];
  const reversed = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");

  return (
    <section
      style={{ "--accent": accent } as React.CSSProperties}
      className="relative scroll-mt-20 border-t border-card-border px-6 py-14 sm:py-20"
    >
      {/* Soft accent glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          background: `radial-gradient(circle at ${reversed ? "85%" : "15%"} 40%, ${accent}, transparent 55%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div
          className={`grid items-center gap-10 lg:grid-cols-2 ${
            reversed ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Media */}
          <div>
            {project.youtubeVideoId ? (
              <div className="scanlines accent-glow overflow-hidden rounded-xl">
                <YouTubeEmbed videoId={project.youtubeVideoId} title={project.title} />
              </div>
            ) : project.thumbnailUrl ? (
              <div className="accent-glow relative aspect-video overflow-hidden rounded-xl bg-card-bg">
                <Image
                  src={project.thumbnailUrl}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            ) : (
              <div className="accent-border flex aspect-video items-center justify-center rounded-xl border border-dashed bg-card-bg">
                <span className="font-display text-sm uppercase tracking-widest accent-text">
                  Sắp ra mắt
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center gap-4">
              <span
                className="font-display text-5xl font-black accent-text sm:text-6xl"
              >
                {number}
              </span>
              {project.comingSoon && (
                <span className="accent-bg-soft accent-text rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wider">
                  Đang cập nhật
                </span>
              )}
              {project.featured && !project.comingSoon && (
                <span className="accent-bg-soft accent-text rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wider">
                  ★ Nổi bật
                </span>
              )}
            </div>

            <h3 className="mt-2 font-display text-3xl font-bold uppercase sm:text-4xl">
              {project.title}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
              <span>{project.role}</span>
              <span className="h-1 w-1 rounded-full bg-muted" />
              <span>{project.duration}</span>
            </div>

            <p className="mt-5 leading-relaxed text-muted">
              {project.shortDescription}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="accent-border accent-text rounded-md border bg-card-bg px-2.5 py-1 font-mono text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>

            {!project.comingSoon && (
              <Link
                href={`/projects/${project.slug}`}
                className="accent-border accent-text mt-7 inline-flex items-center gap-2 rounded-full border px-6 py-2.5 font-display text-sm font-bold uppercase tracking-wider transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_12%,transparent)]"
              >
                Xem chi tiết
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
