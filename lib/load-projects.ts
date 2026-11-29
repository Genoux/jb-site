import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import type { Locale } from "@/i18n/routing";
import type { Project, ProjectCategory } from "./projects";

type LocalizedText = Record<Locale, string>;

type ProjectSource = {
  id: string;
  year: number;
  category: ProjectCategory;
  stack: string[];
  built_with_agents?: boolean;
  title: LocalizedText;
  description: LocalizedText;
  detail: LocalizedText;
  url?: string;
  github?: string;
  images: string[];
};

const PROJECTS_FILE = path.join(process.cwd(), "data", "projects.yaml");

const toParagraphs = (text: string) =>
  text
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " "));

const localizeProject = (source: ProjectSource, locale: Locale): Project => ({
  id: source.id,
  year: source.year,
  category: source.category,
  stack: source.stack,
  builtWithAgents: source.built_with_agents ?? false,
  title: source.title[locale],
  description: source.description[locale],
  paragraphs: toParagraphs(source.detail[locale]),
  url: source.url,
  github: source.github,
  images: source.images,
});

export function getProjects(locale: Locale): Project[] {
  const sources = yaml.load(fs.readFileSync(PROJECTS_FILE, "utf8")) as ProjectSource[];
  return sources.map((source) => localizeProject(source, locale));
}
