import { useEffect, useState } from 'react';
import { ArrowUpRight, Contrast, Menu, X } from 'lucide-react';
import type { ThemeMode } from '../App';
import { PERSONAL_INFO } from '../constants';
import AcMark from './court/AcMark';

const NAV_LINKS = [
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const targets = ['#home', ...NAV_LINKS.map((link) => link.href)]
      .map((selector) => document.querySelector(selector))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const isBlueprint = theme === 'warm-ink';
  const toggleLabel = isBlueprint ? 'Switch to Paper theme' : 'Switch to Blueprint theme';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-canvas/95 backdrop-blur-sm transition-colors duration-150">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-[68px]">
        <div className="flex items-center gap-8 lg:gap-12">
          <a
            href="#home"
            aria-label={`${PERSONAL_INFO.name} — Home`}
            className="inline-flex min-h-[44px] items-center text-[var(--court-art)] transition-opacity hover:opacity-80"
          >
            <AcMark className="h-[24px] w-auto sm:h-[26px]" />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] font-medium md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex min-h-[44px] items-center transition-colors ${
                    isActive
                      ? 'text-fg underline decoration-[var(--court-art)] decoration-2 underline-offset-8'
                      : 'text-fg/85 hover:text-[var(--court-art)]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={toggleLabel}
            title={toggleLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-fg transition-colors hover:bg-surface-raised"
          >
            <Contrast
              size={19}
              aria-hidden="true"
              className={isBlueprint ? 'rotate-180 transition-transform' : 'transition-transform'}
            />
          </button>

          <span className="hidden h-5 w-px bg-line md:block" aria-hidden="true" />

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-1 text-[15px] font-medium text-fg transition-colors hover:text-[var(--court-art)] md:inline-flex"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-[var(--court-pill-bg)] px-4 text-[14px] font-medium text-[var(--court-pill-fg)] transition-opacity hover:opacity-90 sm:px-5"
          >
            <span>Email me</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-fg transition-colors hover:bg-surface-raised md:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-canvas px-5 py-3 text-base md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-md px-3 font-medium transition-colors ${
                    active === link.href
                      ? 'bg-surface text-[var(--court-art)]'
                      : 'text-fg hover:bg-surface'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="border-t border-line pt-1">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-md px-3 font-medium text-fg hover:bg-surface"
              >
                <span>GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 font-medium text-muted hover:bg-surface hover:text-fg"
              >
                Contact form &amp; copy email
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
