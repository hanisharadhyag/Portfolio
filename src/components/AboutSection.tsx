import { Layers, BrainCircuit, TerminalSquare } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

const FOCUS_PILLARS = [
  {
    icon: Layers,
    title: 'Full-Stack Web Systems',
    description:
      'Building clean React & Vite applications backed by structured PostgreSQL and Supabase schemas.',
  },
  {
    icon: BrainCircuit,
    title: 'Applied AI & Computer Vision',
    description:
      'Exploring Python NLP pipelines, automated resume analysis, and 2D object detection workflows.',
  },
  {
    icon: TerminalSquare,
    title: 'Core Systems & IoT',
    description:
      'Strong foundations in C, C++, SQL record engines, and real-time I2C sensor telemetry.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-black/[0.06] bg-white/40 py-14 sm:py-20 dark:border-white/[0.08] dark:bg-[#101019]/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Prose */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wide text-[#7655F7] dark:text-[#A78BFA]">
              About
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#11101C] text-balance dark:text-white">
              Engineering practical web apps and intelligent systems.
            </h2>
            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Three Focus Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {FOCUS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="group flex flex-col gap-3 rounded-2xl border border-black/[0.08] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7655F7]/40 hover:shadow-[0_12px_32px_-12px_rgba(118,85,247,0.22)] sm:flex-row sm:items-start sm:gap-4 dark:border-white/[0.08] dark:bg-[#161522] dark:hover:border-[#7655F7]/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7655F7]/25 bg-[#7655F7]/10 text-[#7655F7] transition-colors group-hover:bg-[#7655F7]/20 dark:text-[#A78BFA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#11101C] dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
