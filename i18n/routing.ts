import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export const isLocale = (value: string): value is Locale =>
  routing.locales.includes(value as Locale);

export const mapLocales = <Value>(read: (locale: Locale) => Value) =>
  Object.fromEntries(routing.locales.map((locale) => [locale, read(locale)])) as Record<Locale, Value>;
