import type { Locale } from "@/i18n/routing";

export type CopyValues = Record<Locale, Record<string, string>>;

const placeholdersOf = (text: string) => [...new Set(Array.from(text.matchAll(/\{\s*(\w+)/g), (match) => match[1]))].sort();

export function checkCopy(value: string, defaultValue: string) {
  if (!value.trim()) return "Can't be empty";
  const expected = placeholdersOf(defaultValue);
  if (expected.join() !== placeholdersOf(value).join()) {
    return `Keep exactly these placeholders: ${expected.map((name) => `{${name}}`).join(" ")}`;
  }
  return null;
}
