import rawProfile from './profile.json';
import { INDEX_ITEMS, MERGED_EVIDENCE } from './projectIndex';
import type { IndexProjectId, ResolvedIndexItem } from './projectIndex';
import { SELECTED_WORK } from './selectedWork';
import type { EvidenceEntry } from './selectedWork';

export type CourseDiagramRaw =
  | {
      source: 'legalContext';
      label: string;
      names: { local: string; global: string };
    }
  | {
      label: string;
      pairs: Array<[string, string]>;
    };

export interface CourseRaw {
  code: string;
  name: string;
  projectId: IndexProjectId;
  proofKey: string;
  question: string;
  answer: string;
  diagram: CourseDiagramRaw;
  method: string;
}

interface ProfileRaw {
  availability: {
    openToWork: boolean;
    label: string;
  };
  about: {
    heading: string;
    intro: string;
    education: {
      institution: string;
      degree: string;
      startYear: number;
      graduationYear: number;
      status: string;
    };
    moreLabel: string;
  };
  coursework: {
    heading: string;
    hint: string;
    initial: string;
    methodLabel: string;
    returnLabel: string;
    courses: CourseRaw[];
  };
  contact: {
    heading: string;
    intent: string;
    emailLabel: string;
    copyLabel: string;
    copiedLabel: string;
    openForm: string;
    closeForm: string;
    githubLabel: string;
    linkedinLabel: string;
  };
  footer: {
    topLabel: string;
  };
}

export type ResolvedCourseDiagram =
  | {
      kind: 'layers';
      label: string;
      layers: Array<'local' | 'global'>;
      names: { local: string; global: string };
    }
  | {
      kind: 'pairs';
      label: string;
      pairs: Array<[string, string]>;
    };

export interface ResolvedCourse {
  code: string;
  indexLabel: string;
  name: string;
  projectId: IndexProjectId;
  project: ResolvedIndexItem;
  proof: (EvidenceEntry & { key: string }) | null;
  question: string;
  answer: string;
  diagram: ResolvedCourseDiagram;
  method: string;
}

const RAW = rawProfile as unknown as ProfileRaw;

export const PROFILE_AVAILABILITY = RAW.availability;
export const PROFILE_ABOUT = RAW.about;
export const PROFILE_COURSEWORK_COPY = RAW.coursework;
export const PROFILE_CONTACT = RAW.contact;
export const PROFILE_FOOTER = RAW.footer;

const totalCount = String(RAW.coursework.courses.length).padStart(2, '0');

export const RESOLVED_COURSES: ResolvedCourse[] = RAW.coursework.courses.map((course, idx) => {
  const project = INDEX_ITEMS[course.projectId];
  const belongsToProject = project.proofKeys.includes(course.proofKey);
  const rawProof = belongsToProject ? MERGED_EVIDENCE[course.proofKey] : undefined;
  const proof = rawProof ? { key: course.proofKey, ...rawProof } : null;

  let diagram: ResolvedCourseDiagram;
  if ('source' in course.diagram && course.diagram.source === 'legalContext') {
    const legal = SELECTED_WORK.stories.find((s) => s.id === 'legal');
    diagram = {
      kind: 'layers',
      label: course.diagram.label,
      layers: legal?.methods.context?.layers ?? [],
      names: course.diagram.names,
    };
  } else {
    const pairDiagram = course.diagram as { label: string; pairs: Array<[string, string]> };
    diagram = {
      kind: 'pairs',
      label: pairDiagram.label,
      pairs: pairDiagram.pairs,
    };
  }

  return {
    code: course.code,
    indexLabel: `${String(idx + 1).padStart(2, '0')} OF ${totalCount}`,
    name: course.name,
    projectId: course.projectId,
    project,
    proof,
    question: course.question,
    answer: course.answer,
    diagram,
    method: course.method,
  };
});

/** Event payload emitted when jumping from an About coursework link to its project. */
export interface JumpFromAboutDetail {
  courseCode: string;
  methodOpen: boolean;
  projectId: IndexProjectId;
  anchor: string;
  linkOffsetTop: number;
  scrollY: number;
}

/** Event payload emitted by the coordinator to restore About after Back / Back to About. */
export interface RestoreAboutDetail {
  courseCode: string;
  methodOpen: boolean;
  linkOffsetTop: number;
  scrollY: number;
}
