"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { sql } from "@/lib/db";
import { SETTINGS_TAG } from "@/lib/settings";

export async function setMaintenance(isOn: boolean) {
  await requireAdmin();
  await sql`update site_settings set maintenance = ${z.boolean().parse(isOn)}, updated_at = now()`;
  updateTag(SETTINGS_TAG);
}
