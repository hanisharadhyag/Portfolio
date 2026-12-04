import {
  Award,
  Code2,
  Cpu,
  Database,
  Globe,
  Terminal,
  Wrench,
  GitBranch,
  Layers,
  Server,
} from 'lucide-react';
import { CERTIFICATIONS, SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';
import Reveal from './Reveal';

function getGroupIcon(id: SkillGroup['id']) {
  switch (id) {
    case 'programming':
      return Terminal;
    case 'web':
      return Globe;
    case 'databases':
      return Database;
    case 'tools':
      return Wrench;
  }
}

function getSkillIcon(name: string) {
  switch (name) {
    case 'C':
    case 'C++':
      return Cpu;
    case 'Python':
      return Terminal;
    case 'SQL':
    case 'PostgreSQL':
    case 'Supabase':
      return Server;
    case 'Git':
    case 'GitHub':
      return GitBranch;
    case 'React':
    case 'Vite':
      return Layers;
    default:
      return Code2;
  }
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-black/[0.06] bg-white/40 py-14 sm:py-20 dark:border-white/[0.08] dark:bg-[#101019]/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-[#7655F7] dark:text-[#A78BFA]">
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#11101C] text-balance dark:text-white">
            Technical Skills &amp; Certifications
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
            Organized across programming languages, modern web development, relational databases, and shipping workflows.
          </p>
        </Reveal>

        {/* 4 Skill Category Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, groupIdx) => {
            const GroupIcon = getGroupIcon(group.id);
            return (
              <Reveal key={group.id} delayMs={groupIdx * 50} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-black/[0.08] bg-white p-6 transition-all duration-200 hover:border-[#7655F7]/35 dark:border-white/[0.08] dark:bg-[#161522] dark:hover:border-[#7655F7]/45">
                  <div className="flex items-start justify-between gap-4 border-b border-black/[0.06] pb-4 dark:border-white/[0.08]">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#11101C] dark:text-white">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#525260] dark:text-[#A1A1AA]">
                        {group.description}
                      </p>
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#7655F7]/25 bg-[#7655F7]/10 text-[#7655F7] dark:text-[#A78BFA]">
                      <GroupIcon className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Elegant Tech Badges Grid (no percentage bars) */}
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {group.items.map((skill) => {
                      const SkillIcon = getSkillIcon(skill.name);
                      return (
                        <div
                          key={skill.name}
                          className="flex items-center gap-3 rounded-xl border border-black/[0.06] bg-[#F8F7FC] px-3.5 py-2.5 transition-colors duration-150 hover:border-[#7655F7]/35 dark:border-white/[0.07] dark:bg-[#101019] dark:hover:border-[#7655F7]/40"
                        >
                          <SkillIcon className="h-4 w-4 shrink-0 text-[#7655F7] dark:text-[#A78BFA]" />
                          <div className="min-w-0">
                            <p className="font-display text-sm font-semibold text-[#11101C] whitespace-nowrap dark:text-white">
                              {skill.name}
                            </p>
                            <p className="truncate text-[11px] text-[#525260] dark:text-[#A1A1AA]">
                              {skill.context}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="mt-12 pt-10 border-t border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-[#7655F7] dark:text-[#A78BFA]" />
            <h3 className="font-display text-xl font-semibold text-[#11101C] dark:text-white">
              Certifications
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} delayMs={idx * 60} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7655F7]/45 hover:shadow-[0_14px_34px_-14px_rgba(118,85,247,0.28)] dark:border-white/[0.08] dark:bg-[#161522] dark:hover:border-[#7655F7]/50">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-medium text-[#7655F7] dark:text-[#A78BFA]">
                        {cert.issuer}
                      </span>
                      <span className="rounded-md border border-black/[0.06] bg-[#F8F7FC] px-2 py-0.5 text-[11px] font-medium text-[#525260] dark:border-white/[0.08] dark:bg-[#101019] dark:text-[#A1A1AA]">
                        {cert.category}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-base font-semibold leading-snug text-[#11101C] dark:text-white">
                      {cert.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
                    {cert.focus}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
