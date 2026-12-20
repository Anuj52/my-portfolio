import rawCourtData from './courtCases.json';

export type TaskId = 'words' | 'role' | 'entities' | 'statutes' | 'summary';
export type CaseId = 'writ' | 'competition' | 'tax';

export interface SpanDef {
  id: string;
  start: number;
  end: number;
  label: string;
  explanation?: string;
}

export interface CourtCase {
  id: CaseId;
  title: string;
  court: string;
  excerpt: string;
  sourceKey: 'writSource' | 'courtSource';
  wordGroups: SpanDef[];
  roleSpan: SpanDef;
  entitySpans: SpanDef[];
  lawSpans: SpanDef[];
  preparedBrief: string;
}

export interface CourtDataset {
  sources: {
    writSource: string;
    courtSource: string;
  };
  projectUrl: string;
  cases: CourtCase[];
}

export const COURT_DATA = rawCourtData as CourtDataset;

export const TASK_ORDER: TaskId[] = ['words', 'role', 'entities', 'statutes', 'summary'];

export const TASK_META: Record<TaskId, { label: string; trackT: number; artPct: number }> = {
  words: { label: 'Words', trackT: 0, artPct: 10 },
  role: { label: 'Role', trackT: 0.25, artPct: 30 },
  entities: { label: 'Entities', trackT: 0.5, artPct: 50 },
  statutes: { label: 'Statutes', trackT: 0.75, artPct: 70 },
  summary: { label: 'Summary', trackT: 1, artPct: 90 },
};

/** Returns the artwork clip percentage (10%–90%) for a normalized track value (0–1). */
export function trackToArtPct(trackT: number): number {
  const clamped = Math.max(0, Math.min(1, trackT));
  return 10 + clamped * 80;
}

/** Returns the nearest discrete task for a normalized track value (0–1). */
export function nearestTask(trackT: number): TaskId {
  const idx = Math.round(Math.max(0, Math.min(1, trackT)) * (TASK_ORDER.length - 1));
  return TASK_ORDER[idx];
}

/** Returns the spans highlighted inside the source excerpt for a given case and task. */
export function getActiveSpans(courtCase: CourtCase, task: TaskId): SpanDef[] {
  switch (task) {
    case 'words':
      return courtCase.wordGroups;
    case 'role':
      return [courtCase.roleSpan];
    case 'entities':
    case 'summary':
      return courtCase.entitySpans;
    case 'statutes':
      return courtCase.lawSpans;
  }
}

export interface TextSegment {
  text: string;
  span?: SpanDef;
  colorIndex?: number;
}

/**
 * Slices the exact original excerpt string using zero-based [start, end) ranges.
 * Preserves every space, comma, period, and ellipsis verbatim.
 */
export function sliceExcerptSegments(excerpt: string, spans: SpanDef[]): TextSegment[] {
  const sorted = spans
    .map((span, idx) => ({ span, colorIndex: idx % 3 }))
    .sort((a, b) => a.span.start - b.span.start);

  const segments: TextSegment[] = [];
  let cursor = 0;

  for (const { span, colorIndex } of sorted) {
    const start = Math.max(cursor, Math.min(excerpt.length, span.start));
    const end = Math.max(start, Math.min(excerpt.length, span.end));
    if (start > cursor) {
      segments.push({ text: excerpt.slice(cursor, start) });
    }
    if (end > start) {
      segments.push({
        text: excerpt.slice(start, end),
        span,
        colorIndex,
      });
    }
    cursor = end;
  }

  if (cursor < excerpt.length) {
    segments.push({ text: excerpt.slice(cursor) });
  }

  return segments;
}

/** Builds the unique key for a selected phrase scoped to its case and task. */
export function spanSelectionKey(caseId: CaseId, task: TaskId, spanId: string): string {
  return `${caseId}:${task}:${spanId}`;
}

export function formatRange(span: SpanDef): string {
  return `[${span.start}, ${span.end})`;
}

export function getHighlightColor(colorIndex: number): { fill: string; stroke: string } {
  const i = colorIndex % 3;
  return {
    fill: `var(--court-h${i})`,
    stroke: `var(--court-s${i})`,
  };
}
