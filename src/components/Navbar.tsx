import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../App';
import { PERSONAL_INFO } from '../constants';

const NAV_LINKS = [
  { name: 'Work', href: '#projects' },
  { name: 'Approach', href: '#approach' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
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

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-canvas/90 backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-[840px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          className="font-serif text-lg font-medium tracking-tight text-fg transition-colors hover:text-accent-text"
        >
          {PERSONAL_INFO.name}
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-1 transition-colors ${
                    isActive
                      ? 'text-fg underline decoration-accent-text decoration-1 underline-offset-8'
                      : 'text-muted hover:text-fg'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'warm-paper' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'warm-paper' ? 'Dark theme (Warm Ink)' : 'Light theme (Warm Paper)'}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            {theme === 'warm-paper' ? (
              <Moon size={15} aria-hidden="true" />
            ) : (
              <Sun size={15} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-fg transition-colors hover:border-line-strong md:hidden"
          >
            {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-canvas px-5 py-3 text-sm md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-2 py-2 transition-colors ${
                    active === link.href
                      ? 'bg-surface font-medium text-accent-text'
                      : 'text-muted hover:bg-surface hover:text-fg'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
