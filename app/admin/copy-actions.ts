"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { routing } from "@/i18n/routing";
import { requireAdmin } from "@/lib/auth/admin";
import { COPY_SECTIONS, COPY_TAG, DEFAULT_MESSAGES, flattenCopy } from "@/lib/copy";
import { sql } from "@/lib/db";
import { checkCopy, type CopyValues } from "./copy-input";

export type CopySaveResult = { status: "saved" } | { status: "error"; errors: Partial<CopyValues> };

const copySection = z.enum(COPY_SECTIONS);
const copyValues = z.record(z.enum(routing.locales), z.record(z.string(), z.string()));

/**
 * A string that matches its default is stored as no override at all, so "reset" is just restoring the default
 * text. The section's rows are replaced wholesale, which also drops overrides for keys the code no longer has.
 */
export async function saveCopySection(section: string, values: CopyValues): Promise<CopySaveResult> {
  await requireAdmin();
  const sectionName = copySection.parse(section);
  const submitted = copyValues.parse(values);

  const edits = routing.locales.flatMap((locale) =>
    flattenCopy(DEFAULT_MESSAGES[locale][sectionName], sectionName).map(({ key, value: defaultValue }) => ({
      key,
      locale,
      defaultValue,
      value: (submitted[locale][key] ?? "").trim(),
    })),
  );

  const problems = edits.flatMap((edit) => {
    const problem = checkCopy(edit.value, edit.defaultValue);
    return problem ? [{ ...edit, problem }] : [];
  });
  if (problems.length > 0) {
    const errors = problems.reduce<Partial<CopyValues>>(
      (byLocale, { locale, key, problem }) => ({ ...byLocale, [locale]: { ...byLocale[locale], [key]: problem } }),
      {},
    );
    return { status: "error", errors };
  }

  const overrides = edits.filter(({ value, defaultValue }) => value !== defaultValue);
  await sql.transaction([
    sql`delete from copy_overrides where starts_with(key, ${`${sectionName}.`})`,
    sql`
      insert into copy_overrides (key, locale, value)
      select * from unnest(${overrides.map((edit) => edit.key)}::text[], ${overrides.map((edit) => edit.locale)}::text[],
                           ${overrides.map((edit) => edit.value)}::text[])`,
  ]);
  updateTag(COPY_TAG);
  return { status: "saved" };
}
