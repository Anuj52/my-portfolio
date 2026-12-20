import rawProjectIndex from './projectIndex.json';
import { PROJECTS } from '../constants';
import { SELECTED_WORK } from './selectedWork';
import type { EvidenceEntry } from './selectedWork';

export type RoleValue =
  | 'research'
  | 'ml'
  | 'genai'
  | 'ds'
  | 'da'
  | 'fullstack'
  | 'all';

export type IndexProjectId =
  | 'legal'
  | 'diffusion'
  | 'scales'
  | 'checker'
  | 'assistant'
  | 'nmt'
  | 'rl'
  | 'classification'
  | 'trends'
  | 'inventory'
  | 'superdoc'
  | 'network';

export interface RoleDefinition {
  label: string;
  value: RoleValue;
  priorityIds: IndexProjectId[];
}

export interface ComparisonFigure {
  type: 'comparison';
  title: string;
  context?: string;
  columns: [string, string];
  rows: Array<[string, string]>;
  caption: string;
}

export interface StepsFigure {
  type: 'steps';
  title: string;
  context?: string;
  steps: Array<[string, string]>;
  caption: string;
}

export type InlineFigureData = ComparisonFigure | StepsFigure;

interface StoryRowOverride {
  terms: string[];
  rowLocator?: string;
  internalAction?: string;
}

interface AdditionalProjectRaw {
  title: string;
  question: string;
  anchor: string;
  kind: 'inline' | 'open-source';
  skills: string[];
  terms: string[];
  proofKeys: string[];
  note: string;
  figure: InlineFigureData;
}

interface ProjectIndexRaw {
  copy: {
    heading: string;
    intro: string;
    searchLabel: string;
    searchHint: string;
    clear: string;
    more: string;
    empty: string;
    return: string;
    columns: [string, string, string];
  };
  defaultRole: RoleValue;
  roles: RoleDefinition[];
  baseOrder: IndexProjectId[];
  storyRows: Record<string, StoryRowOverride>;
  additionalProjects: Record<string, AdditionalProjectRaw>;
  evidence: Record<string, EvidenceEntry>;
}

export interface ResolvedIndexItem {
  id: IndexProjectId;
  title: string;
  question: string;
  anchor: string;
  kind: 'story' | 'inline' | 'open-source';
  skills: string[];
  terms: string[];
  proofKeys: string[];
  rowLocator?: string;
  internalAction?: string;
  note?: string;
  figure?: InlineFigureData;
  primaryEvidence?: EvidenceEntry;
  secondaryEvidence: Array<EvidenceEntry & { key: string }>;
  allEvidence: Array<EvidenceEntry & { key: string }>;
  searchBlob: string;
}

const RAW = rawProjectIndex as unknown as ProjectIndexRaw;

export const INDEX_COPY = RAW.copy;
export const INDEX_ROLES = RAW.roles;
export const DEFAULT_ROLE: RoleValue = RAW.defaultRole;
export const BASE_ORDER: IndexProjectId[] = RAW.baseOrder;

export const VALID_ROLES = new Set<RoleValue>(RAW.roles.map((r) => r.value));

export function parseRoleParam(raw: string | null): RoleValue {
  if (raw && VALID_ROLES.has(raw as RoleValue)) return raw as RoleValue;
  return DEFAULT_ROLE;
}

/** Merged evidence map across Phase 4A and Phase 4B (Phase 4A URLs preserved verbatim). */
export const MERGED_EVIDENCE: Record<string, EvidenceEntry> = {
  ...SELECTED_WORK.evidence,
  ...RAW.evidence,
};

function buildSearchBlob(
  title: string,
  question: string,
  skills: string[],
  terms: string[],
): string {
  return [title, question, ...skills, ...terms].join(' \n ').toLowerCase();
}

function resolveProofs(proofKeys: string[]) {
  const allEvidence = proofKeys
    .map((key) => {
      const entry = MERGED_EVIDENCE[key];
      return entry ? { key, ...entry } : null;
    })
    .filter((e): e is EvidenceEntry & { key: string } => e !== null);
  return {
    primaryEvidence: allEvidence[0],
    secondaryEvidence: allEvidence.slice(1),
    allEvidence,
  };
}

/** Unified lookup of all 12 curated project index entries resolved from Phase 4A + 4B data. */
export const INDEX_ITEMS: Record<IndexProjectId, ResolvedIndexItem> = (() => {
  const map = {} as Record<IndexProjectId, ResolvedIndexItem>;

  for (const id of RAW.baseOrder) {
    if (id in RAW.storyRows) {
      const proj = SELECTED_WORK.projects[id as keyof typeof SELECTED_WORK.projects];
      const override = RAW.storyRows[id];
      const proofs = resolveProofs(proj.proofKeys);
      map[id] = {
        id,
        title: proj.title,
        question: proj.question,
        anchor: proj.anchor,
        kind: 'story',
        skills: proj.skills,
        terms: override.terms,
        proofKeys: proj.proofKeys,
        rowLocator: override.rowLocator,
        internalAction: override.internalAction,
        ...proofs,
        searchBlob: buildSearchBlob(proj.title, proj.question, proj.skills, override.terms),
      };
    } else if (id in RAW.additionalProjects) {
      const raw = RAW.additionalProjects[id];
      const proofs = resolveProofs(raw.proofKeys);
      const rowLocator = proofs.primaryEvidence?.locator;
      map[id] = {
        id,
        title: raw.title,
        question: raw.question,
        anchor: raw.anchor,
        kind: raw.kind,
        skills: raw.skills,
        terms: raw.terms,
        proofKeys: raw.proofKeys,
        rowLocator,
        note: raw.note,
        figure: raw.figure,
        ...proofs,
        searchBlob: buildSearchBlob(raw.title, raw.question, raw.skills, raw.terms),
      };
    }
  }

  return map;
})();

export const SUPERDOC_ENTRY: ResolvedIndexItem = INDEX_ITEMS.superdoc;

export const INLINE_ANCHOR_IDS = new Set<string>(
  RAW.baseOrder
    .filter((id) => INDEX_ITEMS[id]?.kind === 'inline')
    .map((id) => INDEX_ITEMS[id].anchor.replace(/^#/, '')),
);

export function matchesQuery(item: ResolvedIndexItem, rawQuery: string): boolean {
  const needle = rawQuery.trim().toLowerCase();
  if (!needle) return true;
  return item.searchBlob.includes(needle);
}

/**
 * Distinct, already-public legacy projects outside the 12 curated index entries.
 * Excluded from role priorities and index counts; surfaced only in a compact "Earlier work" disclosure.
 */
const EARLIER_WORK_IDS = ['election-dashboard', 'pdf-tools-gui', 'black-friday-eda'] as const;

export const EARLIER_WORK = EARLIER_WORK_IDS.map((id) =>
  PROJECTS.find((p) => p.id === id),
).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

/** Shared return-record payload used for "Back to projects" and history restoration. */
export interface ReturnRecord {
  role: RoleValue;
  q: string;
  sourceRowId: IndexProjectId;
  rowOffsetTop: number;
  scrollY: number;
}
