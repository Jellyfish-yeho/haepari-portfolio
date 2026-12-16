export const PROJECT_IDS = ["platform", "econtract", "legal", "ehs", "mall"] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];

export const CASE_SLUGS = ["token-refresh", "config-grid", "rental-pricing"] as const;
export type CaseSlug = (typeof CASE_SLUGS)[number];

export const CASE_SECTION_IDS = ["problem", "work", "result", "retrospective"] as const;
export type CaseSectionId = (typeof CASE_SECTION_IDS)[number];

export type Profile = {
  name: string;
  role: string;
  years: number;
  headline: string[];
  tagline: string[];
  summary: string;
  strengths: { title: string; description: string }[];
  email: string;
  github: string;
  siteUrl: string;
};

export type Project = {
  id: ProjectId;
  title: string;
  period?: string;
  foundation?: boolean;
  description?: string;
  team?: string;
  stack: string[];
  scope: string;
  highlight?: { title: string; caseSlug?: CaseSlug };
  points?: string[];
};

export type Experience = {
  company: { name: string; role: string; period: string; summary: string };
  projects: Project[];
  collaboration: string[];
  otherProjects: { title: string; stack?: string; description: string }[];
  previous: { name: string; role: string; period: string; items: string[] }[];
  education: string[];
};

export type Skill = {
  name: string;
  group: "core" | "tools";
  usages: { project: ProjectId; usage: string }[];
};

export type CaseMeta = {
  slug: CaseSlug;
  title: string;
  summary: string;
  project: ProjectId;
  period?: string;
  role?: string;
  stack: string[];
};

export type CaseSection = { id: CaseSectionId; title: string };
