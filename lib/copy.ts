import "server-only";
import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { mapLocales, routing, type Locale } from "@/i18n/routing";
import { sql } from "@/lib/db";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

export const COPY_TAG = "copy";

type Messages = typeof en;
type MessageBranch = Record<string, unknown>;

const isBranch = (node: unknown): node is MessageBranch => typeof node === "object" && node !== null;

export const DEFAULT_MESSAGES: Record<Locale, Messages> = { fr, en };

/** Every top-level namespace of the messages is a section of the site, editable in the admin. */
export const COPY_SECTIONS = Object.keys(DEFAULT_MESSAGES[routing.defaultLocale]) as (keyof Messages)[];
export type CopySection = (typeof COPY_SECTIONS)[number];

export const isCopySection = (value: string): value is CopySection => COPY_SECTIONS.some((section) => section === value);

type CopyOverride = { key: string; locale: Locale; value: string };
type CopyString = { key: string; value: string };

export type CopyField = {
  key: string;
  label: string;
  defaults: Record<Locale, string>;
  saved: Record<Locale, string>;
};

/** The strings under a node, keyed by their dot path (arrays by index: about.timeline.0.text). */
export const flattenCopy = (node: unknown, path: string): CopyString[] => {
  if (typeof node === "string") return [{ key: path, value: node }];
  if (!isBranch(node)) return [];
  return Object.entries(node).flatMap(([segment, child]) => flattenCopy(child, `${path}.${segment}`));
};

const getCopyOverrides = async () => (await sql`select key, locale, value from copy_overrides`) as CopyOverride[];

const getPublishedCopyOverrides = async () =>
  (await sql`select key, locale, value from published_copy_overrides`) as CopyOverride[];

const getCachedPublishedOverrides = unstable_cache(getPublishedCopyOverrides, [COPY_TAG], { tags: [COPY_TAG] });

/**
 * An override only replaces a string that still exists in the JSON, so renaming or removing a key in code
 * drops its override instead of resurrecting it.
 */
const replaceString = (messages: MessageBranch, key: string, value: string) => {
  const path = key.split(".");
  const leaf = path.pop()!;
  const parent = path.reduce<unknown>((node, segment) => (isBranch(node) ? node[segment] : undefined), messages);
  if (isBranch(parent) && typeof parent[leaf] === "string") parent[leaf] = value;
};

export async function loadMessages(locale: Locale): Promise<Messages> {
  const messages = structuredClone(DEFAULT_MESSAGES[locale]);
  const overrides = (await draftMode()).isEnabled ? await getCopyOverrides() : await getCachedPublishedOverrides();
  overrides
    .filter((override) => override.locale === locale)
    .forEach((override) => replaceString(messages, override.key, override.value));
  return messages;
}

const sectionDefaults = (section: CopySection) =>
  mapLocales((locale) => new Map(flattenCopy(DEFAULT_MESSAGES[locale][section], section).map((entry) => [entry.key, entry.value])));

export async function getCopySummaries() {
  const editedKeys = new Set((await getCopyOverrides()).map((override) => override.key));
  return COPY_SECTIONS.map((section) => {
    const keys = [...sectionDefaults(section)[routing.defaultLocale].entries()];
    return {
      section,
      count: keys.length,
      sample: keys[0]?.[1] ?? "",
      editedCount: keys.filter(([key]) => editedKeys.has(key)).length,
    };
  });
}

export async function getSectionCopy(section: CopySection): Promise<CopyField[]> {
  const overrides = await getCopyOverrides();
  const defaults = sectionDefaults(section);
  const defaultOf = (locale: Locale, key: string) => defaults[locale].get(key) ?? "";
  const overrideOf = (locale: Locale, key: string) =>
    overrides.find((override) => override.locale === locale && override.key === key)?.value;

  return [...defaults[routing.defaultLocale].keys()].map((key) => ({
    key,
    label: key.slice(section.length + 1),
    defaults: mapLocales((locale) => defaultOf(locale, key)),
    saved: mapLocales((locale) => overrideOf(locale, key) ?? defaultOf(locale, key)),
  }));
}
