"use server";

import { refresh, updateTag } from "next/cache";
import { after } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";
import { COPY_TAG } from "@/lib/copy";
import { sql } from "@/lib/db";
import { PROJECTS_TAG } from "@/lib/load-projects";
import { deleteUnusedMedia, getDraftMedia, getPublishedMedia } from "@/lib/media";
import { PROFILE_TAG } from "@/lib/profile";

export async function publishChanges() {
  await requireAdmin();
  const previouslyPublished = await getPublishedMedia();
  await sql.transaction([
    sql`delete from published_projects`,
    sql`insert into published_projects select * from projects`,
    sql`delete from published_copy_overrides`,
    sql`insert into published_copy_overrides select * from copy_overrides`,
    sql`delete from published_profile`,
    sql`insert into published_profile select * from profile`,
  ]);
  updateTag(PROJECTS_TAG);
  updateTag(COPY_TAG);
  updateTag(PROFILE_TAG);
  after(() => deleteUnusedMedia(previouslyPublished));
}

export async function discardChanges() {
  await requireAdmin();
  const drafted = await getDraftMedia();
  await sql.transaction([
    sql`delete from projects`,
    sql`insert into projects select * from published_projects`,
    sql`delete from copy_overrides`,
    sql`insert into copy_overrides select * from published_copy_overrides`,
    sql`delete from profile`,
    sql`insert into profile select * from published_profile`,
  ]);
  refresh();
  after(() => deleteUnusedMedia(drafted));
}
