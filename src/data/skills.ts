import rawSkills from './skills.json';
import { INDEX_ITEMS } from './projectIndex';
import type { IndexProjectId, ResolvedIndexItem } from './projectIndex';
import { SELECTED_WORK } from './selectedWork';
import type {
  ContextLayerData,
  EvidenceEntry,
  OmittedConditionFigureData,
  SpanFigureData,
} from './selectedWork';

export type SkillExampleRef = 'legalContext' | 'legalSpan' | 'preparedPolicy';

export type SkillExampleRaw =
  | { from: SkillExampleRef }
  | { title: string; pairs: Array<[string, string]> };

export interface SkillRowRaw {
  id: string;
  skill: string;
  projectId: IndexProjectId;
  proofKeys: string[];
  use: string;
  check: string;
  lesson: string;
  example: SkillExampleRaw;
}

export interface SkillGroupRaw {
  title: string;
  rows: SkillRowRaw[];
}

interface SkillsRaw {
  copy: {
    heading: string;
    intro: string;
    columns: [string, string, string];
    checkLabel: string;
    lessonLabel: string;
    expandAll: string;
    collapseAll: string;
    returnLabel: string;
  };
  initialOpen: string[];
  groups: SkillGroupRaw[];
}

export type ResolvedSkillExample =
  | { kind: 'pairs'; title: string; pairs: Array<[string, string]> }
  | { kind: 'legalContext'; data: ContextLayerData }
  | { kind: 'legalSpan'; data: SpanFigureData }
  | { kind: 'preparedPolicy'; data: OmittedConditionFigureData };

export interface ResolvedSkillRow {
  id: string;
  skill: string;
  projectId: IndexProjectId;
  project: ResolvedIndexItem;
  use: string;
  check: string;
  lesson: string;
  primaryProof: (EvidenceEntry & { key: string }) | null;
  secondaryProofs: Array<EvidenceEntry & { key: string }>;
  example: ResolvedSkillExample;
}

export interface ResolvedSkillGroup {
  numberLabel: string;
  title: string;
  rows: ResolvedSkillRow[];
}

const RAW = rawSkills as unknown as SkillsRaw;

export const SKILLS_COPY = RAW.copy;
export const SKILLS_INITIAL_OPEN: string[] = RAW.initialOpen;

function resolveExample(example: SkillExampleRaw): ResolvedSkillExample {
  if ('from' in example) {
    if (example.from === 'legalContext') {
      const legal = SELECTED_WORK.stories.find((s) => s.id === 'legal');
      if (legal?.methods.context) {
        return { kind: 'legalContext', data: legal.methods.context };
      }
    }
    if (example.from === 'legalSpan') {
      const legal = SELECTED_WORK.stories.find((s) => s.id === 'legal');
      if (legal?.figure.kind === 'span') {
        return { kind: 'legalSpan', data: legal.figure };
      }
    }
    if (example.from === 'preparedPolicy') {
      const grounding = SELECTED_WORK.stories.find((s) => s.id === 'grounding');
      if (grounding?.figure.kind === 'omittedCondition') {
        return { kind: 'preparedPolicy', data: grounding.figure };
      }
    }
    return { kind: 'pairs', title: '', pairs: [] };
  }
  return { kind: 'pairs', title: example.title, pairs: example.pairs };
}

/**
 * Resolve every row strictly through the existing Phase 4B 12-project resolver.
 * Each proofKey must belong to that project (no copied URLs, no guessed links).
 */
export const SKILL_GROUPS_DATA: ResolvedSkillGroup[] = RAW.groups.map((group, gIdx) => ({
  numberLabel: String(gIdx + 1).padStart(2, '0'),
  title: group.title,
  rows: group.rows.map((row) => {
    const project = INDEX_ITEMS[row.projectId];
    const allowedProofs = new Map(project.allEvidence.map((e) => [e.key, e]));
    const resolvedProofs = row.proofKeys
      .map((key) => allowedProofs.get(key) ?? null)
      .filter((e): e is EvidenceEntry & { key: string } => e !== null);

    return {
      id: row.id,
      skill: row.skill,
      projectId: row.projectId,
      project,
      use: row.use,
      check: row.check,
      lesson: row.lesson,
      primaryProof: resolvedProofs[0] ?? null,
      secondaryProofs: resolvedProofs.slice(1),
      example: resolveExample(row.example),
    };
  }),
}));

export const ALL_SKILL_ROW_IDS: string[] = SKILL_GROUPS_DATA.flatMap((g) =>
  g.rows.map((r) => r.id),
);

/** Event payload emitted when jumping from a Skills row to its supporting project. */
export interface JumpFromSkillsDetail {
  skillId: string;
  projectId: IndexProjectId;
  anchor: string;
  openSkillIds: string[];
  originalUrl: string;
  linkOffsetTop: number;
  scrollY: number;
}

/** Event payload emitted by the coordinator to restore Skills after Back / Back to skills. */
export interface RestoreSkillsDetail {
  skillId: string;
  openSkillIds: string[];
  linkOffsetTop: number;
  scrollY: number;
}
