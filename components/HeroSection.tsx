import type { Skill } from "@/types";

interface HeroSectionProps {
  name: string;
  title: string;
  tagline: string;
  bio: string[];
  skills: Skill[];
  resumeUrl: string;
}

const accentText = ["neon-text-1", "neon-text-2", "neon-text-3", "neon-text-4"];

export default function HeroSection({
  name,
  title,
  tagline,
  bio,
  skills,
  resumeUrl,
}: HeroSectionProps) {
  const allSkills = skills.flatMap((s) => s.items);

  return (
    <section
      id="hero"
      className="scanlines relative overflow-hidden px-6 pb-10 pt-24"
    >
      {/* Neon background orbs */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-accent-1/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-[380px] w-[380px] translate-x-1/2 rounded-full bg-accent-2/15 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* 2 cột từ lg: danh tính bên trái, mô tả bên phải → hero thấp hơn nhiều */}
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* Cột trái: danh tính + CTA */}
          <div className="text-center lg:text-left">
            {/* Arcade tag */}
            <p className="mb-4 inline-block rounded-full border border-accent-1/40 bg-accent-1/5 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.3em] text-accent-1">
              ▸ {title}
            </p>

            <h1 className="font-display text-5xl font-black uppercase leading-tight sm:text-6xl">
              <span className="animate-flicker neon-text-1">{name}</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-lg text-foreground/90 lg:mx-0">
              {tagline}
            </p>

            {/* CTA buttons */}
            <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="rounded-full bg-accent-1 px-7 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-background shadow-[0_0_24px_-4px_var(--accent-1)] transition-transform hover:scale-105"
              >
                ▶ Xem dự án
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-accent-3/50 px-7 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-accent-3 transition-colors hover:bg-accent-3/10"
              >
                ⤓ Tải CV
              </a>
              <a
                href="#contact"
                className="rounded-full border border-card-border px-7 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:border-accent-2/60 hover:text-accent-2"
              >
                Liên hệ
              </a>
            </div>
          </div>

          {/* Cột phải: mô tả — căn trái, cột rộng nên ít dòng hơn hẳn khi căn giữa */}
          <div className="mx-auto max-w-2xl space-y-3 text-left text-sm leading-relaxed text-muted lg:mx-0 lg:border-l lg:border-card-border lg:pl-8">
            {bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {/* Skills marquee */}
        <div className="relative mt-10 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee gap-3">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <span
                key={i}
                className={`whitespace-nowrap rounded-md border border-card-border bg-card-bg px-3 py-1.5 font-mono text-xs ${
                  accentText[i % 4]
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
