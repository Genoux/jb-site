export const PROJECT_CATEGORIES = ["tools", "web", "installations"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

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
