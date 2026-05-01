import SectionHeading from "./SectionHeading";
import type { Experience, Education } from "@/types";

interface CVSectionProps {
  experiences: Experience[];
  education: Education[];
  resumeUrl: string;
}

export default function CVSection({
  experiences,
  education,
  resumeUrl,
}: CVSectionProps) {
  return (
    <section id="cv" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Experience & Education" subtitle="My professional journey" />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Experience Timeline */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">Experience</h3>
            <div className="relative space-y-8 border-l-2 border-purple-500/30 pl-8">
              {experiences.map((exp, i) => (
                <div key={i} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[2.56rem] top-1 h-4 w-4 rounded-full border-2 border-purple-500 bg-background" />
                  <div className="rounded-xl border border-card-border bg-card-bg p-5">
                    <p className="text-xs font-medium text-purple-400">
                      {exp.period}
                    </p>
                    <h4 className="mt-1 text-lg font-semibold">{exp.role}</h4>
                    <p className="text-sm text-muted">{exp.company}</p>
                    <ul className="mt-3 space-y-1">
                      {exp.description.map((desc, j) => (
                        <li
                          key={j}
                          className="text-sm leading-relaxed text-muted before:mr-2 before:text-purple-500 before:content-['▹']"
                        >
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">Education</h3>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-card-border bg-card-bg p-5"
                >
                  <p className="text-xs font-medium text-blue-400">
                    {edu.period}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold">{edu.degree}</h4>
                  <p className="text-sm text-muted">{edu.institution}</p>
                  {edu.details && (
                    <p className="mt-2 text-sm text-muted">{edu.details}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Download Resume */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 font-medium text-white transition-shadow hover:shadow-lg hover:shadow-purple-500/25"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
