import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';
import Reveal from './Reveal';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-black/[0.06] py-14 sm:py-20 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Header */}
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs font-medium tracking-wide text-[#7655F7] dark:text-[#A78BFA]">
              Academic Background
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#11101C] text-balance dark:text-white">
              Education
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
              Academic progression grounded in mathematics, computer science fundamentals, and applied artificial intelligence.
            </p>
          </Reveal>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-7 sm:pl-9">
              {/* Thin Vertical Timeline Track */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-[11px] top-3 w-px bg-gradient-to-b from-[#7655F7] via-[#A78BFA]/45 to-transparent"
              />

              <div className="space-y-6">
                {EDUCATION_LIST.map((edu, index) => (
                  <Reveal key={edu.id} delayMs={index * 60}>
                    <article className="group relative rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7655F7]/45 hover:shadow-[0_14px_34px_-14px_rgba(118,85,247,0.28)] dark:border-white/[0.08] dark:bg-[#161522] dark:hover:border-[#7655F7]/50">
                      {/* Timeline Node Marker */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] sm:-left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#7655F7]/60 bg-[#F8F7FC] transition-colors group-hover:border-[#A78BFA] dark:bg-[#09090F]"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#7655F7] dark:bg-[#A78BFA]" />
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#7655F7] dark:text-[#A78BFA]">
                          <GraduationCap className="h-4 w-4 shrink-0" />
                          <span>{edu.status}</span>
                        </div>

                        <span className="rounded-md border border-black/[0.08] bg-[#F8F7FC] px-2.5 py-1 font-mono text-xs font-medium text-[#525260] tabular-nums dark:border-white/[0.08] dark:bg-[#101019] dark:text-[#A1A1AA]">
                          {edu.period}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg sm:text-xl font-semibold text-[#11101C] dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#3F3F4C] dark:text-[#D4D4D8]">
                        {edu.institution}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
                        {edu.focus}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
