import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-black/[0.06] bg-white py-8 dark:border-white/[0.08] dark:bg-[#09090F]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#525260] dark:text-[#A1A1AA]">
          <span className="font-display font-semibold text-[#11101C] dark:text-white">
            {PROFILE.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">&copy; 2026</span>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#525260] dark:text-[#A1A1AA]"
        >
          <a
            href="#about"
            className="whitespace-nowrap transition-colors hover:text-[#7655F7] dark:hover:text-[#A78BFA]"
          >
            About
          </a>
          <a
            href="#projects"
            className="whitespace-nowrap transition-colors hover:text-[#7655F7] dark:hover:text-[#A78BFA]"
          >
            Projects
          </a>
          <a
            href="#resume"
            className="whitespace-nowrap transition-colors hover:text-[#7655F7] dark:hover:text-[#A78BFA]"
          >
            Resume
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-[#7655F7] dark:hover:text-[#A78BFA]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-[#7655F7] dark:hover:text-[#A78BFA]"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
