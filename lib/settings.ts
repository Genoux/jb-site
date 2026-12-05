import "server-only";
import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { sql } from "@/lib/db";

export const SETTINGS_TAG = "settings";

export type SiteSettings = { maintenance: boolean };

export const getSiteSettings = async () => {
  const [settings] = (await sql`select maintenance from site_settings`) as SiteSettings[];
  return settings;
};

const getCachedSiteSettings = unstable_cache(getSiteSettings, [SETTINGS_TAG], { tags: [SETTINGS_TAG] });

/** Draft mode is only ever switched on for the admin (see app/admin/preview), so it doubles as the bypass. */
export async function isSiteHidden() {
  const [{ maintenance }, draft] = await Promise.all([getCachedSiteSettings(), draftMode()]);
  return maintenance && !draft.isEnabled;
}

export const isMaintenanceOn = async () => (await getCachedSiteSettings()).maintenance;
