import type { MouseEvent } from 'react';
import type { ThemeMode } from '../App';
import { PROFILE_AVAILABILITY } from '../data/profile';
import CourtInType from './court/CourtInType';

interface HeroProps {
  theme: ThemeMode;
}

export default function Hero({ theme }: HeroProps) {
  const handleContactClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const contact = document.getElementById('contact');
    if (!contact) return;

    e.preventDefault();
    const url = new URL(window.location.href);
    url.hash = '#contact';
    window.history.pushState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    contact.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    if (contact.tabIndex < 0) {
      contact.setAttribute('tabindex', '-1');
    }
    contact.focus({ preventScroll: true });
  };

  return (
    <section id="home" aria-labelledby="hero-title" className="bg-canvas pt-6 pb-8 sm:pt-7 sm:pb-10 lg:pt-8 lg:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[68px]">
        {/* Identity masthead — name/role left, single concise research statement right */}
        <div className="grid grid-cols-1 gap-4 pb-5 md:grid-cols-12 md:items-end md:gap-8 lg:pb-[18px]">
          <div className="md:col-span-7">
            <h1
              id="hero-title"
              className="font-display text-[clamp(2.35rem,4.5vw,4.15rem)] font-bold leading-[1.02] tracking-[-0.04em] text-fg"
            >
              Anuj Chaudhary
              <span className="text-[var(--court-axis)]" aria-hidden="true">
                .
              </span>
            </h1>
            <div className="mt-2 flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-[18px] sm:gap-y-1">
              <p className="font-sans text-[17px] font-medium leading-snug text-fg sm:text-[19px]">
                Machine Learning &amp; AI Engineer
              </p>

              {PROFILE_AVAILABILITY.openToWork && (
                <a
                  href="#contact"
                  onClick={handleContactClick}
                  className="availability-badge-link group -my-[6px] inline-flex min-h-[44px] shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-secondary)]"
                >
                  <span
                    className="availability-badge-pill inline-flex h-[32px] items-center gap-2 rounded-full border px-3 font-sans text-[14px] font-semibold leading-none tracking-[-0.005em] whitespace-nowrap transition-colors duration-150 motion-reduce:transition-none"
                    style={{
                      backgroundColor: 'var(--availability-bg)',
                      color: 'var(--availability-fg)',
                      borderColor: 'var(--availability-border)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--availability-dot)' }}
                    />
                    <span>{PROFILE_AVAILABILITY.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-[13px] leading-none opacity-85 transition-transform duration-150 group-hover:translate-x-[1px] group-hover:translate-y-[1px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    >
                      ↘
                    </span>
                  </span>
                </a>
              )}
            </div>
          </div>

          <p className="max-w-[38ch] font-sans text-[16px] leading-[1.52] text-muted md:col-span-5 md:justify-self-end lg:text-[17px]">
            I train language models on Indian court judgments. I study what they miss in long
            documents and how to check their answers against the source.
          </p>
        </div>

        {/* Fine drafting rule with subtle end ticks */}
        <div className="court-rule-ticks" aria-hidden="true" />

        {/* Opening interactive demonstration: Court in Type */}
        <CourtInType theme={theme} />
      </div>
    </section>
  );
}
