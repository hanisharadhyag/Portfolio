import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Resume', href: '#resume', id: 'resume' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveId('home');
        return;
      }

      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = link.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/[0.06] bg-[#F8F7FC]/80 backdrop-blur-xl transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#09090F]/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: HAG Monogram Logo */}
        <a
          href="#home"
          aria-label="Hanish Aradhya G — Home"
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7655F7]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#7655F7]/35 bg-[#7655F7]/10 font-display text-xs font-bold tracking-wider text-[#7655F7] transition-colors duration-200 group-hover:border-[#A78BFA]/60 group-hover:bg-[#7655F7]/20 dark:text-[#A78BFA]">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-[#11101C] dark:text-white">
            Hanish Aradhya G
          </span>
        </a>

        {/* Center: 7 Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7655F7] ${
                  isActive
                    ? 'text-[#11101C] dark:text-white'
                    : 'text-[#525260] hover:text-[#11101C] dark:text-[#A1A1AA] dark:hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#7655F7] to-[#A78BFA] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] bg-white/80 text-[#11101C] transition-colors duration-150 hover:border-[#7655F7]/50 hover:text-[#7655F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] dark:border-white/[0.08] dark:bg-[#161522]/80 dark:text-[#A1A1AA] dark:hover:border-[#7655F7]/50 dark:hover:text-[#A78BFA]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] bg-white/80 text-[#11101C] transition-colors duration-150 hover:border-[#7655F7]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7655F7] lg:hidden dark:border-white/[0.08] dark:bg-[#161522]/80 dark:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-black/[0.06] bg-[#F8F7FC]/95 px-4 pb-5 pt-2 backdrop-blur-xl lg:hidden dark:border-white/[0.08] dark:bg-[#09090F]/95"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col divide-y divide-black/[0.06] dark:divide-white/[0.06]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#7655F7] dark:text-[#A78BFA]'
                      : 'text-[#272734] hover:text-[#7655F7] dark:text-[#A1A1AA] dark:hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7655F7] dark:bg-[#A78BFA]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
