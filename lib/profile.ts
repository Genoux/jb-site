import "server-only";
import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { sql } from "./db";
import { handleOf } from "./utils";

export const PROFILE_TAG = "profile";

export type Profile = {
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  resumeUrl: string;
  photoCredit: string;
};

type SocialLink = { handle: string; href: string };

/** What the public components need, in the shape they render it. */
export type SiteProfile = {
  github: SocialLink;
  linkedin: SocialLink;
  emailParts: string[];
  photoCredit: string;
};

const PROFILE_COLUMNS = sql`github_url as "githubUrl", linkedin_url as "linkedinUrl", email, resume_url as "resumeUrl", photo_credit as "photoCredit"`;

export const getProfile = async () => {
  const [profile] = (await sql`select ${PROFILE_COLUMNS} from profile`) as Profile[];
  return profile;
};

const getPublishedProfile = async () => {
  const [profile] = (await sql`select ${PROFILE_COLUMNS} from published_profile`) as Profile[];
  return profile;
};

const getCachedPublishedProfile = unstable_cache(getPublishedProfile, [PROFILE_TAG], { tags: [PROFILE_TAG] });

export const loadProfile = async () => ((await draftMode()).isEnabled ? getProfile() : getCachedPublishedProfile());

export async function loadSiteProfile(): Promise<SiteProfile> {
  const profile = await loadProfile();
  return {
    github: { handle: `@${handleOf(profile.githubUrl)}`, href: profile.githubUrl },
    linkedin: { handle: handleOf(profile.linkedinUrl), href: profile.linkedinUrl },
    // Sent in parts and joined only on click (EmailButton), so the address never sits whole in the page.
    emailParts: profile.email.split("@"),
    photoCredit: profile.photoCredit,
  };
}
