import {
  ArrowUpRight,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Sparkles,
  Terminal,
  Code2,
} from 'lucide-react';
import { PROFILE, SUMMARY_METRICS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-black/[0.06] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 dark:border-white/[0.08]"
    >
      {/* Subtle Ambient Midnight Violet Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-ambient-drift absolute -top-28 left-1/4 h-80 w-80 rounded-full bg-[#7655F7]/14 blur-[110px] dark:bg-[#7655F7]/20" />
        <div className="animate-ambient-drift absolute -bottom-24 right-1/6 h-72 w-72 rounded-full bg-[#A78BFA]/12 blur-[100px] dark:bg-[#A78BFA]/15" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Intro, Role Gradient, Buttons & Links */}
          <Reveal immediate className="lg:col-span-7">
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#7655F7]/25 bg-[#7655F7]/[0.08] px-3 py-1.5 text-xs font-medium text-[#5B3CE0] dark:border-[#7655F7]/30 dark:bg-[#7655F7]/12 dark:text-[#C4B5FD]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A78BFA] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7655F7] dark:bg-[#A78BFA]" />
              </span>
              <span className="whitespace-nowrap">{PROFILE.availability}</span>
            </div>

            {/* Headline */}
            <h1 className="mt-5 font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#11101C] text-balance dark:text-white">
              Hi, I&apos;m {PROFILE.name}.
            </h1>

            <p className="mt-2 font-display text-[clamp(1.35rem,2.6vw,2.1rem)] font-semibold leading-snug tracking-tight">
              <span className="bg-gradient-to-r from-[#7655F7] via-[#9B7BFF] to-[#A78BFA] bg-clip-text text-transparent dark:from-[#8B6FFF] dark:via-[#A78BFA] dark:to-[#DDD6FE]">
                {PROFILE.roleHighlight}
              </span>
            </p>

            {/* Short Professional Intro */}
            <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#525260] dark:text-[#A1A1AA]">
              {PROFILE.bio}
            </p>

            {/* Prominent Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7655F7] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_8px_24px_-6px_rgba(118,85,247,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6845F5] hover:shadow-[0_12px_28px_-6px_rgba(118,85,247,0.68)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7]"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="/resume.pdf"
                download="Hanish_Aradhya_G_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-black/[0.1] bg-white/80 px-5 py-2.5 text-sm font-medium text-[#11101C] whitespace-nowrap shrink-0 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7655F7]/45 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] dark:border-white/[0.1] dark:bg-[#161522]/85 dark:text-white dark:hover:border-[#A78BFA]/45 dark:hover:bg-[#1B1A2A]"
              >
                <Download className="h-4 w-4 text-[#7655F7] dark:text-[#A78BFA]" />
                <span>Download Resume</span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-black/[0.1] bg-white/80 px-5 py-2.5 text-sm font-medium text-[#11101C] whitespace-nowrap shrink-0 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7655F7]/45 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] dark:border-white/[0.1] dark:bg-[#161522]/85 dark:text-white dark:hover:border-[#A78BFA]/45 dark:hover:bg-[#1B1A2A]"
              >
                <ExternalLink className="h-4 w-4 text-[#7655F7] dark:text-[#A78BFA]" />
                <span>View Resume</span>
              </a>
            </div>

            {/* GitHub & LinkedIn Links */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-[#525260] transition-colors duration-150 hover:text-[#7655F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] dark:text-[#A1A1AA] dark:hover:text-[#A78BFA]"
              >
                <Github className="h-4 w-4" />
                <span className="font-medium">GitHub</span>
              </a>

              <span aria-hidden="true" className="text-[#525260]/40 dark:text-[#A1A1AA]/30">
                /
              </span>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-[#525260] transition-colors duration-150 hover:text-[#7655F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] dark:text-[#A1A1AA] dark:hover:text-[#A78BFA]"
              >
                <Linkedin className="h-4 w-4" />
                <span className="font-medium">LinkedIn</span>
              </a>

              <span aria-hidden="true" className="text-[#525260]/40 dark:text-[#A1A1AA]/30">
                /
              </span>

              <span className="text-xs sm:text-sm text-[#525260] dark:text-[#A1A1AA]">
                {PROFILE.location}
              </span>
            </div>
          </Reveal>

          {/* Right Column: Creative Developer-Themed Visual */}
          <Reveal immediate delayMs={90} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-black/[0.08] bg-[#101019] p-4 sm:p-6 shadow-[0_24px_60px_-15px_rgba(118,85,247,0.22)] dark:border-white/[0.08]">
              {/* Abstract Violet Gradient Glow Inside Visual */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#7655F7]/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-[#A78BFA]/20 blur-3xl"
              />

              {/* Subtle Neural Topology Grid SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 280"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              >
                <defs>
                  <linearGradient id="violetEdge" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#7655F7" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
                <path
                  d="M 28 45 L 130 95 L 250 48 L 330 118"
                  fill="none"
                  stroke="url(#violetEdge)"
                  strokeWidth="1"
                />
                <path
                  d="M 45 215 L 148 165 L 265 225 L 330 118"
                  fill="none"
                  stroke="url(#violetEdge)"
                  strokeWidth="1"
                />
                <circle cx="28" cy="45" r="3" fill="#A78BFA" />
                <circle cx="130" cy="95" r="3" fill="#7655F7" />
                <circle cx="250" cy="48" r="3" fill="#A78BFA" />
                <circle cx="330" cy="118" r="3" fill="#7655F7" />
                <circle cx="148" cy="165" r="3" fill="#A78BFA" />
              </svg>

              {/* Floating Tech Symbols Row (Bounded cleanly inside frame) */}
              <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="animate-violet-float inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#161522]/90 px-2.5 py-1.5 text-[11px] font-mono text-[#E4E4E7] backdrop-blur-md">
                  <Code2 className="h-3.5 w-3.5 text-[#A78BFA]" />
                  <span>React · TypeScript</span>
                </div>
                <div className="animate-violet-float-delayed inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#161522]/90 px-2.5 py-1.5 text-[11px] font-mono text-[#E4E4E7] backdrop-blur-md">
                  <Cpu className="h-3.5 w-3.5 text-[#7655F7]" />
                  <span>Python · AI/ML</span>
                </div>
              </div>

              {/* Code Editor / Terminal Card */}
              <div className="relative z-10 overflow-hidden rounded-xl border border-white/[0.08] bg-[#161522]/95 backdrop-blur-md">
                {/* Editor Top Chrome */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#101019]/80 px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#7655F7]/80" />
                  </div>
                  <span className="font-mono text-[11px] text-[#A1A1AA]">
                    developer_profile.ts
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
                </div>

                {/* Code Block */}
                <div className="p-4 font-mono text-xs leading-relaxed text-[#E4E4E7]">
                  <p>
                    <span className="text-[#A78BFA]">const</span>{' '}
                    <span className="text-white">engineer</span>{' '}
                    <span className="text-[#A1A1AA]">=</span> {'{'}
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">name:</span>{' '}
                    <span className="text-[#C4B5FD]">&apos;Hanish Aradhya G&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">university:</span>{' '}
                    <span className="text-[#C4B5FD]">&apos;REVA University&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">track:</span>{' '}
                    <span className="text-[#C4B5FD]">&apos;B.Tech CSE (AIML)&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#A1A1AA]">stack:</span> [
                    <span className="text-[#93C5FD]">&apos;React&apos;</span>,{' '}
                    <span className="text-[#93C5FD]">&apos;Python&apos;</span>,{' '}
                    <span className="text-[#93C5FD]">&apos;PostgreSQL&apos;</span>],
                  </p>
                  <p>{'}'};</p>
                </div>

                {/* Terminal Output Strip */}
                <div className="border-t border-white/[0.08] bg-[#09090F]/90 px-4 py-2.5 font-mono text-[11px] text-[#A1A1AA]">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-[#7655F7]" />
                    <span className="truncate text-[#D4D4D8]">
                      building full-stack apps &amp; applied ML systems
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Floating Tech Node */}
              <div className="relative z-10 mt-3 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#161522]/90 px-2.5 py-1.5 text-[11px] font-mono text-[#E4E4E7] backdrop-blur-md">
                  <Database className="h-3.5 w-3.5 text-[#A78BFA]" />
                  <span>Supabase · SQL</span>
                </div>
                <span className="font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                  Bengaluru · IN
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Summary Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-black/[0.06] rounded-2xl border border-black/[0.08] bg-white/75 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#101019]/80">
          {SUMMARY_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-4 sm:px-6 sm:py-5">
              <p className="text-xs font-medium text-[#525260] dark:text-[#A1A1AA]">
                {metric.label}
              </p>
              <p className="mt-1 font-display text-base sm:text-lg font-semibold text-[#11101C] tabular-nums dark:text-white">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
