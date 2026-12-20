import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { OPEN_SOURCE } from '../constants';
import { INDEX_COPY, SUPERDOC_ENTRY } from '../data/projectIndex';
import { SKILLS_COPY } from '../data/skills';
import InlineProjectFigure from './work/InlineProjectFigure';

export default function OpenSource() {
  const [fromSkills, setFromSkills] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const st = window.history.state as { fromSkills?: boolean; targetProjectId?: string } | null;
    return Boolean(st?.fromSkills && st?.targetProjectId === 'superdoc');
  });

  useEffect(() => {
    const onOriginChange = (event: Event) => {
      const detail = (event as CustomEvent<{ fromSkills?: boolean }>).detail;
      setFromSkills(Boolean(detail?.fromSkills));
    };
    window.addEventListener('portfolio:origin-change', onOriginChange);
    return () => window.removeEventListener('portfolio:origin-change', onOriginChange);
  }, []);

  const handleBack = () => {
    window.dispatchEvent(new CustomEvent('portfolio:back-to-projects'));
  };

  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="scroll-mt-20 border-t border-line bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[68px]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.09em] text-subtle">
            <span className="text-[var(--court-art)]">Open source</span>
            <span aria-hidden="true">·</span>
            <span>{OPEN_SOURCE.date}</span>
            <span aria-hidden="true">·</span>
            <span className="normal-case tracking-normal text-fg">{OPEN_SOURCE.project}</span>
          </div>

          <button
            type="button"
            onClick={handleBack}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[14.5px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{fromSkills ? SKILLS_COPY.returnLabel : INDEX_COPY.return}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-[var(--court-art)] pt-6 lg:grid-cols-2 lg:items-start lg:gap-0">
          <div className="space-y-4 lg:pr-10">
            <h2
              id="open-source-title"
              tabIndex={-1}
              className="scroll-mt-20 font-display text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-fg focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--court-art)] sm:text-[30px]"
            >
              {SUPERDOC_ENTRY.title}
            </h2>

            <p className="max-w-[54ch] font-serif text-[18px] leading-[1.45] text-fg/92">
              {SUPERDOC_ENTRY.question}
            </p>

            <p className="max-w-[56ch] font-sans text-[16px] leading-[1.65] text-muted">
              {SUPERDOC_ENTRY.note}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-1">
              {SUPERDOC_ENTRY.allEvidence.map((proof) => (
                <a
                  key={proof.key}
                  href={proof.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85 sm:text-[16px]"
                >
                  <span>{proof.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {SUPERDOC_ENTRY.figure && (
            <div className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:border-line lg:pt-0 lg:pl-10">
              <InlineProjectFigure figure={SUPERDOC_ENTRY.figure} headingLevel="h3" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
