import { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { EDUCATION } from '../constants';
import { PROFILE_ABOUT, PROFILE_COURSEWORK_COPY } from '../data/profile';
import type { JumpFromAboutDetail, RestoreAboutDetail } from '../data/profile';
import Experience from './Experience';
import CourseworkSelector from './work/CourseworkSelector';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCode, setSelectedCode] = useState<string>(PROFILE_COURSEWORK_COPY.initial);
  const [methodOpen, setMethodOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const pendingRestoreRef = useRef<RestoreAboutDetail | null>(null);
  const [restoreTick, setRestoreTick] = useState(0);

  // Preserve schooling (excluding the IIT Kanpur degree shown on the main band)
  const schooling = EDUCATION.slice(1);
  const hasAdditionalBackground = schooling.length > 0;

  // Selecting a different course closes the prior Method note and leaves URL/theme/hero unchanged.
  const handleSelectCourse = useCallback((code: string) => {
    setSelectedCode((prev) => {
      if (prev !== code) {
        setMethodOpen(false);
      }
      return code;
    });
  }, []);

  // Listen for restoration requests from the single Phase 4B navigation coordinator.
  useEffect(() => {
    const onRestore = (event: Event) => {
      const detail = (event as CustomEvent<RestoreAboutDetail>).detail;
      if (!detail) return;
      pendingRestoreRef.current = detail;
      setSelectedCode(detail.courseCode);
      setMethodOpen(detail.methodOpen);
      setRestoreTick((t) => t + 1);
    };
    window.addEventListener('portfolio:restore-about', onRestore);
    return () => window.removeEventListener('portfolio:restore-about', onRestore);
  }, []);

  // Restore exact visual offset and project-link focus after Back / Back to About.
  useEffect(() => {
    const restore = pendingRestoreRef.current;
    if (!restore) return;
    const raf = requestAnimationFrame(() => {
      const linkEl = sectionRef.current?.querySelector<HTMLElement>(
        `[data-about-project-link="${restore.courseCode}"]`,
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
  }, [methodOpen, restoreTick, selectedCode]);

  const handleProjectJump = useCallback((detail: JumpFromAboutDetail) => {
    window.dispatchEvent(
      new CustomEvent<JumpFromAboutDetail>('portfolio:jump-from-about', { detail }),
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 border-t border-line bg-canvas py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[68px]">
        {/* About heading left, research paragraph right */}
        <div className="grid grid-cols-1 gap-5 pb-7 md:grid-cols-12 md:items-start md:gap-8 md:pb-8">
          <div className="md:col-span-5">
            <h2
              id="about-title"
              tabIndex={-1}
              className="scroll-mt-20 font-display text-[clamp(2.2rem,4.2vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-fg focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--court-art)]"
            >
              {PROFILE_ABOUT.heading}
              <span className="text-[var(--court-axis)]" aria-hidden="true">
                .
              </span>
            </h2>
          </div>

          <p className="max-w-[60ch] font-sans text-[17px] leading-[1.6] text-fg/92 md:col-span-7 md:pt-1 sm:text-[18px]">
            {PROFILE_ABOUT.intro}
          </p>
        </div>

        {/* Single ruled education band */}
        <div className="flex flex-col gap-1 border-t border-[var(--court-art)] border-b border-b-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
            <span className="font-display text-[17px] font-bold tracking-[-0.015em] text-fg sm:text-[18px]">
              {PROFILE_ABOUT.education.institution}
            </span>
            <span className="font-sans text-[16px] text-muted">
              {PROFILE_ABOUT.education.degree}
            </span>
          </div>
          <span className="shrink-0 font-mono text-[13px] tracking-[0.04em] text-[var(--court-art)]">
            {PROFILE_ABOUT.education.status}
          </span>
        </div>

        {/* Interactive 7-course radio selector */}
        <CourseworkSelector
          selectedCode={selectedCode}
          methodOpen={methodOpen}
          onSelectCourse={handleSelectCourse}
          onToggleMethod={setMethodOpen}
          onProjectJump={handleProjectJump}
        />

        {/* Additional background disclosure (schooling + leadership/certifications, no duplicated degree/courses) */}
        {hasAdditionalBackground && (
          <div className="mt-10 border-t border-line pt-2">
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-controls="additional-background-panel"
              onClick={() => setMoreOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 font-sans text-[15px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-85 sm:text-[16px]"
            >
              {moreOpen ? (
                <Minus size={15} aria-hidden="true" />
              ) : (
                <Plus size={15} aria-hidden="true" />
              )}
              <span>{PROFILE_ABOUT.moreLabel}</span>
            </button>

            <div id="additional-background-panel" hidden={!moreOpen}>
              {moreOpen && (
                <div className="mt-4 space-y-6 border-t border-line pt-5">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-6">
                    <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-subtle sm:col-span-4">
                      Schooling
                    </div>
                    <div className="space-y-1.5 font-sans text-[15px] text-muted sm:col-span-8 sm:text-[16px]">
                      {schooling.map((edu) => (
                        <div key={`${edu.degree}-${edu.year}`}>
                          <span className="font-semibold text-fg">{edu.degree}</span> ·{' '}
                          {edu.institute} ({edu.year}) — {edu.note}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Experience />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
