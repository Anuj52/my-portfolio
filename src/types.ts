export type ProjectCategory = 'ml-nlp' | 'systems-fullstack' | 'data-analytics';

export interface Project {
  id: string;
  title: string;
  shortCategory: string;
  year: string;
  context: string;
  categories: ProjectCategory[];
  tagline: string;
  summary: string;
  highlight: string;
  technicalNotes: string[];
  stack: string[];
  codeUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  reportUrl?: string;
  previewImage?: string;
  previewAlt?: string;
  featured?: boolean;
}

export interface OpenSourceContribution {
  project: string;
  role: string;
  date: string;
  prLabel: string;
  prUrl: string;
  summary: string;
  stack: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface EducationEntry {
  year: string;
  degree: string;
  institute: string;
  note?: string;
}

export interface LeadershipRole {
  role: string;
  organization: string;
  dates: string;
  summary: string;
}

export interface EngineeringPrinciple {
  step: string;
  title: string;
  summary: string;
  practices: string[];
}
