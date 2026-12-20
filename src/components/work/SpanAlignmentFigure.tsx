import { useRef, useState } from 'react';
import type { ContextLayerData, SpanFigureData } from '../../data/selectedWork';

interface SpanAlignmentFigureProps {
  data: SpanFigureData;
}

export default function SpanAlignmentFigure({ data }: SpanAlignmentFigureProps) {
  const [start, annEnd] = data.annotation;
  const [, covEnd] = data.tokenCoverage;
  const totalCells = covEnd - start; // 14 cells for [1963, 1977)
  const chars = Array.from(data.text); // 13 chars: "Railway Board"
  const [selectedEnd, setSelectedEnd] = useState<number>(covEnd);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const prevEndRef = useRef<number>(covEnd);

  const isMatched = selectedEnd === annEnd;
  const annPct = ((annEnd - start) / totalCells) * 100; // 13/14 = 92.857%
  const activePct = ((selectedEnd - start) / totalCells) * 100;

  const updateEnd = (next: number) => {
    const clamped = Math.max(annEnd, Math.min(covEnd, next));
    setSelectedEnd(clamped);
    if (clamped !== prevEndRef.current) {
      prevEndRef.current = clamped;
      setStatusMsg(
        clamped === annEnd
          ? `Selection [${start}, ${clamped}). ${data.matchedCaption}`
          : `Selection [${start}, ${clamped}). ${data.initialCaption}`,
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Home') {
      e.preventDefault();
      updateEnd(annEnd);
    } else if (e.key === 'End') {
      e.preventDefault();
      updateEnd(covEnd);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      updateEnd(annEnd);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      updateEnd(covEnd);
    }
  };

  return (
    <figure className="m-0 space-y-4">
      <div className="space-y-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[12px] tracking-[0.08em]">
          <span className="uppercase text-[var(--court-art)]">{data.label}</span>
          <span className="uppercase text-subtle">Doc. {data.documentId}</span>
        </div>
        <h4 className="font-display text-[23px] font-bold leading-[1.2] tracking-[-0.025em] text-fg sm:text-[26px]">
          {data.title}
        </h4>
      </div>

      {/* Right padding reserves room for the circular handle centered on cell 14 at 1977 */}
      <div className="pr-[14px]">
        {/* Human annotation bracket (saved, unchanged) */}
        <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[13px] sm:text-[14px]">
          <span className="font-sans font-semibold text-[var(--court-art)]">
            {data.annotationLabel}
          </span>
          <span className="font-mono text-[12.5px] tabular-nums text-[var(--court-art)] sm:text-[13px]">
            [{start}, {annEnd})
          </span>
        </div>

        <div aria-hidden="true" className="relative mb-2 h-[8px]">
          <div
            className="absolute top-0 left-0 h-px bg-[var(--court-art)]"
            style={{ width: `${annPct}%` }}
          />
          <span className="absolute top-0 left-0 h-[8px] w-px bg-[var(--court-art)]" />
          <span
            className="absolute top-0 h-[8px] w-px -translate-x-px bg-[var(--court-art)]"
            style={{ left: `${annPct}%` }}
          />
        </div>

        {/* 14-cell character strip: 13 characters + 1 hatched unknown cell */}
        <div className="relative">
          <div
            role="img"
            aria-label={`Character cells for ${data.text}, positions ${start} through ${covEnd - 1}, followed by one hatched unknown character at position ${annEnd}`}
            className="grid border-t border-b border-l border-line-strong/60 bg-canvas"
            style={{ gridTemplateColumns: `repeat(${totalCells}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: totalCells }).map((_, idx) => {
              const isExtra = idx >= chars.length;
              const ch = isExtra ? '' : chars[idx];
              const isRightEdge = idx === totalCells - 1;
              return (
                <span
                  key={idx}
                  className={`relative flex h-[40px] min-w-0 items-center justify-center border-r font-serif text-[clamp(12px,3.6vw,21px)] leading-none text-fg sm:h-[48px] ${
                    isExtra
                      ? 'sw-hatch-axis border-r-[var(--court-axis)]'
                      : 'border-r-line-strong/40'
                  } ${isRightEdge && !isMatched ? 'border-r-[1.5px]' : ''}`}
                >
                  {isExtra ? '' : ch === ' ' ? '\u00A0' : ch}
                </span>
              );
            })}
          </div>

          {/* Vertical orange indicator tracking the displayed selection endpoint */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[var(--court-axis)]"
            style={{ left: `${activePct}%` }}
          />
        </div>

        {/* Native two-value range slider aligned to [1963..1977] */}
        <div className="relative mt-2 h-[44px]">
          {/* Faint full track from 1963 to 1977 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 left-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-line-strong/55"
          />
          {/* Active orange track between 1963 and displayed selection endpoint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 h-[2px] -translate-y-1/2 bg-[var(--court-axis)]"
            style={{ width: `${activePct}%` }}
          />
          {/* Start and saved-end ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 h-[10px] w-[1.5px] -translate-y-1/2 bg-[var(--court-axis)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-0 h-[10px] w-[1.5px] -translate-y-1/2 bg-[var(--court-axis)]"
          />

          {/* Visual handle */}
          <span
            aria-hidden="true"
            data-span-handle
            className="pointer-events-none absolute top-1/2 z-10 flex h-[28px] w-[28px] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[3px] rounded-full shadow-sm"
            style={{
              left: `${activePct}%`,
              backgroundColor: 'var(--court-axis)',
            }}
          >
            <span
              className="h-[10px] w-[1.5px] rounded-full"
              style={{ backgroundColor: 'var(--color-on-accent)' }}
            />
            <span
              className="h-[10px] w-[1.5px] rounded-full"
              style={{ backgroundColor: 'var(--color-on-accent)' }}
            />
          </span>

          <input
            type="range"
            min={annEnd}
            max={covEnd}
            step={1}
            value={selectedEnd}
            onChange={(e) => updateEnd(Number(e.target.value))}
            onKeyDown={handleKeyDown}
            aria-label={`Displayed token end offset for ${data.text}`}
            aria-valuetext={
              isMatched
                ? `${selectedEnd}, exact match with human annotation`
                : `${selectedEnd}, token coverage includes one extra character`
            }
            className="sw-range absolute inset-0 z-20 h-[44px] w-full"
          />
        </div>

        {/* Saved token coverage row (always stays [1963, 1977)) */}
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[13px] sm:text-[14px]">
          <span className="font-sans font-semibold text-[var(--court-accent-text)]">
            {data.tokenLabel}
          </span>
          <span className="font-mono text-[12.5px] tabular-nums text-[var(--court-accent-text)] sm:text-[13px]">
            [{start}, {covEnd})
          </span>
        </div>
      </div>

      <p className="font-sans text-[14px] leading-snug text-subtle">{data.rangeNote}</p>

      {/* Primary action row */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {isMatched ? (
          <>
            <button
              type="button"
              onClick={() => updateEnd(covEnd)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--court-pill-bg)] px-5 font-sans text-[14px] font-semibold text-[var(--court-pill-fg)] transition-opacity hover:opacity-90"
            >
              {data.resetAction}
            </button>
            <span className="font-mono text-[13px] tabular-nums text-[var(--court-art)]">
              Selection [{start}, {selectedEnd})
            </span>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => updateEnd(annEnd)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--court-pill-bg)] px-5 font-sans text-[14px] font-semibold text-[var(--court-pill-fg)] transition-opacity hover:opacity-90"
            >
              {data.matchAction}
            </button>
            <button
              type="button"
              onClick={() => updateEnd(covEnd)}
              className="inline-flex min-h-[44px] items-center justify-center px-3 font-sans text-[14px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80"
            >
              {data.resetAction}
            </button>
          </>
        )}
      </div>

      <figcaption className="font-serif text-[16px] italic leading-[1.5] text-fg sm:text-[17px]">
        {isMatched ? data.matchedCaption : data.initialCaption}
      </figcaption>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {statusMsg}
      </div>
    </figure>
  );
}

interface AllowedContextDiagramProps {
  data: ContextLayerData;
}

export function AllowedContextDiagram({ data }: AllowedContextDiagramProps) {
  const maxPos = data.contextLength; // 1024
  const span = maxPos - 1; // 1023 so pos 1 -> 0%, pos 1024 -> 100%
  const toPct = (pos: number) => ((pos - 1) / span) * 100;

  const localLeft = toPct(data.local[0]);
  const localWidth = toPct(data.local[1]) - localLeft;
  const globalLeft = toPct(data.global[0]);
  const globalWidth = toPct(data.global[1]) - globalLeft;
  const posX = toPct(data.position);

  const ticks = [1, 256, data.local[0], data.position, maxPos];

  return (
    <figure className="m-0 space-y-3 rounded-md border border-line bg-surface/50 p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="space-y-0.5">
          <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
            {data.label}
          </div>
          <h5 className="font-display text-[17px] font-bold tracking-[-0.015em] text-fg sm:text-[18px]">
            {data.title}
          </h5>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-subtle">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-[10px] w-[14px] rounded-[1px] bg-[var(--court-art)]"
            />
            <span>
              Global {data.global[0]}–{data.global[1]}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="sw-hatch-art inline-block h-[10px] w-[14px] rounded-[1px] border border-[var(--court-art)]"
            />
            <span>
              Local {data.local[0]}–{data.local[1]}
            </span>
          </span>
        </div>
      </div>

      {/* 12 horizontal layer bars on a shared 1..1024 axis */}
      <div
        role="img"
        aria-label={`Allowed context for 12 layers at token ${data.position} on a 1 to ${maxPos} axis. Local layers allow positions ${data.local[0]} to ${data.local[1]}. Global layers allow positions ${data.global[0]} to ${data.global[1]}.`}
        className="space-y-1 pt-1"
      >
        <div className="relative space-y-1.5">
          {data.layers.map((kind, i) => {
            const isGlobal = kind === 'global';
            return (
              <div key={i} className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-2">
                <span className="font-mono text-[11px] tabular-nums text-subtle">L{i + 1}</span>
                <div className="relative h-[10px] bg-line/35">
                  <span
                    className={
                      isGlobal
                        ? 'absolute top-0 bottom-0 bg-[var(--court-art)]'
                        : 'sw-hatch-art absolute top-0 bottom-0 border border-[var(--court-art)]'
                    }
                    style={{
                      left: `${isGlobal ? globalLeft : localLeft}%`,
                      width: `${isGlobal ? globalWidth : localWidth}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}

          {/* Reference marker line at token position 832 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 bottom-0 left-[calc(2.25rem+0.5rem)]"
          >
            <span
              className="absolute top-[-4px] bottom-[-4px] w-px border-l border-dashed border-[var(--court-axis)]"
              style={{ left: `${posX}%` }}
            />
          </div>
        </div>

        {/* Shared 1..1024 axis ticks */}
        <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-2 pt-2">
          <span aria-hidden="true" />
          <div className="relative h-5 border-t border-line-strong/60">
            {ticks.map((tick) => {
              const pct = toPct(tick);
              const isFirst = tick === 1;
              const isLast = tick === maxPos;
              const isPos = tick === data.position;
              return (
                <span
                  key={tick}
                  className={`absolute top-0 ${
                    isFirst ? 'left-0' : isLast ? 'right-0 flex flex-col items-end' : '-translate-x-1/2 flex flex-col items-center'
                  }`}
                  style={isFirst || isLast ? undefined : { left: `${pct}%` }}
                >
                  <span
                    aria-hidden="true"
                    className={`block h-[6px] w-px ${
                      isPos ? 'bg-[var(--court-axis)]' : 'bg-line-strong/70'
                    }`}
                  />
                  <span
                    className={`mt-1 block whitespace-nowrap font-mono text-[11px] tabular-nums ${
                      isPos ? 'font-medium text-[var(--court-accent-text)]' : 'text-subtle'
                    }`}
                  >
                    {tick}
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <figcaption className="pt-1 font-sans text-[14.5px] leading-[1.55] text-muted">
        {data.caption}
      </figcaption>
    </figure>
  );
}
