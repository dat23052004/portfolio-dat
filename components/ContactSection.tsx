import type { PersonalInfo } from "@/types";

export default function ContactSection({email, socialLinks, resumeUrl}: PersonalInfo) {
  return (
    <section id="contact" className="border-t border-card-border bg-card-bg py-16">
      <div className="wrap flex flex-wrap items-center justify-between gap-8">
        <div>
          <h2>Liên hệ</h2>
          <p className="my-4 text-muted">Mình đang tìm cơ hội làm việc ở vị trí Unity Developer.</p>
          <a className="break-all text-xl font-semibold text-accent-1 sm:text-2xl" href={'mailto:' + email}>{email} ↗</a>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="btn primary" download="Do-Tien-Dat-Unity-Developer.pdf" href={resumeUrl}>Tải CV ↓</a>
          {socialLinks.map(s => <a key={s.url} className="btn" href={s.url} target="_blank" rel="noopener noreferrer">{s.platform} ↗</a>)}
        </div>
      </div>
    </section>
  );
}
