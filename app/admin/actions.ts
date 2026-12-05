"use server";

import { NeonDbError } from "@neondatabase/serverless";
import { updateTag } from "next/cache";
import { after } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { sql } from "@/lib/db";
import { PROJECTS_TAG } from "@/lib/load-projects";
import { deleteUnusedMedia, PROJECT_MEDIA_PREFIX, sweepUnusedMedia } from "@/lib/media";
import { presignUpload } from "@/lib/storage";
import { IMAGE_EXTENSIONS, IMAGE_TYPES, newProjectInput, projectInput, type ProjectDraft } from "./project-input";

export type SaveResult = { status: "error"; message: string } | { status: "saved"; id: string };

const UNIQUE_VIOLATION = "23505";

const invalid = (error: z.ZodError): SaveResult => ({ status: "error", message: z.prettifyError(error) });

const cleanUpMedia = async (released: string[]) => {
  await deleteUnusedMedia(released);
  await sweepUnusedMedia();
};

export async function createProject(draft: ProjectDraft): Promise<SaveResult> {
  await requireAdmin();
  const parsed = newProjectInput.safeParse(draft);
  if (!parsed.success) return invalid(parsed.error);

  const project = parsed.data;
  try {
    await sql`
      insert into projects (id, position, year, category, stack, built_with_agents, title, description, detail, url, github, images)
      values (${project.id}, (select coalesce(max(position) + 1, 0) from projects), ${project.year}, ${project.category},
              ${project.stack}, ${project.builtWithAgents}, ${project.title}, ${project.description}, ${project.detail},
              ${project.url}, ${project.github}, ${project.images})`;
  } catch (error) {
    if (error instanceof NeonDbError && error.code === UNIQUE_VIOLATION) {
      return { status: "error", message: `A project with the id "${project.id}" already exists` };
    }
    throw error;
  }
  updateTag(PROJECTS_TAG);
  after(() => cleanUpMedia([]));
  return { status: "saved", id: project.id };
}

export async function updateProject(id: string, draft: ProjectDraft): Promise<SaveResult> {
  await requireAdmin();
  const parsed = projectInput.safeParse(draft);
  if (!parsed.success) return invalid(parsed.error);

  const project = parsed.data;
  // The FROM subquery reads the row as it was before this statement, so the old images come back in one round trip.
  const [updated] = (await sql`
    update projects set
      year = ${project.year}, category = ${project.category}, stack = ${project.stack},
      built_with_agents = ${project.builtWithAgents}, title = ${project.title}, description = ${project.description},
      detail = ${project.detail}, url = ${project.url}, github = ${project.github}, images = ${project.images},
      updated_at = now()
    from (select images from projects where id = ${id}) as previous
    where projects.id = ${id}
    returning previous.images as "previousImages"`) as { previousImages: string[] }[];
  if (!updated) return { status: "error", message: `No project has the id "${id}"` };

  updateTag(PROJECTS_TAG);
  after(() => cleanUpMedia(updated.previousImages.filter((image) => !project.images.includes(image))));
  return { status: "saved", id };
}

export async function deleteProject(id: string) {
  await requireAdmin();
  const [deleted] = (await sql`delete from projects where id = ${id} returning images`) as { images: string[] }[];
  updateTag(PROJECTS_TAG);
  after(() => cleanUpMedia(deleted?.images ?? []));
}

const projectOrder = z.array(z.string()).min(1);

export async function reorderProjects(ids: string[]) {
  await requireAdmin();
  const orderedIds = projectOrder.parse(ids);
  const [coverage] = (await sql`
    select count(*) filter (where id = any(${orderedIds}))::int as listed, count(*)::int as total from projects`) as {
    listed: number;
    total: number;
  }[];
  if (new Set(orderedIds).size !== orderedIds.length || coverage.listed !== orderedIds.length || coverage.total !== orderedIds.length) {
    throw new Error("The new order has to list every project exactly once");
  }
  await sql`
    update projects set position = ordered.position - 1
    from unnest(${orderedIds}::text[]) with ordinality as ordered(id, position)
    where projects.id = ordered.id`;
  updateTag(PROJECTS_TAG);
}

const imageType = z.enum(IMAGE_TYPES);

export async function createImageUpload(contentType: string) {
  await requireAdmin();
  const type = imageType.parse(contentType);
  return presignUpload(`${PROJECT_MEDIA_PREFIX}${crypto.randomUUID()}.${IMAGE_EXTENSIONS[type]}`, type);
}

const mediaUrls = z.array(z.string());

/** Uploads the editor let go of before saving: a removed tile, or a discarded edit. */
export async function discardUploads(urls: string[]) {
  await requireAdmin();
  await deleteUnusedMedia(mediaUrls.parse(urls));
}
