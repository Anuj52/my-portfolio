import { useLayoutEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  PROFILE_COURSEWORK_COPY,
  RESOLVED_COURSES,
} from '../../data/profile';
import type { JumpFromAboutDetail, ResolvedCourse } from '../../data/profile';

interface CourseworkSelectorProps {
  selectedCode: string;
  methodOpen: boolean;
  onSelectCourse: (code: string) => void;
  onToggleMethod: (open: boolean) => void;
  onProjectJump: (detail: JumpFromAboutDetail) => void;
}

interface CurveGeom {
  width: number;
  height: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** Thin curved desktop connector linking the active radio row to the active question meta. */
function CourseConnector({
  rootEl,
  selectedCode,
  layoutKey,
}: {
  rootEl: HTMLDivElement | null;
  selectedCode: string;
  layoutKey: string;
}) {
  const [geom, setGeom] = useState<CurveGeom | null>(null);

  useLayoutEffect(() => {
    if (!rootEl) return;

    const measure = () => {
      const rootRect = rootEl.getBoundingClientRect();
      const rowEl = rootEl.querySelector<HTMLElement>(`[data-course-row="${selectedCode}"]`);
      const targetEl = rootEl.querySelector<HTMLElement>('[data-course-meta-anchor]');
      if (!rowEl || !targetEl || rootRect.width === 0) {
        setGeom(null);
        return;
      }

      const rRect = rowEl.getBoundingClientRect();
      const tRect = targetEl.getBoundingClientRect();
      const x1 = rRect.right - rootRect.left - 8;
      const y1 = rRect.top + rRect.height / 2 - rootRect.top;
      const x2 = tRect.left - rootRect.left - 10;
      const y2 = tRect.top + tRect.height / 2 - rootRect.top;

      if (x2 <= x1 + 8) {
        setGeom(null);
        return;
      }

      setGeom({
        width: rootRect.width,
        height: Math.max(y1, y2, rootRect.height) + 8,
        x1,
        y1,
        x2,
        y2,
      });
    };

    measure();
    const raf = requestAnimationFrame(measure);
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });
    const ro = new ResizeObserver(measure);
    ro.observe(rootEl);
    window.addEventListener('resize', measure);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [layoutKey, rootEl, selectedCode]);

  if (!geom) return null;
  const mx = geom.x1 + (geom.x2 - geom.x1) * 0.52;
  const d = `M ${geom.x1} ${geom.y1} C ${mx} ${geom.y1}, ${mx} ${geom.y2}, ${geom.x2} ${geom.y2}`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={geom.width}
      height={geom.height}
      viewBox={`0 0 ${geom.width} ${geom.height}`}
      className="pointer-events-none absolute top-0 left-0 z-10 hidden overflow-visible lg:block"
    >
      <path d={d} fill="none" stroke="var(--court-art)" strokeWidth="1.25" />
      <circle
        cx={geom.x1}
        cy={geom.y1}
        r="3.25"
        fill="var(--color-canvas)"
        stroke="var(--court-art)"
        strokeWidth="1.5"
      />
      <circle cx={geom.x2} cy={geom.y2} r="3.25" fill="var(--court-axis)" />
    </svg>
  );
}

function CourseDiagram({ course }: { course: ResolvedCourse }) {
  if (course.diagram.kind === 'layers') {
    const { label, layers, names } = course.diagram;
    const globalPositions = layers
      .map((kind, i) => (kind === 'global' ? i + 1 : null))
      .filter((n): n is number => n !== null);
    const localPositions = layers
      .map((kind, i) => (kind === 'local' ? i + 1 : null))
      .filter((n): n is number => n !== null);

    return (
      <figure className="m-0 space-y-3 pt-1">
        <figcaption className="font-mono text-[12px] uppercase tracking-[0.09em] text-subtle">
          {label}
        </figcaption>

        {/* Accessible 12-layer ordered architecture strip (no attention weights implied) */}
        <ol
          aria-label={`Architecture of ${layers.length} layers in order. ${names.local} at positions ${localPositions.join(', ')}. ${names.global} at positions ${globalPositions.join(', ')}. Shows layer access structure, not measured attention.`}
          className="relative m-0 grid list-none grid-cols-6 gap-y-3 p-0 min-[390px]:grid-cols-12"
        >
          {/* Horizontal axis line on >= 390px */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[5.5px] right-[4%] left-[4%] hidden h-px bg-[var(--court-art)]/70 min-[390px]:block"
          />
          {layers.map((kind, idx) => {
            const isGlobal = kind === 'global';
            const pos = idx + 1;
            return (
              <li
                key={pos}
                className="relative flex flex-col items-center gap-1.5"
              >
                <span className="sr-only">
                  Layer {pos}: {isGlobal ? names.global : names.local}
                </span>
                {isGlobal ? (
                  <span
                    aria-hidden="true"
                    className="relative z-10 h-[11px] w-[11px] bg-[var(--court-art)]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="relative z-10 h-[11px] w-[11px] rounded-full border-[1.75px] border-[var(--court-art)] bg-canvas"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="font-mono text-[12px] tabular-nums text-subtle"
                >
                  {pos}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 font-sans text-[14px] text-muted">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-[10px] w-[10px] rounded-full border-[1.75px] border-[var(--court-art)] bg-canvas"
            />
            <span>{names.local}</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-[10px] w-[10px] bg-[var(--court-art)]"
            />
            <span>{names.global}</span>
          </span>
        </div>
      </figure>
    );
  }

  return (
    <figure className="m-0 space-y-2 pt-1">
      <table className="w-full border-collapse text-left">
        <caption className="pb-2 text-left font-mono text-[12px] uppercase tracking-[0.09em] text-subtle">
          {course.diagram.label}
        </caption>
        <tbody className="divide-y divide-line border-t border-t-[var(--court-art)] border-b border-b-line">
          {course.diagram.pairs.map(([label, value], idx) => (
            <tr key={`${label}-${idx}`} className="flex flex-col py-2.5 sm:table-row">
              <th
                scope="row"
                className="pr-4 text-left align-baseline font-sans text-[15px] font-normal text-muted sm:w-[44%] sm:py-3 sm:text-[16px]"
              >
                {label}
              </th>
              <td className="text-left align-baseline font-sans text-[15px] font-bold text-fg sm:py-3 sm:text-[16px]">
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export default function CourseworkSelector({
  selectedCode,
  methodOpen,
  onSelectCourse,
  onToggleMethod,
  onProjectJump,
}: CourseworkSelectorProps) {
  const [gridEl, setGridEl] = useState<HTMLDivElement | null>(null);
  const activeCourse =
    RESOLVED_COURSES.find((c) => c.code === selectedCode) ?? RESOLVED_COURSES[0];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const linkEl = e.currentTarget;
    onProjectJump({
      courseCode: activeCourse.code,
      methodOpen,
      projectId: activeCourse.projectId,
      anchor: activeCourse.project.anchor,
      linkOffsetTop: linkEl.getBoundingClientRect().top,
      scrollY: window.scrollY,
    });
  };

  return (
    <div className="pt-8 sm:pt-10">
      <div className="flex flex-col gap-1 pb-5 sm:flex-row sm:items-baseline sm:gap-5">
        <h3 className="font-display text-[22px] font-bold tracking-[-0.025em] text-fg sm:text-[26px]">
          {PROFILE_COURSEWORK_COPY.heading}
        </h3>
        <p className="font-sans text-[16px] text-muted">{PROFILE_COURSEWORK_COPY.hint}</p>
      </div>

      <div
        ref={setGridEl}
        className="relative grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,390px)_minmax(0,1fr)] lg:items-start lg:gap-16 xl:grid-cols-[minmax(0,440px)_minmax(0,1fr)] xl:gap-20"
      >
        <CourseConnector
          rootEl={gridEl}
          selectedCode={activeCourse.code}
          layoutKey={`${activeCourse.code}:${methodOpen ? 1 : 0}`}
        />

        {/* Single native radio group (Arrow keys work natively while keeping focus on the radio) */}
        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="sr-only">
            {PROFILE_COURSEWORK_COPY.heading} — {PROFILE_COURSEWORK_COPY.hint}
          </legend>

          {/* Phone: 4 + 3 wrapping grid of codes; Desktop: hairline-separated rows with code + full name */}
          <div className="grid grid-cols-2 gap-1.5 min-[360px]:grid-cols-4 lg:flex lg:flex-col lg:gap-0 lg:border-t lg:border-t-line lg:border-b lg:border-b-line">
            {RESOLVED_COURSES.map((course) => {
              const isSelected = course.code === activeCourse.code;
              const inputId = `course-radio-${course.code}`;

              return (
                <label
                  key={course.code}
                  htmlFor={inputId}
                  data-course-row={course.code}
                  className={`relative flex min-h-[44px] cursor-pointer items-center justify-center px-2 py-2.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--court-art)] lg:justify-start lg:gap-4 lg:border-b lg:border-line lg:px-2 lg:py-3.5 lg:last:border-b-0 ${
                    isSelected
                      ? 'border-b-2 border-b-[var(--court-art)] bg-surface/55 font-bold text-[var(--court-art)] lg:border-b-line lg:bg-transparent'
                      : 'text-fg/85 hover:text-[var(--court-art)]'
                  }`}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name="coursework-selector"
                    value={course.code}
                    checked={isSelected}
                    onChange={() => onSelectCourse(course.code)}
                    className="sr-only"
                  />

                  <span className="flex shrink-0 items-center gap-1.5 lg:w-[68px]">
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="h-[6px] w-[6px] shrink-0 rounded-full bg-[var(--court-axis)]"
                      />
                    )}
                    <span
                      className={`font-mono text-[13px] tracking-[0.04em] ${
                        isSelected ? 'font-medium text-[var(--court-art)]' : 'text-subtle'
                      }`}
                    >
                      {course.code}
                    </span>
                  </span>

                  {/* Full name included in accessible name on all viewports; visible on desktop */}
                  <span
                    className={`sr-only lg:not-sr-only lg:font-sans lg:text-[15.5px] lg:leading-snug ${
                      isSelected ? 'lg:font-bold lg:text-[var(--court-art)]' : 'lg:font-medium lg:text-fg/88'
                    }`}
                  >
                    {course.name}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Single changing detail area */}
        <div className="relative border-l-[1.5px] border-[var(--court-art)] pl-5 lg:border-l-0 lg:pl-0">
          {/* Mobile orange dot beside active course title */}
          <span
            aria-hidden="true"
            className="absolute top-[7px] left-[-4px] h-[7px] w-[7px] rounded-full bg-[var(--court-axis)] lg:hidden"
          />

          <div className="space-y-4">
            {/* Desktop meta (code / index) + mobile active full title */}
            <div className="space-y-1">
              <div
                data-course-meta-anchor
                className="hidden items-center gap-3 font-mono text-[12px] tracking-[0.08em] text-[var(--court-art)] lg:inline-flex"
              >
                <span>{activeCourse.code}</span>
                <span aria-hidden="true" className="text-subtle">
                  /
                </span>
                <span className="tabular-nums">{activeCourse.indexLabel}</span>
              </div>
              <div className="font-sans text-[16px] font-bold leading-snug text-[var(--court-art)] lg:hidden">
                {activeCourse.name}
              </div>
            </div>

            <h4 className="font-serif text-[24px] font-normal leading-[1.22] tracking-[-0.015em] text-fg sm:text-[29px] lg:text-[32px]">
              {activeCourse.question}
            </h4>

            <p className="max-w-[58ch] font-sans text-[16px] leading-[1.6] text-muted sm:text-[17px]">
              {activeCourse.answer}
            </p>

            <CourseDiagram course={activeCourse} />

            {/* Native disclosure for Method note (resets closed whenever course changes) */}
            <details
              key={activeCourse.code}
              open={methodOpen}
              onToggle={(e) => {
                onToggleMethod(e.currentTarget.open);
              }}
              className="group pt-1"
            >
              <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-2 font-sans text-[15px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-85 [&::-webkit-details-marker]:hidden sm:text-[16px]">
                {methodOpen ? (
                  <Minus size={15} aria-hidden="true" />
                ) : (
                  <Plus size={15} aria-hidden="true" />
                )}
                <span>{PROFILE_COURSEWORK_COPY.methodLabel}</span>
              </summary>
              <p className="mt-2 max-w-[58ch] font-sans text-[16px] leading-[1.62] text-muted">
                {activeCourse.method}
              </p>
            </details>

            {/* Independent project jump and external evidence links */}
            <div className="flex flex-col items-start gap-1 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <a
                href={activeCourse.project.anchor}
                data-about-project-link={activeCourse.code}
                onClick={handleLinkClick}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[15.5px] font-bold text-fg underline-offset-4 transition-colors hover:text-[var(--court-art)] hover:underline sm:text-[16px]"
              >
                <span>{activeCourse.project.title}</span>
                <ArrowUp size={15} aria-hidden="true" className="shrink-0" />
              </a>

              {activeCourse.proof && (
                <a
                  href={activeCourse.proof.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15.5px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85 sm:text-[16px]"
                >
                  <span>{activeCourse.proof.label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" className="shrink-0" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
