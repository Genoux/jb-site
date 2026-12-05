"use server";

import { refresh } from "next/cache";
import { after } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { sql } from "@/lib/db";
import { deleteUnusedMedia, RESUME_MEDIA_PREFIX } from "@/lib/media";
import type { Profile } from "@/lib/profile";
import { presignUpload } from "@/lib/storage";
import { profileInput, RESUME_FILE_NAME, RESUME_TYPE } from "./profile-input";

export type ProfileSaveResult = { status: "saved" } | { status: "error"; message: string };

export async function saveProfile(draft: Profile): Promise<ProfileSaveResult> {
  await requireAdmin();
  const parsed = profileInput.safeParse(draft);
  if (!parsed.success) return { status: "error", message: z.prettifyError(parsed.error) };

  const profile = parsed.data;
  const [{ previousResumeUrl }] = (await sql`
    update profile set
      github_url = ${profile.githubUrl}, linkedin_url = ${profile.linkedinUrl}, email = ${profile.email},
      resume_url = ${profile.resumeUrl}, photo_credit = ${profile.photoCredit}, updated_at = now()
    from (select resume_url from profile) as previous
    returning previous.resume_url as "previousResumeUrl"`) as { previousResumeUrl: string }[];

  refresh();
  if (previousResumeUrl !== profile.resumeUrl) after(() => deleteUnusedMedia([previousResumeUrl]));
  return { status: "saved" };
}

// Each upload gets its own folder, so the file keeps a readable name for whoever downloads it.
export async function createResumeUpload() {
  await requireAdmin();
  return presignUpload(`${RESUME_MEDIA_PREFIX}${crypto.randomUUID()}/${RESUME_FILE_NAME}`, RESUME_TYPE);
}
