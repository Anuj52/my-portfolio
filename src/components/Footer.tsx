import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { PROFILE_FOOTER } from '../data/profile';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas py-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-[68px]">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-display text-[15px] font-bold tracking-[-0.015em] text-fg">
            {PERSONAL_INFO.name}
          </span>
          <span className="font-mono text-[12px] text-subtle">© {YEAR}</span>
        </div>

        <a
          href="#home"
          className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85"
        >
          <span>{PROFILE_FOOTER.topLabel}</span>
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
