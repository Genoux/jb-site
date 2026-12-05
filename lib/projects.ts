import type { Locale } from "@/i18n/routing";

export const PROJECT_CATEGORIES = ["tools", "web", "installations"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type LocalizedText = Record<Locale, string>;

/** A project as stored: both languages, with the detail as one text whose paragraphs are split by blank lines. */
export type ProjectRecord = {
  id: string;
  year: number;
  category: ProjectCategory;
  stack: string[];
  builtWithAgents: boolean;
  title: LocalizedText;
  description: LocalizedText;
  detail: LocalizedText;
  url: string | null;
  github: string | null;
  images: string[];
};

export type Project = {
  id: string;
  year: number;
  category: ProjectCategory;
  stack: string[];
  builtWithAgents: boolean;
  title: string;
  description: string;
  paragraphs: string[];
  url?: string;
  github?: string;
  images: string[];
};

export const countByCategory = (projects: Project[]) =>
  Object.fromEntries(
    PROJECT_CATEGORIES.map((category) => [
      category,
      projects.filter((project) => project.category === category).length,
    ]),
  ) as Record<ProjectCategory, number>;

export const yearRange = (projects: Project[]) => {
  const years = projects.map((project) => project.year);
  return { from: Math.min(...years), to: Math.max(...years) };
};
