import "server-only";
import { sql } from "@/lib/db";
import { deleteMedia, listMedia } from "@/lib/storage";

export const PROJECT_MEDIA_PREFIX = "projects/";
export const RESUME_MEDIA_PREFIX = "resume/";
const MEDIA_PREFIXES = [PROJECT_MEDIA_PREFIX, RESUME_MEDIA_PREFIX];

// An upload sits unreferenced in an open editor until it is saved, so the sweep spares recent files.
const UNSAVED_UPLOAD_GRACE_MS = 60 * 60 * 1000;

const toUrls = (rows: Record<string, unknown>[]) => (rows as { url: string }[]).map((row) => row.url);

export const getDraftMedia = async () =>
  toUrls(await sql`select unnest(images) as url from projects union select resume_url from profile`);

export const getPublishedMedia = async () =>
  toUrls(await sql`select unnest(images) as url from published_projects union select resume_url from published_profile`);

// The published site can still show a file the draft dropped, so both count until the next publish.
const referencedMedia = async () => new Set((await Promise.all([getDraftMedia(), getPublishedMedia()])).flat());

/** Deletes the given files, skipping any a draft or the published site still uses. */
export async function deleteUnusedMedia(urls: string[]) {
  if (urls.length === 0) return;
  const inUse = await referencedMedia();
  await deleteMedia(urls.filter((url) => !inUse.has(url)));
}

/** Catches what deleteUnusedMedia never sees: uploads abandoned by a closed tab or an edit never saved. */
export async function sweepUnusedMedia() {
  const [stored, inUse] = await Promise.all([
    Promise.all(MEDIA_PREFIXES.map(listMedia)).then((listings) => listings.flat()),
    referencedMedia(),
  ]);
  const cutoff = Date.now() - UNSAVED_UPLOAD_GRACE_MS;
  await deleteMedia(
    stored.filter((media) => !inUse.has(media.url) && media.lastModified.getTime() < cutoff).map((media) => media.url),
  );
}
