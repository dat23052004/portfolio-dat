import ProjectShowcase from "./ProjectShowcase";
import type { Project } from "@/types";

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const sorted = [...projects].sort((a, b) => a.order - b.order);

  return (
    <div id="projects" className="scroll-mt-20">
      {/* Section intro */}
      <div className="px-6 pt-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-2">
          ▸ Tuyển tập
        </p>
        <h2 className="mt-2 font-display text-4xl font-black uppercase sm:text-5xl">
          <span className="neon-text-2">Dự án</span>
        </h2>
        {/* max-w-3xl để câu mô tả gọn trong 1 dòng trên desktop */}
        <p className="mx-auto mt-3 max-w-3xl text-sm text-muted sm:text-base">
          Những game và trải nghiệm tương tác mình đã xây dựng — cuộn xuống để khám phá từng dự án.
        </p>
      </div>

      {/* Full-width project sections — mỗi showcase đã có py-20/28 riêng nên
          không cần thêm margin lớn ở đây */}
      <div className="mt-2">
        {sorted.map((project, i) => (
          <ProjectShowcase key={project.slug} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}
