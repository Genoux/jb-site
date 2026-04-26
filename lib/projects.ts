import fs from "fs";
import path from "path";
import yaml from "js-yaml";

type LocalizedString = { fr: string; en: string };

type RawProject = {
  id: string;
  year: number;
  tags: string[];
  title: LocalizedString;
  description: LocalizedString;
  detail: LocalizedString;
  url?: string;
  github?: string;
  images: string[];
};

export type Project = {
  id: string;
  year: number;
  tags: string[];
  title: string;
  description: string;
  detail: string;
  url?: string;
  github?: string;
  images: string[];
};

export function getProjects(locale: "fr" | "en" = "fr"): Project[] {
  const filePath = path.join(process.cwd(), "data", "projects.yaml");
  const content = fs.readFileSync(filePath, "utf8");
  const raw = yaml.load(content) as RawProject[];

  return raw.map((p) => ({
    id: p.id,
    year: p.year,
    tags: p.tags,
    title: p.title[locale],
    description: p.description[locale],
    detail: p.detail[locale],
    url: p.url,
    github: p.github,
    images: p.images,
  }));
}
