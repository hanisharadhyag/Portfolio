import { Download, ExternalLink, FileText } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_LIST,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import Reveal from './Reveal';

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="scroll-mt-20 border-b border-black/[0.06] bg-white/40 py-14 sm:py-20 dark:border-white/[0.08] dark:bg-[#101019]/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-wide text-[#7655F7] dark:text-[#A78BFA]">
              Curriculum Vitae
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#11101C] text-balance dark:text-white">
              Resume Preview
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
              A structured one-page overview of education, technical capabilities, projects, and certifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/resume.pdf"
              download="Hanish_Aradhya_G_Resume.pdf"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7655F7] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_8px_24px_-6px_rgba(118,85,247,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6845F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-black/[0.08] bg-white px-4 py-2.5 text-sm font-medium text-[#11101C] whitespace-nowrap shrink-0 transition-colors hover:border-[#7655F7]/45 dark:border-white/[0.08] dark:bg-[#161522] dark:text-white dark:hover:border-[#A78BFA]/50"
            >
              <ExternalLink className="h-4 w-4 text-[#7655F7] dark:text-[#A78BFA]" />
              <span>View Full Resume</span>
            </a>
          </div>
        </Reveal>

        {/* Resume Preview Card */}
        <Reveal delayMs={60} className="mt-10 overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-10 shadow-[0_20px_50px_-20px_rgba(118,85,247,0.18)] dark:border-white/[0.08] dark:bg-[#161522]">
          {/* Header */}
          <div className="flex flex-col gap-4 border-b border-black/[0.06] pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-white/[0.08]">
            <div className="flex items-start gap-3.5">
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#7655F7]/30 bg-[#7655F7]/10 text-[#7655F7] dark:text-[#A78BFA]">
                  <FileText className="h-5 w-5" />
                </div>
                <span className="rounded border border-[#7655F7]/30 bg-[#7655F7]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#7655F7] dark:text-[#A78BFA]">
                  PDF
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#11101C] dark:text-white">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#7655F7] dark:text-[#A78BFA]">
                  {PROFILE.title}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#525260] dark:text-[#A1A1AA]">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.email}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{PROFILE.phone}</span>
            </div>
          </div>

          {/* 2-Column Preview */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Education, Skills, Certifications */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h4 className="border-b border-black/[0.06] pb-2 font-display text-sm font-semibold text-[#11101C] dark:border-white/[0.08] dark:text-white">
                  Education
                </h4>
                <ul className="mt-4 space-y-4">
                  {EDUCATION_LIST.map((edu) => (
                    <li key={edu.id}>
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[#11101C] dark:text-white">
                          {edu.degree}
                        </p>
                        <span className="font-mono text-xs text-[#7655F7] tabular-nums shrink-0 dark:text-[#A78BFA]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#525260] dark:text-[#A1A1AA]">
                        {edu.institution}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="border-b border-black/[0.06] pb-2 font-display text-sm font-semibold text-[#11101C] dark:border-white/[0.08] dark:text-white">
                  Technical Skills
                </h4>
                <div className="mt-4 space-y-3">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.id}>
                      <p className="text-xs font-semibold text-[#11101C] dark:text-[#E4E4E7]">
                        {group.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
                        {group.items.map((item) => item.name).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="border-b border-black/[0.06] pb-2 font-display text-sm font-semibold text-[#11101C] dark:border-white/[0.08] dark:text-white">
                  Certifications
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id} className="text-xs leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
                      <span className="font-medium text-[#11101C] dark:text-white">
                        {cert.title}
                      </span>{' '}
                      <span>({cert.issuer})</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Projects */}
            <div className="lg:col-span-7 lg:border-l lg:border-black/[0.06] lg:pl-10 dark:lg:border-white/[0.08]">
              <h4 className="border-b border-black/[0.06] pb-2 font-display text-sm font-semibold text-[#11101C] dark:border-white/[0.08] dark:text-white">
                Key Projects
              </h4>
              <ul className="mt-4 divide-y divide-black/[0.06] dark:divide-white/[0.06]">
                {PROJECTS.map((project) => (
                  <li key={project.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#11101C] dark:text-white">
                        {project.title}
                      </p>
                      <span className="font-mono text-xs text-[#7655F7] dark:text-[#A78BFA]">
                        {project.stack.join(' · ')}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
                      {project.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
