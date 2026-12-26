export type ViewMode = 'control' | 'recruiter';

export type ProjectCategory =
  | 'Flagship SaaS'
  | 'Computer Vision & AI'
  | 'Document AI'
  | 'Data & BI'
  | 'QA Automation'
  | 'Predictive ML'
  | 'Automation Engine'
  | 'Developer Tooling';

export type LaunchTier = 'instant-demo' | 'instant-preview' | 'wake-aware';

export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
  accent?: 'cyan' | 'emerald' | 'amber' | 'violet';
}

export interface ArchitectureStep {
  node: string;
  sublabel: string;
  layer: 'client' | 'api' | 'engine' | 'data' | 'infra';
}

export interface EngineeringDecision {
  question: string;
  answer: string;
}

export interface Project {
  id: string;
  slug: string;
  code: string;
  name: string;
  shortName: string;
  category: ProjectCategory;
  tagline: string;
  summary: string;
  flagship?: boolean;
  liveUrl: string;
  launchTier: LaunchTier;
  launchLabel: string;
  launchNote: string;
  repoUrl?: string;
  repoName: string;
  isPrivateRepo?: boolean;
  apiDocsUrl?: string;
  apiDocsLabel?: string;
  screenshot: string;
  screenshotAlt: string;
  accent: string;
  skillIds: string[];
  stackTags: string[];
  metrics: ProjectMetric[];
  headlineMetric: { value: string; label: string };
  architecture: ArchitectureStep[];
  decisions: EngineeringDecision[];
  highlights: string[];
  orbitPosition: [number, number, number];
  pushedAtFallback: string;
}

export interface SkillNode {
  id: string;
  label: string;
  shortLabel: string;
  group: 'backend' | 'data' | 'ai-cv' | 'qa-devops' | 'frontend';
  color: string;
  orbitPosition: [number, number, number];
  summary: string;
}

export interface TelemetryRepo {
  name: string;
  language: string | null;
  pushedAt: string;
  stars: number;
  forks: number;
  isPrivate?: boolean;
}

export interface TelemetryEndpoint {
  id: string;
  name: string;
  url: string;
  status: number | null;
  ok: boolean;
  checkedAt: string;
  note: string;
}

export interface TelemetryData {
  generatedAt: string;
  source: string;
  workflowRunUrl?: string;
  github: {
    username: string;
    publicRepos: number;
    totalStars: number;
    totalForks: number;
    followers: number;
    latestPushAt: string;
    recentCommitsSample: number | null;
    languages: { name: string; repoCount: number; color: string }[];
    contributionWeeks: { week: string; count: number }[];
    repos: TelemetryRepo[];
  };
  endpoints: TelemetryEndpoint[];
}
