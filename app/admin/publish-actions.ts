"use server";

import { refresh, updateTag } from "next/cache";
import { after } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";
import { COPY_TAG } from "@/lib/copy";
import { sql } from "@/lib/db";
import { PROJECTS_TAG } from "@/lib/load-projects";
import { deleteUnusedMedia } from "@/lib/media";

const toImages = (rows: Record<string, unknown>[]) => (rows as { image: string }[]).map((row) => row.image);
const getDraftImages = async () => toImages(await sql`select distinct unnest(images) as image from projects`);
const getPublishedImages = async () => toImages(await sql`select distinct unnest(images) as image from published_projects`);

export async function publishChanges() {
  await requireAdmin();
  const previouslyPublished = await getPublishedImages();
  await sql.transaction([
    sql`delete from published_projects`,
    sql`insert into published_projects select * from projects`,
    sql`delete from published_copy_overrides`,
    sql`insert into published_copy_overrides select * from copy_overrides`,
  ]);
  updateTag(PROJECTS_TAG);
  updateTag(COPY_TAG);
  after(() => deleteUnusedMedia(previouslyPublished));
}

export async function discardChanges() {
  await requireAdmin();
  const drafted = await getDraftImages();
  await sql.transaction([
    sql`delete from projects`,
    sql`insert into projects select * from published_projects`,
    sql`delete from copy_overrides`,
    sql`insert into copy_overrides select * from published_copy_overrides`,
  ]);
  refresh();
  after(() => deleteUnusedMedia(drafted));
}
