import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  ALL_SKILL_ROW_IDS,
  SKILL_GROUPS_DATA,
  SKILLS_COPY,
  SKILLS_INITIAL_OPEN,
} from '../data/skills';
import type {
  JumpFromSkillsDetail,
  ResolvedSkillRow,
  RestoreSkillsDetail,
} from '../data/skills';
import SkillExample from './work/SkillExample';

const DESKTOP_COLS =
  'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,0.95fr)] lg:gap-x-8';

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIds, setOpenIds] = useState<string[]>(() => [...SKILLS_INITIAL_OPEN]);
  const pendingRestoreRef = useRef<RestoreSkillsDetail | null>(null);
  const [restoreTick, setRestoreTick] = useState(0);

  const openSet = new Set(openIds);
  const allOpen =
    ALL_SKILL_ROW_IDS.length > 0 && ALL_SKILL_ROW_IDS.every((id) => openSet.has(id));

  const toggleRow = useCallback((id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const closeRowAndFocus = useCallback((id: string) => {
    setOpenIds((prev) => prev.filter((item) => item !== id));
    const btn = document.getElementById(`skill-btn-${id}`);
    btn?.focus();
  }, []);

  const handleToggleAll = () => {
    setOpenIds(allOpen ? [] : [...ALL_SKILL_ROW_IDS]);
  };

  // Listen for restoration requests dispatched by the Phase 4B navigation coordinator.
  useEffect(() => {
    const onRestore = (event: Event) => {
      const detail = (event as CustomEvent<RestoreSkillsDetail>).detail;
      if (!detail) return;
      pendingRestoreRef.current = detail;
      setOpenIds(detail.openSkillIds);
      setRestoreTick((t) => t + 1);
    };
    window.addEventListener('portfolio:restore-skills', onRestore);
    return () => window.removeEventListener('portfolio:restore-skills', onRestore);
  }, []);

  // Scroll the exact project link back to its prior visual offset and restore focus.
  useEffect(() => {
    const restore = pendingRestoreRef.current;
    if (!restore) return;
    const raf = requestAnimationFrame(() => {
      const linkEl = sectionRef.current?.querySelector<HTMLElement>(
        `[data-skill-project-link="${restore.skillId}"]`,
      );
      if (linkEl) {
        const rect = linkEl.getBoundingClientRect();
        const delta = rect.top - restore.linkOffsetTop;
        window.scrollTo({
          top: Math.max(0, window.scrollY + delta),
          behavior: 'auto',
        });
        linkEl.focus({ preventScroll: true });
      }
      pendingRestoreRef.current = null;
    });
    return () => cancelAnimationFrame(raf);
  }, [openIds, restoreTick]);

  const handleProjectJump = (row: ResolvedSkillRow, linkEl: HTMLAnchorElement) => {
    const detail: JumpFromSkillsDetail = {
      skillId: row.id,
      projectId: row.projectId,
      anchor: row.project.anchor,
      openSkillIds: openIds,
      originalUrl: window.location.href,
      linkOffsetTop: linkEl.getBoundingClientRect().top,
      scrollY: window.scrollY,
    };
    window.dispatchEvent(new CustomEvent<JumpFromSkillsDetail>('portfolio:jump-from-skills', { detail }));
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-20 border-t border-line bg-canvas py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[68px]">
        {/* Section header aligned with hero margins */}
        <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end sm:pb-7">
          <div className="space-y-2">
            <h2
              id="skills-title"
              tabIndex={-1}
              className="scroll-mt-20 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-fg focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--court-art)]"
            >
              {SKILLS_COPY.heading}
              <span className="text-[var(--court-axis)]" aria-hidden="true">
                .
              </span>
            </h2>
            <p className="max-w-[56ch] font-sans text-[16px] leading-[1.55] text-muted sm:text-[17px]">
              {SKILLS_COPY.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start px-1 font-sans text-[15px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80 sm:self-end"
          >
            {allOpen ? (
              <>
                <Minus size={15} aria-hidden="true" />
                <span>{SKILLS_COPY.collapseAll}</span>
              </>
            ) : (
              <>
                <Plus size={15} aria-hidden="true" />
                <span>{SKILLS_COPY.expandAll}</span>
              </>
            )}
          </button>
        </div>

        {/* Three ordered skill groups */}
        <div className="space-y-12 sm:space-y-14">
          {SKILL_GROUPS_DATA.map((group) => {
            const countLabel =
              group.rows.length === 1 ? '1 SKILL' : `${group.rows.length} SKILLS`;

            return (
              <div key={group.title} className="border-t border-[var(--court-art)] pt-5">
                {/* Group header */}
                <div className="flex items-baseline justify-between gap-4 pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[13px] font-medium tabular-nums text-[var(--court-art)]">
                      {group.numberLabel}
                    </span>
                    <h3 className="font-display text-[21px] font-bold leading-snug tracking-[-0.025em] text-fg sm:text-[24px]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="hidden shrink-0 font-mono text-[12px] tracking-[0.09em] text-subtle sm:inline">
                    {countLabel}
                  </span>
                </div>

                {/* Desktop column headers */}
                <div
                  aria-hidden="true"
                  className={`hidden border-b border-line pb-2.5 pl-7 font-mono text-[12px] uppercase tracking-[0.09em] text-subtle ${DESKTOP_COLS}`}
                >
                  <span>{SKILLS_COPY.columns[0]}</span>
                  <span>{SKILLS_COPY.columns[1]}</span>
                  <span>{SKILLS_COPY.columns[2]}</span>
                </div>

                {/* Skill rows */}
                <div className="divide-y divide-line border-t border-line border-b border-b-line lg:border-t-0">
                  {group.rows.map((row) => {
                    const isOpen = openSet.has(row.id);
                    const btnId = `skill-btn-${row.id}`;
                    const panelId = `skill-panel-${row.id}`;

                    return (
                      <article key={row.id} className="relative">
                        {/* Summary row: always visible usage + evidence links kept outside the disclosure button */}
                        <div
                          className={`grid grid-cols-1 gap-y-2 py-4 lg:items-start lg:py-5 ${DESKTOP_COLS}`}
                        >
                          {/* Column 1: native skill disclosure button */}
                          <div className="flex items-start justify-between gap-3">
                            <button
                              id={btnId}
                              type="button"
                              aria-expanded={isOpen}
                              aria-controls={panelId}
                              onClick={() => toggleRow(row.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Escape' && isOpen) {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  closeRowAndFocus(row.id);
                                }
                              }}
                              className="group flex min-h-[44px] w-full items-start justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--court-art)] lg:justify-start"
                            >
                              <span
                                aria-hidden="true"
                                className="hidden h-[24px] w-[18px] shrink-0 items-center justify-center text-fg lg:inline-flex"
                              >
                                {isOpen ? (
                                  <Minus size={15} className="text-[var(--court-art)]" />
                                ) : (
                                  <Plus
                                    size={15}
                                    className="transition-colors group-hover:text-[var(--court-art)]"
                                  />
                                )}
                              </span>
                              <span
                                className={`font-display text-[17px] font-bold leading-[1.3] tracking-[-0.02em] transition-colors sm:text-[18px] ${
                                  isOpen
                                    ? 'text-[var(--court-art)]'
                                    : 'text-fg group-hover:text-[var(--court-art)]'
                                }`}
                              >
                                {row.skill}
                              </span>
                              <span
                                aria-hidden="true"
                                className="inline-flex h-6 w-6 shrink-0 items-center justify-end text-fg lg:hidden"
                              >
                                {isOpen ? (
                                  <Minus size={16} className="text-[var(--court-art)]" />
                                ) : (
                                  <Plus size={16} />
                                )}
                              </span>
                            </button>
                          </div>

                          {/* Column 2: How I used it (always visible, >= 16 px) */}
                          <p className="font-sans text-[16px] leading-[1.55] text-fg/90 lg:pt-1">
                            {row.use}
                          </p>

                          {/* Column 3: Project link above first proof link */}
                          <div className="flex flex-col items-start pt-0.5 lg:pt-0">
                            <a
                              href={row.project.anchor}
                              data-skill-project-link={row.id}
                              onClick={(e) => {
                                e.preventDefault();
                                handleProjectJump(row, e.currentTarget);
                              }}
                              className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[15px] font-bold text-fg underline-offset-4 transition-colors hover:text-[var(--court-art)] hover:underline sm:text-[16px]"
                            >
                              <span>{row.project.title}</span>
                              <ArrowUp size={14} aria-hidden="true" className="shrink-0" />
                            </a>

                            {row.primaryProof && (
                              <a
                                href={row.primaryProof.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="-mt-1 inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85 sm:text-[16px]"
                              >
                                <span>{row.primaryProof.label}</span>
                                <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Stable hidden panel container keeps aria-controls valid even when closed */}
                        <div
                          id={panelId}
                          hidden={!isOpen}
                          onKeyDown={(e) => {
                            if (e.key === 'Escape') {
                              e.stopPropagation();
                              closeRowAndFocus(row.id);
                            }
                          }}
                        >
                          {isOpen && (
                            <div className="relative pb-6 pt-2 lg:pb-7 lg:pt-1">
                              {/* Decorative desktop elbow + horizontal rule (zero JS, static) */}
                              <div aria-hidden="true" className="relative hidden lg:block lg:h-6">
                                <span className="absolute top-[-16px] bottom-[4px] left-[8px] w-px bg-[var(--court-art)]/70" />
                                <span className="absolute right-0 bottom-[4px] left-[8px] h-px bg-[var(--court-art)]/70" />
                              </div>

                              {/* 3 connected stages: Example -> What I checked -> What I learned */}
                              <div
                                className={`relative grid grid-cols-1 gap-6 pl-6 lg:gap-y-0 lg:pl-0 ${DESKTOP_COLS}`}
                              >
                                {/* Mobile vertical decorative rail */}
                                <span
                                  aria-hidden="true"
                                  className="absolute top-[10px] bottom-[10px] left-[5px] w-px bg-[var(--court-art)]/70 lg:hidden"
                                />

                                {/* Stage 1: Example */}
                                <div className="relative lg:pl-7 lg:pt-2">
                                  <span
                                    aria-hidden="true"
                                    className="absolute top-[5px] left-[-23px] h-[9px] w-[9px] rounded-full border-[1.5px] border-[var(--court-art)] bg-canvas lg:top-[-9px] lg:left-[28px]"
                                  />
                                  <SkillExample example={row.example} />
                                </div>

                                {/* Stage 2: What I checked (+ secondary proof link if present) */}
                                <div className="relative space-y-2 lg:pt-2">
                                  <span
                                    aria-hidden="true"
                                    className="absolute top-[5px] left-[-23px] h-[9px] w-[9px] rounded-full bg-[var(--court-axis)] lg:top-[-9px] lg:left-0"
                                  />
                                  <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
                                    {SKILLS_COPY.checkLabel}
                                  </div>
                                  <p className="font-sans text-[16px] leading-[1.6] text-fg/92">
                                    {row.check}
                                  </p>
                                  {row.secondaryProofs.map((proof) => (
                                    <div key={proof.key} className="pt-0.5">
                                      <a
                                        href={proof.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85 sm:text-[16px]"
                                      >
                                        <span>{proof.label}</span>
                                        <ArrowUpRight
                                          size={14}
                                          aria-hidden="true"
                                          className="shrink-0"
                                        />
                                      </a>
                                    </div>
                                  ))}
                                </div>

                                {/* Stage 3: What I learned */}
                                <div className="relative space-y-2 lg:pt-2">
                                  <span
                                    aria-hidden="true"
                                    className="absolute top-[5px] left-[-23px] h-[9px] w-[9px] rounded-full border-[1.5px] border-[var(--court-art)] bg-canvas lg:top-[-9px] lg:left-0"
                                  />
                                  <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
                                    {SKILLS_COPY.lessonLabel}
                                  </div>
                                  <p className="font-serif text-[16px] italic leading-[1.6] text-fg sm:text-[17px]">
                                    {row.lesson}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
