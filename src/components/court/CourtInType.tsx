import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Minus, Pause, Play, Plus, Search, StepForward } from 'lucide-react';
import type { ThemeMode } from '../../App';
import {
  COURT_DATA,
  TASK_META,
  TASK_ORDER,
  formatRange,
  getActiveSpans,
  getHighlightColor,
  nearestTask,
  sliceExcerptSegments,
  spanSelectionKey,
  trackToArtPct,
} from '../../data/courtCases';
import type { CaseId, SpanDef, TaskId } from '../../data/courtCases';
import CourthouseArt from './CourthouseArt';
import type { CourthouseArtHandle } from './CourthouseArt';
import MagnifierPopover from './MagnifierPopover';
import TracePaths from './TracePaths';

interface CourtInTypeProps {
  theme: ThemeMode;
}

type PlayState = 'idle' | 'playing' | 'paused';

interface PlayProgress {
  segmentIdx: number;
  phase: 'dwell' | 'glide';
  elapsedMs: number;
  trackT: number;
}

const DWELL_MS = 1450;
const GLIDE_MS = 520;

export default function CourtInType({ theme }: CourtInTypeProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<CourthouseArtHandle>(null);
  const magnifyBtnRef = useRef<HTMLButtonElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const playRafRef = useRef<number | null>(null);
  const settleRafRef = useRef<number | null>(null);
  const playProgressRef = useRef<PlayProgress | null>(null);
  const playStateRef = useRef<PlayState>('idle');
  const trackTRef = useRef<number>(TASK_META.entities.trackT);

  const [caseId, setCaseId] = useState<CaseId>('writ');
  const [activeTask, setActiveTask] = useState<TaskId>('entities');
  const [trackT, setTrackT] = useState<number>(TASK_META.entities.trackT);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [summarySelected, setSummarySelected] = useState(false);
  const [magnifierOpen, setMagnifierOpen] = useState(false);
  const [howOpen, setHowOpen] = useState(false);
  const [playState, setPlayState] = useState<PlayState>('idle');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [textureVersion, setTextureVersion] = useState(0);
  const [liveStatus, setLiveStatus] = useState('');

  const activeCase = useMemo(
    () => COURT_DATA.cases.find((c) => c.id === caseId) ?? COURT_DATA.cases[0],
    [caseId],
  );
  const activeCaseRef = useRef(activeCase);

  useEffect(() => {
    activeCaseRef.current = activeCase;
  }, [activeCase]);

  useEffect(() => {
    playStateRef.current = playState;
  }, [playState]);

  useEffect(() => {
    trackTRef.current = trackT;
  }, [trackT]);

  const activeSpans = useMemo(() => getActiveSpans(activeCase, activeTask), [activeCase, activeTask]);
  const segments = useMemo(
    () => sliceExcerptSegments(activeCase.excerpt, activeSpans),
    [activeCase.excerpt, activeSpans],
  );

  const selectedSpan: SpanDef | null = useMemo(() => {
    if (!selectedKey || activeTask === 'summary') return null;
    return activeSpans.find((s) => spanSelectionKey(caseId, activeTask, s.id) === selectedKey) ?? null;
  }, [activeSpans, activeTask, caseId, selectedKey]);

  const artPct = trackToArtPct(trackT);
  const activeSourceUrl = COURT_DATA.sources[activeCase.sourceKey];

  const stopAnimations = useCallback(() => {
    if (playRafRef.current !== null) {
      cancelAnimationFrame(playRafRef.current);
      playRafRef.current = null;
    }
    if (settleRafRef.current !== null) {
      cancelAnimationFrame(settleRafRef.current);
      settleRafRef.current = null;
    }
  }, []);

  // Track prefers-reduced-motion dynamically.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Stop playback when the demonstration scrolls offscreen using a single stable observer.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting && playStateRef.current === 'playing') {
          stopAnimations();
          playStateRef.current = 'paused';
          setPlayState('paused');
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stopAnimations]);

  // Clean up animation frames on unmount.
  useEffect(() => () => stopAnimations(), [stopAnimations]);

  // Announce settled task/selection cleanly (never every continuous drag step).
  const announceSettled = useCallback((task: TaskId, c: typeof activeCase, span: SpanDef | null) => {
    if (span) {
      const phrase = c.excerpt.slice(span.start, span.end);
      setLiveStatus(`${span.label} · ${phrase} · ${formatRange(span)}`);
    } else if (task === 'summary') {
      setLiveStatus(`${c.title}, Summary: ${c.preparedBrief}`);
    } else {
      setLiveStatus(`${c.title}, ${TASK_META[task].label} view`);
    }
  }, []);

  const settleToTask = useCallback(
    (target: TaskId, instant = false) => {
      stopAnimations();
      const targetT = TASK_META[target].trackT;
      if (target !== activeTask) {
        setSelectedKey(null);
        setSummarySelected(false);
      }
      setActiveTask(target);

      if (instant || reducedMotion) {
        setTrackT(targetT);
        announceSettled(target, activeCase, null);
        return;
      }

      const startT = trackT;
      const delta = targetT - startT;
      if (Math.abs(delta) < 0.002) {
        setTrackT(targetT);
        announceSettled(target, activeCase, null);
        return;
      }

      const startTime = performance.now();
      const duration = 210;
      const step = (now: number) => {
        const p = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setTrackT(startT + delta * eased);
        if (p < 1) {
          settleRafRef.current = requestAnimationFrame(step);
        } else {
          settleRafRef.current = null;
          announceSettled(target, activeCase, null);
        }
      };
      settleRafRef.current = requestAnimationFrame(step);
    },
    [activeCase, activeTask, announceSettled, reducedMotion, stopAnimations, trackT],
  );

  // Single-pass playback from Words (0) → Summary (1), preserving exact segment/phase/elapsed progress on Resume.
  const runPlaybackFrom = useCallback(
    (resumeProgress?: PlayProgress | null) => {
      stopAnimations();
      setSelectedKey(null);
      setSummarySelected(false);

      const stopCount = TASK_ORDER.length - 1;
      let currentIdx = resumeProgress
        ? Math.min(stopCount, Math.max(0, resumeProgress.segmentIdx))
        : 0;
      let phase: 'dwell' | 'glide' = resumeProgress ? resumeProgress.phase : 'dwell';
      const savedElapsed = resumeProgress ? Math.max(0, resumeProgress.elapsedMs) : 0;
      const startT = resumeProgress ? resumeProgress.trackT : TASK_META.words.trackT;

      trackTRef.current = startT;
      setTrackT(startT);
      setActiveTask(phase === 'dwell' ? TASK_ORDER[currentIdx] : nearestTask(startT));

      if (currentIdx >= stopCount) {
        playProgressRef.current = null;
        playStateRef.current = 'idle';
        setPlayState('idle');
        announceSettled('summary', activeCaseRef.current, null);
        return;
      }

      playProgressRef.current = {
        segmentIdx: currentIdx,
        phase,
        elapsedMs: savedElapsed,
        trackT: startT,
      };
      playStateRef.current = 'playing';
      setPlayState('playing');

      let phaseStart = performance.now() - savedElapsed;

      const tick = (now: number) => {
        const elapsed = Math.max(0, now - phaseStart);
        if (phase === 'dwell') {
          playProgressRef.current = {
            segmentIdx: currentIdx,
            phase: 'dwell',
            elapsedMs: elapsed,
            trackT: trackTRef.current,
          };
          if (elapsed >= DWELL_MS) {
            phase = 'glide';
            phaseStart = now;
            playProgressRef.current = {
              segmentIdx: currentIdx,
              phase: 'glide',
              elapsedMs: 0,
              trackT: trackTRef.current,
            };
          }
          playRafRef.current = requestAnimationFrame(tick);
          return;
        }

        const p = Math.min(1, elapsed / GLIDE_MS);
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const t0 = currentIdx / stopCount;
        const t1 = (currentIdx + 1) / stopCount;
        const nextT = t0 + (t1 - t0) * eased;
        trackTRef.current = nextT;
        setTrackT(nextT);
        playProgressRef.current = {
          segmentIdx: currentIdx,
          phase: 'glide',
          elapsedMs: elapsed,
          trackT: nextT,
        };

        const near = nearestTask(nextT);
        setActiveTask(near);

        if (p >= 1) {
          currentIdx += 1;
          setActiveTask(TASK_ORDER[currentIdx]);
          announceSettled(TASK_ORDER[currentIdx], activeCaseRef.current, null);
          if (currentIdx >= stopCount) {
            playRafRef.current = null;
            playProgressRef.current = null;
            playStateRef.current = 'idle';
            setPlayState('idle');
            return;
          }
          phase = 'dwell';
          phaseStart = now;
          playProgressRef.current = {
            segmentIdx: currentIdx,
            phase: 'dwell',
            elapsedMs: 0,
            trackT: nextT,
          };
        }
        playRafRef.current = requestAnimationFrame(tick);
      };

      playRafRef.current = requestAnimationFrame(tick);
    },
    [announceSettled, stopAnimations],
  );

  const handlePlayToggle = () => {
    if (reducedMotion) {
      // Reduced motion: replace Play with discrete Next view step.
      const idx = TASK_ORDER.indexOf(activeTask);
      const next = TASK_ORDER[(idx + 1) % TASK_ORDER.length];
      settleToTask(next, true);
      return;
    }

    if (playStateRef.current === 'playing') {
      stopAnimations();
      playStateRef.current = 'paused';
      setPlayState('paused');
      return;
    }

    if (playStateRef.current === 'paused') {
      runPlaybackFrom(playProgressRef.current);
      return;
    }

    runPlaybackFrom(null);
  };

  const cancelPlayback = useCallback(() => {
    if (playStateRef.current !== 'idle' || playRafRef.current !== null) {
      stopAnimations();
      playProgressRef.current = null;
      playStateRef.current = 'idle';
      setPlayState('idle');
    }
  }, [stopAnimations]);

  const handleCaseChange = (nextId: CaseId) => {
    cancelPlayback();
    setSelectedKey(null);
    setSummarySelected(false);
    setMagnifierOpen(false);
    setCaseId(nextId);
    const nextCase = COURT_DATA.cases.find((c) => c.id === nextId) ?? COURT_DATA.cases[0];
    setLiveStatus(`${nextCase.title}, ${TASK_META[activeTask].label} view`);
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    cancelPlayback();
    const val = Number(e.target.value) / 1000;
    setTrackT(val);
    const near = nearestTask(val);
    if (near !== activeTask) {
      setSelectedKey(null);
      setSummarySelected(false);
      setActiveTask(near);
    }
  };

  const handleRangeRelease = () => {
    if (playState === 'playing') return;
    const near = nearestTask(trackT);
    settleToTask(near, false);
  };

  const handleRangeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const idx = TASK_ORDER.indexOf(activeTask);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      cancelPlayback();
      settleToTask(TASK_ORDER[Math.max(0, idx - 1)], reducedMotion);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      cancelPlayback();
      settleToTask(TASK_ORDER[Math.min(TASK_ORDER.length - 1, idx + 1)], reducedMotion);
    } else if (e.key === 'Home') {
      e.preventDefault();
      cancelPlayback();
      settleToTask('words', reducedMotion);
    } else if (e.key === 'End') {
      e.preventDefault();
      cancelPlayback();
      settleToTask('summary', reducedMotion);
    }
  };

  const handleArtDrag = useCallback(
    (nextT: number, phase: 'move' | 'end' | 'cancel') => {
      cancelPlayback();
      setTrackT(nextT);
      const near = nearestTask(nextT);
      if (near !== activeTask) {
        setSelectedKey(null);
        setSummarySelected(false);
        setActiveTask(near);
      }
      if (phase === 'end' || phase === 'cancel') {
        settleToTask(near, false);
      }
    },
    [activeTask, cancelPlayback, settleToTask],
  );

  const handleSelectSpan = (span: SpanDef) => {
    cancelPlayback();
    if (activeTask === 'summary') {
      const next = !summarySelected;
      setSummarySelected(next);
      setSelectedKey(null);
      announceSettled('summary', activeCase, null);
      return;
    }
    const key = spanSelectionKey(caseId, activeTask, span.id);
    if (selectedKey === key) {
      setSelectedKey(null);
      announceSettled(activeTask, activeCase, null);
    } else {
      setSelectedKey(key);
      announceSettled(activeTask, activeCase, span);
    }
  };

  const handleSelectSummary = () => {
    cancelPlayback();
    setSelectedKey(null);
    setSummarySelected((prev) => !prev);
    announceSettled('summary', activeCase, null);
  };

  const handleResetSelection = useCallback(() => {
    setSelectedKey(null);
    setSummarySelected(false);
    setLiveStatus('Selection cleared.');
    rangeRef.current?.focus();
  }, []);

  // Escape closes magnifier first, then clears pinned phrase.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (magnifierOpen) return; // handled by MagnifierPopover itself
      if (selectedKey || summarySelected) {
        e.preventDefault();
        handleResetSelection();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleResetSelection, magnifierOpen, selectedKey, summarySelected]);

  const stencilText = useMemo(() => {
    if (selectedSpan) {
      return activeCase.excerpt.slice(selectedSpan.start, selectedSpan.end);
    }
    return activeCase.excerpt;
  }, [activeCase.excerpt, selectedSpan]);

  const isAnySelected = selectedSpan !== null || summarySelected;
  const activeIds = useMemo(() => activeSpans.map((s) => s.id), [activeSpans]);
  const measureToken = `${caseId}:${activeTask}:${selectedSpan?.id ?? ''}:${summarySelected ? 1 : 0}:${theme}:${magnifierOpen ? 1 : 0}`;

  const handleCloseMagnifier = useCallback(() => {
    setMagnifierOpen(false);
    magnifyBtnRef.current?.focus();
  }, []);

  const handleTextureUpdate = useCallback(() => {
    setTextureVersion((v) => v + 1);
  }, []);

  const selectedPhraseText = selectedSpan
    ? activeCase.excerpt.slice(selectedSpan.start, selectedSpan.end)
    : activeCase.excerpt;

  return (
    <div ref={sectionRef} className="pt-4 sm:pt-5">
      {/* Control header bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pb-4 lg:pb-3">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="font-display text-[20px] font-bold tracking-[-0.02em] text-fg sm:text-[22px]">
            <span className="mr-1.5 text-[var(--court-art)]" aria-hidden="true">
              §
            </span>
            Legal language model
          </h2>
          <span className="hidden h-4 w-px bg-line sm:inline-block" aria-hidden="true" />
          <p className="font-sans text-[14px] text-subtle">
            Prepared example · No live model runs here
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:justify-end sm:gap-x-3">
          {/* Compact self-sizing case selector matching active title width */}
          <div className="relative order-1 inline-flex min-h-[44px] items-center lg:order-2">
            <label htmlFor="court-case-select" className="sr-only">
              Choose a court excerpt
            </label>
            <span
              aria-hidden="true"
              className="invisible whitespace-pre py-2 pr-10 pl-2.5 font-sans text-[14px] font-semibold sm:text-[15px]"
            >
              {activeCase.title}
            </span>
            <select
              id="court-case-select"
              value={caseId}
              onChange={(e) => handleCaseChange(e.target.value as CaseId)}
              className="absolute inset-0 h-full w-full appearance-none rounded-md border border-transparent bg-transparent py-2 pr-8 pl-2 font-sans text-[14px] font-semibold text-fg transition-colors hover:border-line focus:border-[var(--court-art)] focus:outline-none sm:text-[15px]"
            >
              {COURT_DATA.cases.map((c) => (
                <option key={c.id} value={c.id} className="bg-canvas text-fg">
                  {c.title}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute right-1.5 text-fg"
            />
          </div>

          <button
            ref={magnifyBtnRef}
            type="button"
            onClick={() => setMagnifierOpen((v) => !v)}
            aria-expanded={magnifierOpen}
            aria-controls="court-magnifier-panel"
            className={`order-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-2 font-sans text-[14px] font-medium transition-colors sm:px-2.5 sm:text-[15px] lg:order-1 ${
              magnifierOpen
                ? 'bg-[var(--court-art)]/12 font-semibold text-[var(--court-art)]'
                : 'text-fg hover:text-[var(--court-art)]'
            }`}
          >
            <Search size={15} aria-hidden="true" />
            <span>Magnify text</span>
          </button>

          <button
            type="button"
            onClick={handlePlayToggle}
            aria-pressed={playState === 'playing'}
            className="order-3 inline-flex min-h-[44px] items-center gap-1.5 px-1.5 font-sans text-[14px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80 sm:px-2 sm:text-[15px]"
          >
            {reducedMotion ? (
              <>
                <StepForward size={15} aria-hidden="true" />
                <span>Next view</span>
              </>
            ) : playState === 'playing' ? (
              <>
                <Pause size={15} fill="currentColor" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={14} fill="currentColor" aria-hidden="true" />
                <span>{playState === 'paused' ? 'Resume' : 'Play'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Open 24 / 52 / 24 composition (desktop) · stacked (phone) */}
      <div
        ref={sceneRef}
        className="relative mt-2 grid grid-cols-1 gap-5 lg:mt-4 lg:grid-cols-[24fr_52fr_24fr] lg:items-center lg:gap-0"
      >
        <TracePaths
          sceneRef={sceneRef}
          task={activeTask}
          activeIds={activeIds}
          selectedSpanId={selectedSpan?.id ?? null}
          summarySelected={summarySelected}
          measureToken={measureToken}
        />

        {/* LEFT (24%): Docked magnifier crop (when open) + single readable court excerpt */}
        <article className="relative z-20 pr-9 lg:pr-6">
          <MagnifierPopover
            id="court-magnifier-panel"
            open={magnifierOpen}
            onClose={handleCloseMagnifier}
            artRef={artRef}
            artPct={artPct}
            version={textureVersion}
          />

          <div
            className={`font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--court-art)] ${
              magnifierOpen ? 'mb-1.5' : 'mb-3'
            }`}
          >
            {activeCase.court}
          </div>
          <blockquote
            data-court-quote
            className={`font-serif text-[18px] text-fg sm:text-[20px] lg:text-[20px] xl:text-[22px] ${
              magnifierOpen ? 'leading-[1.68] lg:leading-[1.52]' : 'leading-[1.68]'
            }`}
          >
            {segments.map((seg, i) => {
              if (!seg.span) {
                return <span key={`t-${i}`}>{seg.text}</span>;
              }
              const span = seg.span;
              const colors = getHighlightColor(seg.colorIndex ?? 0);
              const isSelected =
                activeTask === 'summary'
                  ? summarySelected
                  : selectedSpan?.id === span.id;
              const isDimmed =
                activeTask !== 'summary' &&
                selectedSpan !== null &&
                selectedSpan.id !== span.id;

              return (
                <span
                  key={span.id}
                  role="button"
                  tabIndex={0}
                  data-source-id={span.id}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectSpan(span)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectSpan(span);
                    }
                  }}
                  style={
                    isDimmed
                      ? undefined
                      : {
                          backgroundColor: colors.fill,
                        }
                  }
                  className={`court-hl ${isDimmed ? 'court-hl-dim' : ''} ${
                    isSelected ? 'court-hl-selected' : ''
                  }`}
                >
                  {seg.text}
                </span>
              );
            })}
          </blockquote>
        </article>

        {/* CENTER (52%): Layered courthouse illustration + aligned ruler */}
        <div className="relative z-20 flex flex-col">
          <CourthouseArt
            ref={artRef}
            artPct={artPct}
            stencilText={stencilText}
            isPinned={selectedSpan !== null}
            theme={theme}
            onDragTrack={handleArtDrag}
            onTextureUpdate={handleTextureUpdate}
          />
        </div>

        {/* RIGHT (24%): Result pins */}
        <div className="relative z-20 lg:pl-6">
          {activeTask === 'summary' ? (
            <div className="flex items-start gap-3">
              <span
                data-pin-id="summary"
                aria-hidden="true"
                className="mt-2 h-3 w-3 shrink-0 rounded-full border-[1.5px] border-[var(--court-art)] bg-canvas lg:invisible"
              />
              <button
                type="button"
                aria-pressed={summarySelected}
                onClick={handleSelectSummary}
                className={`group flex min-h-[44px] flex-col items-start text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  summarySelected ? 'opacity-100' : 'opacity-95 hover:opacity-100'
                }`}
              >
                <span className="font-mono text-[12px] font-medium uppercase tracking-[0.09em] text-subtle">
                  Prepared brief
                </span>
                <span
                  className={`mt-2 font-serif text-[18px] leading-[1.55] text-fg sm:text-[19px] ${
                    summarySelected ? 'underline decoration-[var(--court-art)] decoration-2 underline-offset-4' : ''
                  }`}
                >
                  {activeCase.preparedBrief}
                </span>
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-line lg:divide-y-0 lg:space-y-6">
              {activeSpans.map((span, idx) => {
                const colors = getHighlightColor(idx);
                const phrase = activeCase.excerpt.slice(span.start, span.end);
                const isSelected = selectedSpan?.id === span.id;
                const isDimmed = selectedSpan !== null && !isSelected;

                return (
                  <li key={span.id} className="py-2 first:pt-0 lg:py-0">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectSpan(span)}
                      className="flex min-h-[44px] w-full items-start gap-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <span
                        data-pin-id={span.id}
                        aria-hidden="true"
                        style={{
                          borderColor: isDimmed ? 'var(--color-border-strong)' : colors.stroke,
                        }}
                        className="mt-1.5 flex h-[13px] w-[13px] shrink-0 items-center justify-center rounded-full border-[1.5px] bg-canvas lg:mt-[11px]"
                      >
                        <span
                          style={{
                            backgroundColor: isDimmed ? 'var(--color-border-strong)' : colors.stroke,
                          }}
                          className="h-[5px] w-[5px] rounded-full"
                        />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          style={{
                            color: isDimmed ? 'var(--color-text-secondary)' : colors.stroke,
                          }}
                          className="block font-mono text-[12px] font-medium uppercase tracking-[0.09em]"
                        >
                          {span.label}
                        </span>
                        <span
                          className={`mt-0.5 block font-sans text-[17px] leading-[1.35] sm:text-[18px] ${
                            isSelected
                              ? 'font-bold text-[var(--court-art)]'
                              : isDimmed
                                ? 'font-medium text-fg/80'
                                : 'font-semibold text-fg'
                          }`}
                        >
                          {phrase}
                        </span>
                        {activeTask === 'role' && span.explanation && (
                          <span className="mt-1.5 block font-sans text-[15px] leading-[1.45] text-muted">
                            {span.explanation}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Ruler track aligned strictly to middle 80% of the courthouse column (10%..90%) */}
      <div className="mt-3 grid grid-cols-1 lg:mt-2 lg:grid-cols-[24fr_52fr_24fr]">
        <div className="hidden lg:block" aria-hidden="true" />

        <div className="px-[10%]">
          <div className="relative h-11">
            {/* Horizontal baseline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 left-0 top-1/2 h-px -translate-y-1/2 bg-line-strong/65"
            />
            {/* Tick marks: 5 major stops + 4 subdivisions between each */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {Array.from({ length: 21 }).map((_, idx) => {
                const pct = (idx / 20) * 100;
                const major = idx % 5 === 0;
                return (
                  <span
                    key={idx}
                    style={{ left: `${pct}%` }}
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 ${
                      major ? 'h-[18px] w-[1.5px] bg-line-strong' : 'h-[9px] w-px bg-line'
                    }`}
                  />
                );
              })}
            </div>

            {/* Visual movable handle strictly locked to trackT */}
            <div
              aria-hidden="true"
              data-court-handle
              style={{
                left: `${trackT * 100}%`,
                backgroundColor: 'var(--court-axis)',
              }}
              className="pointer-events-none absolute top-1/2 z-10 flex h-[28px] w-[28px] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[3px] rounded-full shadow-sm"
            >
              <span
                className="h-[10px] w-[1.5px] rounded-full"
                style={{ backgroundColor: 'var(--color-on-accent)' }}
              />
              <span
                className="h-[10px] w-[1.5px] rounded-full"
                style={{ backgroundColor: 'var(--color-on-accent)' }}
              />
              <span
                className="h-[10px] w-[1.5px] rounded-full"
                style={{ backgroundColor: 'var(--color-on-accent)' }}
              />
            </div>

            {/* Native accessible range control overlaid across exact track */}
            <input
              ref={rangeRef}
              type="range"
              min={0}
              max={1000}
              step={1}
              value={Math.round(trackT * 1000)}
              onChange={handleRangeChange}
              onPointerUp={handleRangeRelease}
              onMouseUp={handleRangeRelease}
              onTouchEnd={handleRangeRelease}
              onKeyDown={handleRangeKeyDown}
              aria-label="Scan the courthouse to change the legal NLP task"
              aria-valuetext={TASK_META[activeTask].label}
              className="court-range absolute inset-0 z-20 h-11 w-full"
            />
          </div>
        </div>

        <div className="hidden lg:block" aria-hidden="true" />
      </div>

      {/* Direct 5-task buttons at full column width on ≥360px (zero label collision) */}
      <div className="grid grid-cols-1 lg:grid-cols-[24fr_52fr_24fr]">
        <div className="hidden lg:block" aria-hidden="true" />
        <div
          role="group"
          aria-label="Choose a legal task view"
          className="mt-1 hidden min-[360px]:grid min-[360px]:grid-cols-5"
        >
          {TASK_ORDER.map((taskId) => {
            const isActive = activeTask === taskId;
            return (
              <button
                key={taskId}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  cancelPlayback();
                  settleToTask(taskId, reducedMotion);
                }}
                className={`inline-flex min-h-[44px] items-start justify-center px-1 pt-1 font-sans text-[13px] transition-colors sm:text-[14px] lg:text-[15px] ${
                  isActive
                    ? 'font-bold text-[var(--court-accent-text)]'
                    : 'font-medium text-muted hover:text-fg'
                }`}
              >
                <span
                  className={
                    isActive
                      ? 'border-b-2 border-[var(--court-axis)] pb-1 text-fg'
                      : 'pb-1'
                  }
                >
                  {TASK_META[taskId].label}
                </span>
              </button>
            );
          })}
        </div>
        <div className="hidden lg:block" aria-hidden="true" />
      </div>

      {/* Narrow 320px wrapping task buttons (avoids label collision while preserving slider) */}
      <div
        role="group"
        aria-label="Choose a legal task view"
        className="mt-1 flex flex-wrap justify-center gap-x-3 gap-y-1 min-[360px]:hidden"
      >
        {TASK_ORDER.map((taskId) => {
          const isActive = activeTask === taskId;
          return (
            <button
              key={taskId}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                cancelPlayback();
                settleToTask(taskId, reducedMotion);
              }}
              className={`inline-flex min-h-[44px] items-center px-2 font-sans text-[14px] ${
                isActive
                  ? 'font-bold text-fg underline decoration-[var(--court-axis)] decoration-2 underline-offset-4'
                  : 'font-medium text-muted'
              }`}
            >
              {TASK_META[taskId].label}
            </button>
          );
        })}
      </div>

      {/* Footer row: How it works (left) · Hint / active selection + Reset (center) · View code (right) */}
      <div className="mt-3 grid grid-cols-1 items-center gap-3 lg:mt-2 lg:grid-cols-[24fr_52fr_24fr]">
        <div className="order-2 flex items-center justify-between lg:order-1 lg:justify-start">
          <button
            type="button"
            onClick={() => setHowOpen((v) => !v)}
            aria-expanded={howOpen}
            aria-controls="court-how-it-works"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[15px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80"
          >
            {howOpen ? <Minus size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
            <span>How it works</span>
          </button>

          <a
            href={COURT_DATA.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80 lg:hidden"
          >
            <span>View code</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="order-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center lg:order-2">
          {selectedSpan ? (
            <>
              <span className="font-mono text-[13px] font-medium text-[var(--court-art)] sm:text-[14px]">
                {selectedSpan.label} · {selectedPhraseText} · {formatRange(selectedSpan)}
              </span>
              <button
                type="button"
                onClick={handleResetSelection}
                className="inline-flex min-h-[44px] items-center px-2 font-sans text-[14px] font-semibold text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-[var(--court-accent-text)] hover:decoration-[var(--court-axis)]"
              >
                Reset
              </button>
            </>
          ) : summarySelected ? (
            <>
              <span className="font-mono text-[13px] font-medium text-[var(--court-art)] sm:text-[14px]">
                Summary · Prepared brief · 3 supporting phrases highlighted
              </span>
              <button
                type="button"
                onClick={handleResetSelection}
                className="inline-flex min-h-[44px] items-center px-2 font-sans text-[14px] font-semibold text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-[var(--court-accent-text)] hover:decoration-[var(--court-axis)]"
              >
                Reset
              </button>
            </>
          ) : (
            <p className="font-sans text-[15px] text-subtle">
              {activeTask === 'summary'
                ? 'The highlighted phrases support the prepared brief.'
                : 'Select a phrase to follow it through the model.'}
            </p>
          )}
        </div>

        <div className="order-3 hidden justify-end lg:flex">
          <a
            href={COURT_DATA.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80"
          >
            <span>View code</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Screen-reader live region announcing settled task/selection changes */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>

      {/* Expandable How it works disclosure */}
      {howOpen && (
        <div
          id="court-how-it-works"
          className="mt-3 max-w-[760px] space-y-3 border-t border-line pt-4 font-sans text-[16px] leading-[1.6] text-muted"
        >
          <p>
            I trained separate models or adapters for different legal tasks. These five views show
            what each task asks of the same passage. The colors connect a phrase to the answer it
            supports.
          </p>
          {activeTask === 'words' && (
            <p>
              I trained a tokenizer on legal text using byte pair encoding (BPE). The Words view
              groups text for reading. One word can span several model tokens.
            </p>
          )}
          <div>
            <a
              href={activeSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--court-art)]"
            >
              <span>Inspect the excerpt</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Subtle status cue if user is in another state */}
      {isAnySelected && <div className="sr-only">Press Escape or activate Reset to clear selection.</div>}
    </div>
  );
}
