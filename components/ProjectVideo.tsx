import type { Project } from "@/types";
import ChapterVideo from "./ChapterVideo";
import YouTubeEmbed from "./YouTubeEmbed";

interface ProjectVideoProps {
  project: Project;
  detailed?: boolean;
}

export default function ProjectVideo({ project, detailed = false }: ProjectVideoProps) {
  const showcase = detailed ? project.showcase : undefined;
  if (showcase?.chapters?.length) {
    return <ChapterVideo title={project.title} showcase={showcase} />;
  }

  const src = showcase?.src ?? project.trailerUrl;
  const captions = showcase ? showcase.captions : project.trailerCaptions;
  if (src) {
    return (
      <video
        controls
        playsInline
        preload="none"
        aria-label={`Gameplay ${project.title}`}
        poster={showcase?.poster || project.thumbnailUrl || undefined}
        src={src}
        className="block aspect-video w-full bg-black object-contain"
      >
        {captions && (
          <track
            kind="subtitles"
            src={captions}
            srcLang="vi"
            label="Tiếng Việt"
            default={showcase ? (showcase.defaultCaptions ?? true) : false}
          />
        )}
      </video>
    );
  }

  return project.youtubeVideoId ? (
    <YouTubeEmbed
      posters={project.imageLayout === "portrait-grid"
        ? project.images.slice(0, 3).map(image => image.src)
        : [project.thumbnailUrl]}
      videoId={project.youtubeVideoId}
      title={project.title}
    />
  ) : null;
}
