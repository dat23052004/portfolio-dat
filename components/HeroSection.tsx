interface HeroSectionProps {
  name: string;
  title: string;
  tagline: string;
}

export default function HeroSection({ name, title, tagline }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Background gradient orb */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-br from-purple-600/20 to-blue-600/20 blur-3xl" />

      <div className="relative z-10">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted">
          {title}
        </p>
        <h1 className="animate-fade-in-up text-5xl font-bold leading-tight sm:text-7xl">
          <span className="animate-gradient bg-gradient-to-r from-purple-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
            {name}
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted sm:text-xl">
          {tagline}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-3 font-medium text-white transition-shadow hover:shadow-lg hover:shadow-purple-500/25"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-card-border px-8 py-3 font-medium text-foreground transition-colors hover:border-purple-500/50 hover:bg-card-bg"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 animate-bounce-gentle">
        <svg
          className="h-6 w-6 text-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
