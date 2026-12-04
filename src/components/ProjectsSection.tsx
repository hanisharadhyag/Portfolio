import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Github, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import Reveal from './Reveal';

function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#101019] p-4">
      {/* Subtle Ambient Violet Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#7655F7]/25 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-[#A78BFA]/15 blur-2xl"
      />

      {type === 'dineease' && (
        <svg viewBox="0 0 320 190" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="24" y="18" width="272" height="154" rx="12" fill="#161522" stroke="rgba(255,255,255,0.09)" />
          <rect x="40" y="34" width="90" height="10" rx="3" fill="#A78BFA" fillOpacity="0.85" />
          <rect x="218" y="32" width="62" height="16" rx="5" fill="#7655F7" />
          <rect x="40" y="60" width="72" height="44" rx="8" fill="#101019" stroke="#7655F7" strokeOpacity="0.6" />
          <circle cx="76" cy="77" r="8" fill="#7655F7" fillOpacity="0.35" stroke="#A78BFA" strokeWidth="1.2" />
          <rect x="54" y="92" width="44" height="5" rx="2" fill="#A1A1AA" fillOpacity="0.5" />
          <rect x="124" y="60" width="72" height="44" rx="8" fill="#101019" stroke="rgba(255,255,255,0.08)" />
          <circle cx="160" cy="77" r="8" fill="rgba(255,255,255,0.08)" />
          <rect x="138" y="92" width="44" height="5" rx="2" fill="#A1A1AA" fillOpacity="0.35" />
          <rect x="208" y="60" width="72" height="44" rx="8" fill="#101019" stroke="#A78BFA" strokeOpacity="0.5" />
          <circle cx="244" cy="77" r="8" fill="#7655F7" fillOpacity="0.25" stroke="#A78BFA" strokeWidth="1.2" />
          <rect x="222" y="92" width="44" height="5" rx="2" fill="#A1A1AA" fillOpacity="0.5" />
          <rect x="40" y="118" width="240" height="38" rx="8" fill="#09090F" stroke="rgba(255,255,255,0.06)" />
          <text x="54" y="141" fill="#C4B5FD" fontSize="10" fontFamily="monospace">
            TABLE_04 · 19:30 · CONFIRMED
          </text>
        </svg>
      )}

      {type === 'resume-analyzer' && (
        <svg viewBox="0 0 320 190" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="30" y="20" width="126" height="150" rx="10" fill="#161522" stroke="rgba(255,255,255,0.09)" />
          <rect x="46" y="36" width="64" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="46" y="54" width="94" height="5" rx="2" fill="#A1A1AA" fillOpacity="0.45" />
          <rect x="46" y="66" width="82" height="5" rx="2" fill="#A1A1AA" fillOpacity="0.35" />
          <rect x="46" y="86" width="94" height="22" rx="5" fill="#7655F7" fillOpacity="0.18" stroke="#7655F7" strokeOpacity="0.55" />
          <rect x="46" y="118" width="70" height="5" rx="2" fill="#A1A1AA" fillOpacity="0.35" />
          <rect x="46" y="130" width="88" height="5" rx="2" fill="#A1A1AA" fillOpacity="0.35" />
          <path d="M 156 95 L 186 95" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="186" y="34" width="104" height="122" rx="10" fill="#09090F" stroke="#7655F7" strokeOpacity="0.45" />
          <text x="200" y="56" fill="#A78BFA" fontSize="10" fontFamily="monospace">
            NLP EXTRACT
          </text>
          <rect x="200" y="68" width="76" height="16" rx="4" fill="#161522" stroke="rgba(255,255,255,0.08)" />
          <text x="208" y="79" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
            Python · SQL
          </text>
          <rect x="200" y="92" width="76" height="16" rx="4" fill="#161522" stroke="rgba(255,255,255,0.08)" />
          <text x="208" y="103" fill="#E4E4E7" fontSize="8.5" fontFamily="monospace">
            React · Vite
          </text>
          <rect x="200" y="118" width="76" height="22" rx="5" fill="#7655F7" fillOpacity="0.25" />
          <text x="211" y="132" fill="#DDD6FE" fontSize="9" fontFamily="monospace">
            ROLE MATCH
          </text>
        </svg>
      )}

      {type === 'library-sql' && (
        <svg viewBox="0 0 320 190" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="24" y="24" width="116" height="142" rx="10" fill="#161522" stroke="rgba(255,255,255,0.09)" />
          <rect x="24" y="24" width="116" height="28" rx="10" fill="#7655F7" fillOpacity="0.2" />
          <text x="38" y="42" fill="#C4B5FD" fontSize="10.5" fontFamily="monospace" fontWeight="600">
            BOOKS
          </text>
          <text x="38" y="72" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
            PK book_id
          </text>
          <text x="38" y="94" fill="#A1A1AA" fontSize="9.5" fontFamily="monospace">
            title VARCHAR
          </text>
          <text x="38" y="116" fill="#A1A1AA" fontSize="9.5" fontFamily="monospace">
            author VARCHAR
          </text>
          <text x="38" y="138" fill="#A1A1AA" fontSize="9.5" fontFamily="monospace">
            copies INT
          </text>
          <line x1="140" y1="74" x2="180" y2="74" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="140" cy="74" r="3" fill="#7655F7" />
          <circle cx="180" cy="74" r="3" fill="#A78BFA" />
          <rect x="180" y="24" width="116" height="142" rx="10" fill="#161522" stroke="rgba(255,255,255,0.09)" />
          <rect x="180" y="24" width="116" height="28" rx="10" fill="#7655F7" fillOpacity="0.2" />
          <text x="194" y="42" fill="#C4B5FD" fontSize="10.5" fontFamily="monospace" fontWeight="600">
            ISSUES
          </text>
          <text x="194" y="72" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
            FK book_id
          </text>
          <text x="194" y="94" fill="#A1A1AA" fontSize="9.5" fontFamily="monospace">
            member_id INT
          </text>
          <text x="194" y="116" fill="#A1A1AA" fontSize="9.5" fontFamily="monospace">
            issued DATE
          </text>
          <text x="194" y="138" fill="#A1A1AA" fontSize="9.5" fontFamily="monospace">
            due DATE
          </text>
        </svg>
      )}

      {type === 'football-booking' && (
        <svg viewBox="0 0 320 190" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="28" y="18" width="264" height="154" rx="22" fill="#161522" stroke="rgba(255,255,255,0.09)" />
          <rect x="74" y="26" width="172" height="16" rx="4" fill="#7655F7" fillOpacity="0.35" stroke="#A78BFA" strokeOpacity="0.6" />
          <rect x="74" y="148" width="172" height="16" rx="4" fill="rgba(255,255,255,0.06)" />
          <rect x="68" y="52" width="184" height="86" rx="6" fill="#09090F" stroke="rgba(255,255,255,0.12)" />
          <line x1="160" y1="52" x2="160" y2="138" stroke="rgba(255,255,255,0.12)" />
          <circle cx="160" cy="95" r="16" fill="none" stroke="#A78BFA" strokeOpacity="0.45" />
          <rect x="68" y="76" width="20" height="38" fill="none" stroke="rgba(255,255,255,0.12)" />
          <rect x="232" y="76" width="20" height="38" fill="none" stroke="rgba(255,255,255,0.12)" />
          <text x="160" y="37" textAnchor="middle" fill="#DDD6FE" fontSize="8.5" fontFamily="monospace">
            NORTH STAND · RESERVED
          </text>
        </svg>
      )}

      {type === 'water-iot' && (
        <svg viewBox="0 0 320 190" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="26" y="22" width="268" height="146" rx="12" fill="#161522" stroke="rgba(255,255,255,0.09)" />
          <path
            d="M 42 122 C 74 96, 102 134, 134 102 C 166 70, 198 112, 232 80 C 254 60, 270 76, 280 68"
            fill="none"
            stroke="#7655F7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 42 122 C 74 96, 102 134, 134 102 C 166 70, 198 112, 232 80 C 254 60, 270 76, 280 68 L 280 148 L 42 148 Z"
            fill="#7655F7"
            fillOpacity="0.14"
          />
          <circle cx="134" cy="102" r="4" fill="#A78BFA" />
          <circle cx="232" cy="80" r="4" fill="#FFFFFF" />
          <rect x="42" y="36" width="120" height="24" rx="5" fill="#09090F" stroke="rgba(255,255,255,0.08)" />
          <text x="52" y="51" fill="#C4B5FD" fontSize="9.5" fontFamily="monospace">
            I2C · TURBIDITY OK
          </text>
        </svg>
      )}

      {type === 'aerodoc' && (
        <svg viewBox="0 0 320 190" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="28" y="20" width="264" height="150" rx="12" fill="#161522" stroke="rgba(255,255,255,0.09)" />
          <rect x="44" y="36" width="26" height="26" rx="6" fill="#7655F7" fillOpacity="0.22" stroke="#7655F7" strokeOpacity="0.6" />
          <path d="M 57 42 L 57 56 M 50 49 L 64 49" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round" />
          <rect x="82" y="40" width="102" height="8" rx="3" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="82" y="54" width="68" height="5" rx="2" fill="#A1A1AA" fillOpacity="0.45" />
          <path
            d="M 44 108 L 96 108 L 112 84 L 128 128 L 144 96 L 158 108 L 276 108"
            fill="none"
            stroke="#A78BFA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="44" y="138" width="108" height="18" rx="4" fill="#09090F" stroke="rgba(255,255,255,0.08)" />
          <text x="54" y="150" fill="#C4B5FD" fontSize="8.5" fontFamily="monospace">
            TRIAGE ASSIST
          </text>
          <rect x="166" y="138" width="110" height="18" rx="4" fill="#7655F7" fillOpacity="0.24" />
          <text x="177" y="150" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">
            CONSULT READY
          </text>
        </svg>
      )}

      {type === 'vision-editor' && (
        <svg viewBox="0 0 320 190" className="relative z-10 h-full w-full" aria-hidden="true">
          <rect x="24" y="20" width="272" height="150" rx="12" fill="#161522" stroke="rgba(255,255,255,0.09)" />
          <line x1="24" y1="60" x2="296" y2="60" stroke="rgba(255,255,255,0.05)" />
          <line x1="24" y1="100" x2="296" y2="100" stroke="rgba(255,255,255,0.05)" />
          <line x1="24" y1="140" x2="296" y2="140" stroke="rgba(255,255,255,0.05)" />
          <line x1="92" y1="20" x2="92" y2="170" stroke="rgba(255,255,255,0.05)" />
          <line x1="160" y1="20" x2="160" y2="170" stroke="rgba(255,255,255,0.05)" />
          <line x1="228" y1="20" x2="228" y2="170" stroke="rgba(255,255,255,0.05)" />
          <rect x="52" y="54" width="98" height="84" rx="5" fill="#7655F7" fillOpacity="0.12" stroke="#7655F7" strokeWidth="1.75" />
          <rect x="52" y="38" width="76" height="16" rx="3" fill="#7655F7" />
          <text x="58" y="49" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">
            object_01
          </text>
          <circle cx="101" cy="96" r="18" fill="#A78BFA" fillOpacity="0.3" />
          <rect x="180" y="70" width="88" height="74" rx="5" fill="rgba(255,255,255,0.03)" stroke="#A78BFA" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="182" y="63" fill="#C4B5FD" fontSize="8.5" fontFamily="monospace">
            roi [x, y]
          </text>
          <polygon points="224,86 248,128 200,128" fill="rgba(255,255,255,0.16)" />
        </svg>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-black/[0.06] py-14 sm:py-20 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-wide text-[#7655F7] dark:text-[#A78BFA]">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#11101C] text-balance dark:text-white">
              Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
              Full-stack web platforms, AI/ML tools, computer vision utilities, and embedded IoT systems.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-black/[0.08] bg-white p-1 dark:border-white/[0.08] dark:bg-[#101019]"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isSelected}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] ${
                      isSelected
                        ? 'bg-[#7655F7] text-white shadow-[0_4px_14px_-2px_rgba(118,85,247,0.5)]'
                        : 'text-[#525260] hover:text-[#11101C] dark:text-[#A1A1AA] dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-xs text-[#525260] tabular-nums dark:text-[#A1A1AA]">
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </p>
          </div>
        </Reveal>

        {/* Uniform-Dimension Responsive Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delayMs={(index % 3) * 50}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#7655F7]/50 hover:shadow-[0_18px_40px_-14px_rgba(118,85,247,0.3)] dark:border-white/[0.08] dark:bg-[#161522] dark:hover:border-[#7655F7]/60">
              {/* Uniform Visual Aspect Container */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-black/[0.06] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#7655F7] dark:border-white/[0.08]"
              >
                <ProjectVisual type={project.visualType} />
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#7655F7] dark:text-[#A78BFA]">
                      {project.category}
                    </span>
                    <span className="font-mono text-[#525260] tabular-nums dark:text-[#A1A1AA]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#11101C] dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                  {/* Technology Stack Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-black/[0.06] bg-[#F8F7FC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#3F3F4C] dark:border-white/[0.08] dark:bg-[#101019] dark:text-[#D4D4D8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-[#11101C] whitespace-nowrap shrink-0 transition-colors hover:text-[#7655F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] dark:text-white dark:hover:text-[#A78BFA]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-black/[0.08] bg-[#F8F7FC] px-3 py-1.5 text-xs font-medium text-[#11101C] whitespace-nowrap shrink-0 transition-colors hover:border-[#7655F7]/45 hover:text-[#7655F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] dark:border-white/[0.08] dark:bg-[#101019] dark:text-white dark:hover:border-[#A78BFA]/50 dark:hover:text-[#A78BFA]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-white shadow-2xl dark:bg-[#161522]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-black/[0.06] bg-white/95 px-5 py-4 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#161522]/95">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-medium text-[#7655F7] dark:text-[#A78BFA]">
                  {selectedProject.category}
                </span>
                <span aria-hidden="true" className="text-[#A1A1AA]">
                  ·
                </span>
                <span className="font-mono text-[#525260] tabular-nums dark:text-[#A1A1AA]">
                  {selectedProject.year}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] text-[#11101C] transition-colors hover:border-[#7655F7]/50 dark:border-white/[0.08] dark:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08]">
              <ProjectVisual type={selectedProject.visualType} />
            </div>

            <div className="p-6">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-[#11101C] dark:text-white"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-black/[0.06] bg-[#F8F7FC] px-2.5 py-0.5 font-mono text-xs text-[#3F3F4C] dark:border-white/[0.08] dark:bg-[#101019] dark:text-[#D4D4D8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
                {selectedProject.summary}
              </p>

              <div className="mt-6 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
                <h4 className="font-display text-sm font-semibold text-[#11101C] dark:text-white">
                  Architecture &amp; Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525260] dark:text-[#A1A1AA]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7655F7] dark:text-[#A78BFA]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-black/[0.08] px-4 py-2 text-sm font-medium text-[#11101C] whitespace-nowrap shrink-0 transition-colors hover:bg-black/[0.04] dark:border-white/[0.08] dark:text-white dark:hover:bg-white/[0.05]"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#7655F7] px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#6845F5]"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
