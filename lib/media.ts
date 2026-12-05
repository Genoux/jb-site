import "server-only";
import { sql } from "@/lib/db";
import { deleteMedia, listMedia } from "@/lib/storage";

export const PROJECT_MEDIA_PREFIX = "projects/";

// An upload sits unreferenced in an open editor until the project is saved, so the sweep spares recent files.
const UNSAVED_UPLOAD_GRACE_MS = 60 * 60 * 1000;

const referencedImages = async () =>
  new Set(((await sql`select distinct unnest(images) as image from projects`) as { image: string }[]).map((row) => row.image));

/** Deletes the given files, skipping any a project still uses: a saved image is never removed. */
export async function deleteUnusedMedia(urls: string[]) {
  if (urls.length === 0) return;
  const inUse = await referencedImages();
  await deleteMedia(urls.filter((url) => !inUse.has(url)));
}

/** Catches what deleteUnusedMedia never sees: uploads abandoned by a closed tab or a project never created. */
export async function sweepUnusedMedia() {
  const [stored, inUse] = await Promise.all([listMedia(PROJECT_MEDIA_PREFIX), referencedImages()]);
  const cutoff = Date.now() - UNSAVED_UPLOAD_GRACE_MS;
  await deleteMedia(
    stored.filter((media) => !inUse.has(media.url) && media.lastModified.getTime() < cutoff).map((media) => media.url),
  );
}
