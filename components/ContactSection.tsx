import type { SocialLink } from "@/types";

interface ContactSectionProps {
  email: string;
  socialLinks: SocialLink[];
  resumeUrl: string;
}

const socialIcons: Record<string, React.ReactNode> = {
  GitHub: (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  LinkedIn: (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  Facebook: (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  "Itch.io": (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.09 2.436-2.36 0 1.27 1.07 2.36 2.4 2.36 1.328 0 2.362-1.09 2.362-2.36 0 1.27 1.093 2.36 2.423 2.36h.047c1.33 0 2.423-1.09 2.423-2.36 0 1.27 1.034 2.36 2.363 2.36 1.33 0 2.4-1.09 2.4-2.36 0 1.27 1.106 2.36 2.436 2.36C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.622-2.08-2.99-3.13-3.612C18.96.496 14.095.146 12 .146c-2.095 0-6.96.35-8.87 1.192zM.15 9.502c.18 5.994.168 7.452.9 8.727.39.677 2.555 3.24 3.034 3.482 1.335.672 3.893.946 7.916.946 4.023 0 6.58-.274 7.916-.946.48-.243 2.644-2.805 3.034-3.482.732-1.275.72-2.733.9-8.727-1.044.535-2.12.82-3.175.82-1.467 0-2.716-.733-3.4-1.822-.683 1.089-1.99 1.822-3.455 1.822S11.37 9.588 10.7 8.5c-.685 1.089-1.933 1.822-3.4 1.822-1.056 0-2.13-.285-3.15-.82zm8.762 2.728c.378.258.752.7 1.088 1.162.336-.462.71-.904 1.088-1.162.853.637.853 2.84.853 3.268 0 2.13-1.266 3.502-1.941 3.502-.675 0-1.941-1.373-1.941-3.502 0-.428 0-2.631.853-3.268z" />
    </svg>
  ),
};

export default function ContactSection({
  email,
  socialLinks,
  resumeUrl,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-card-border px-6 py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-3/10 blur-[130px]" />

      <div className="relative mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-3">
          ▸ Game Over? Insert Coin
        </p>
        <h2 className="mt-3 font-display text-4xl font-black uppercase sm:text-5xl">
          <span className="neon-text-3">Liên hệ</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Bạn quan tâm đến việc hợp tác? Hãy kết nối với mình nhé!
        </p>

        <a
          href={`mailto:${email}`}
          className="mt-8 inline-block font-display text-lg font-bold text-accent-3 transition-opacity hover:opacity-80 sm:text-2xl"
          style={{ textShadow: "0 0 12px rgba(0,255,157,0.5)" }}
        >
          {email}
        </a>

        <div className="mt-10 flex justify-center gap-5">
          {socialLinks.map((link, i) => {
            const accents = ["hover:text-accent-1", "hover:text-accent-2", "hover:text-accent-4"];
            return (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex h-12 w-12 items-center justify-center rounded-full border border-card-border bg-card-bg text-muted transition-all hover:scale-110 hover:border-current ${accents[i % accents.length]}`}
                aria-label={link.platform}
              >
                {socialIcons[link.platform] ?? (
                  <span className="text-sm font-medium">{link.platform}</span>
                )}
              </a>
            );
          })}
        </div>

        <div className="mt-10">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-accent-4/50 px-7 py-3 font-display text-sm font-bold uppercase tracking-wider text-accent-4 transition-colors hover:bg-accent-4/10"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Tải CV
          </a>
        </div>
      </div>
    </section>
  );
}
