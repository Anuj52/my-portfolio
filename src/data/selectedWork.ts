import rawSelectedWork from './selectedWork.json';

export type StoryId = 'legal' | 'diffusion' | 'grounding' | 'scales';
export type WorkProjectId = 'legal' | 'diffusion' | 'assistant' | 'checker' | 'scales';

export interface SpanFigureData {
  kind: 'span';
  title: string;
  label: string;
  projectId: WorkProjectId;
  documentId: string;
  entityType: string;
  text: string;
  annotation: [number, number];
  tokenCoverage: [number, number];
  extraCharacter: string | null;
  annotationLabel: string;
  tokenLabel: string;
  rangeNote: string;
  initialCaption: string;
  matchedCaption: string;
  matchAction: string;
  resetAction: string;
}

export interface PairedCountRow {
  label: string;
  passed: number;
  evaluated: number;
  sourceKey: string;
}

export interface PairedCountsFigureData {
  kind: 'pairedCounts';
  title: string;
  label: string;
  projectId: WorkProjectId;
  scope: string;
  axis: [number, number];
  unit: string;
  rows: PairedCountRow[];
  caption: string;
}

export interface OmittedConditionFigureData {
  kind: 'omittedCondition';
  title: string;
  label: string;
  projectId: WorkProjectId;
  policy: string;
  claim: string;
  omitted: string;
  revealAction: string;
  resetAction: string;
  caption: string;
}

export interface ComparisonTableRow {
  label: string;
  key: string;
  calibrationPct: number;
  heldOutPct: number;
}

export interface ComparisonTableFigureData {
  kind: 'comparisonTable';
  title: string;
  label: string;
  projectId: WorkProjectId;
  scope: string;
  unit: string;
  direction: string;
  columns: [string, string, string];
  decimals: number;
  rows: ComparisonTableRow[];
  caption: string;
}

export type StoryFigureData =
  | SpanFigureData
  | PairedCountsFigureData
  | OmittedConditionFigureData
  | ComparisonTableFigureData;

export interface ContextLayerData {
  title: string;
  label: string;
  position: number;
  contextLength: number;
  layers: Array<'local' | 'global'>;
  local: [number, number];
  global: [number, number];
  caption: string;
}

export interface StoryMethodsData {
  note: string;
  context?: ContextLayerData;
  control?: PairedCountRow;
  projectId?: WorkProjectId;
  credit?: string;
}

export interface WorkStory {
  id: StoryId;
  title: string;
  projectIds: WorkProjectId[];
  teaser: string;
  figure: StoryFigureData;
  methods: StoryMethodsData;
}

export interface WorkProject {
  title: string;
  anchor: string;
  question: string;
  skills: string[];
  paragraphs: string[];
  proofKeys: string[];
}

export interface EvidenceEntry {
  label: string;
  url: string;
  locator: string;
}

export interface SelectedWorkData {
  heading: string;
  methodsLabel: string;
  stories: WorkStory[];
  projects: Record<WorkProjectId, WorkProject>;
  evidence: Record<string, EvidenceEntry>;
}

export const SELECTED_WORK = rawSelectedWork as unknown as SelectedWorkData;

/** Explicitly map Selected Work anchors to their parent story IDs for deep links and history. */
export const ANCHOR_TO_STORY: Record<string, { storyId: StoryId; targetId: string }> = {
  legal: { storyId: 'legal', targetId: 'legal' },
  diffusion: { storyId: 'diffusion', targetId: 'diffusion' },
  'grounding-assistant': { storyId: 'grounding', targetId: 'grounding-assistant' },
  'grounding-checker': { storyId: 'grounding', targetId: 'grounding-checker' },
  scales: { storyId: 'scales', targetId: 'scales' },
};

/**
 * IDs in `src/constants.ts` that are now represented directly as Selected Work stories.
 * Excluded from the additional archive so these projects never appear twice.
 * (`hackbio` remains in the archive so no previously visible project is lost.)
 */
export const SELECTED_WORK_REPLACED_IDS = new Set<string>([
  'cs781-project',
  'cs787-diffusion-conversion',
  'cs611-g8',
]);
