import "server-only";
import { unstable_cache } from "next/cache";
import type { Locale } from "@/i18n/routing";
import { sql } from "./db";
import type { Project, ProjectRecord } from "./projects";

export const PROJECTS_TAG = "projects";

const RECORD_COLUMNS = sql`id, year, category, stack, built_with_agents as "builtWithAgents", title, description, detail, url, github, images`;

export const getProjectRecords = async () =>
  (await sql`select ${RECORD_COLUMNS} from projects order by position`) as ProjectRecord[];

export const getProjectRecord = async (id: string) => {
  const [record] = (await sql`select ${RECORD_COLUMNS} from projects where id = ${id}`) as ProjectRecord[];
  return record ?? null;
};

const getCachedProjectRecords = unstable_cache(getProjectRecords, [PROJECTS_TAG], { tags: [PROJECTS_TAG] });

const toParagraphs = (text: string) =>
  text
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " "));

const localizeProject = (record: ProjectRecord, locale: Locale): Project => ({
  id: record.id,
  year: record.year,
  category: record.category,
  stack: record.stack,
  builtWithAgents: record.builtWithAgents,
  title: record.title[locale],
  description: record.description[locale],
  paragraphs: toParagraphs(record.detail[locale]),
  url: record.url ?? undefined,
  github: record.github ?? undefined,
  images: record.images,
});

export async function getProjects(locale: Locale): Promise<Project[]> {
  return (await getCachedProjectRecords()).map((record) => localizeProject(record, locale));
}
