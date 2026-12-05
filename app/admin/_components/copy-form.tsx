"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { mapLocales, routing } from "@/i18n/routing";
import type { CopyField } from "@/lib/copy";
import { cn } from "@/lib/utils";
import { saveCopySection } from "../copy-actions";
import { checkCopy, type CopyValues } from "../copy-input";
import { Button } from "./button";
import { textareaClassName } from "./field";
import { SaveBar } from "./save-bar";
import { useToast } from "./toast";

const valuesOf = (fields: CopyField[], pick: (field: CopyField) => CopyField["saved"]): CopyValues =>
  mapLocales((locale) => Object.fromEntries(fields.map((field) => [field.key, pick(field)[locale]])));

export function CopyForm({ section, fields }: { section: string; fields: CopyField[] }) {
  const form = useRef<HTMLFormElement>(null);
  const [savedValues, setSavedValues] = useState(() => valuesOf(fields, (field) => field.saved));
  const [values, setValues] = useState(savedValues);
  const [serverErrors, setServerErrors] = useState<Partial<CopyValues>>({});
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const showToast = useToast();

  const changedCount = routing.locales.flatMap((locale) =>
    fields.filter((field) => values[locale][field.key] !== savedValues[locale][field.key]),
  ).length;

  const setValue = (locale: keyof CopyValues, key: string, value: string) =>
    setValues((current) => ({ ...current, [locale]: { ...current[locale], [key]: value } }));

  const resetToDefault = (field: CopyField) =>
    setValues((current) => mapLocales((locale) => ({ ...current[locale], [field.key]: field.defaults[locale] })));

  const save = () =>
    startTransition(async () => {
      const result = await saveCopySection(section, values);
      if (result.status === "error") {
        setServerErrors(result.errors);
        showToast("Some strings need fixing", "error");
        return;
      }
      setServerErrors({});
      setSavedValues(values);
      showToast("Saved. Publish to put it on the site.");
      router.refresh();
    });

  return (
    <form
      ref={form}
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
      className="flex flex-col overflow-hidden rounded-[4px] border border-line bg-line"
    >
      <div className="hidden grid-cols-[14rem_1fr_1fr] gap-px md:grid">
        {["Key", ...routing.locales.map((locale) => locale.toUpperCase())].map((heading) => (
          <span key={heading} className="bg-cell px-5 py-3 text-sm text-muted">
            {heading}
          </span>
        ))}
      </div>

      {fields.map((field) => {
        const isEdited = routing.locales.some((locale) => values[locale][field.key] !== field.defaults[locale]);
        return (
          <div key={field.key} className="mt-px grid gap-px md:grid-cols-[14rem_1fr_1fr]">
            <div className="flex flex-col items-start gap-2 bg-cell px-5 py-4">
              <span className="text-sm break-all">{field.label}</span>
              {isEdited && (
                <Button
                  tone="quiet"
                  className="-ml-2 h-7 px-2 text-xs"
                  title="Restore the text from messages/*.json"
                  onClick={() => resetToDefault(field)}
                >
                  Reset to default
                </Button>
              )}
            </div>
            {routing.locales.map((locale) => {
              const value = values[locale][field.key];
              const problem = checkCopy(value, field.defaults[locale]) ?? serverErrors[locale]?.[field.key];
              return (
                <label key={locale} className="flex flex-col gap-2 bg-cell px-5 py-4">
                  <span className="text-xs text-muted md:sr-only">{locale.toUpperCase()}</span>
                  <textarea
                    rows={1}
                    value={value}
                    onChange={(event) => setValue(locale, field.key, event.target.value)}
                    aria-invalid={Boolean(problem)}
                    className={cn(
                      textareaClassName,
                      value !== field.defaults[locale] && "border-line-strong",
                      problem && "border-signal focus:border-signal",
                    )}
                  />
                  {problem && <span className="text-xs text-signal">{problem}</span>}
                </label>
              );
            })}
          </div>
        );
      })}

      <SaveBar
        form={form}
        isVisible={changedCount > 0}
        isPending={isPending}
        status={`${changedCount} unsaved ${changedCount === 1 ? "change" : "changes"}`}
        saveLabel="Save changes"
        onDiscard={() => {
          setValues(savedValues);
          setServerErrors({});
        }}
      />
    </form>
  );
}
