import "server-only";
import { sql } from "@/lib/db";
import { deleteMedia, listMedia } from "@/lib/storage";

export const PROJECT_MEDIA_PREFIX = "projects/";

// An upload sits unreferenced in an open editor until the project is saved, so the sweep spares recent files.
const UNSAVED_UPLOAD_GRACE_MS = 60 * 60 * 1000;

// The published site can still show an image the draft dropped, so both count until the next publish.
const referencedImages = async () =>
  new Set(
    (
      (await sql`
        select unnest(images) as image from projects
        union select unnest(images) from published_projects`) as { image: string }[]
    ).map((row) => row.image),
  );

/** Deletes the given files, skipping any a draft or the published site still uses. */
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
