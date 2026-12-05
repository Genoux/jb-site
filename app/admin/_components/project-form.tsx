"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { routing, type Locale } from "@/i18n/routing";
import { PROJECT_CATEGORIES, type ProjectRecord } from "@/lib/projects";
import { ADMIN_ROUTES } from "@/lib/site";
import { discardUploads, type SaveResult } from "../actions";
import { SLUG_PATTERN, toProjectDraft, type ProjectDraft } from "../project-input";
import { controlClassName, Field, Panel, Segmented, textareaClassName } from "./field";
import { ImagesField } from "./images-field";
import { SaveBar } from "./save-bar";
import { useToast } from "./toast";

const LOCALIZED_FIELDS = ["title", "description", "detail"] as const;
type LocalizedField = (typeof LOCALIZED_FIELDS)[number];

const LOCALE_NAMES: Record<Locale, string> = { fr: "French", en: "English" };

const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const isSameDraft = (first: ProjectDraft, second: ProjectDraft) => JSON.stringify(first) === JSON.stringify(second);

type ProjectFormProps = {
  action: (draft: ProjectDraft) => Promise<SaveResult>;
  record?: ProjectRecord;
};

export function ProjectForm({ action, record }: ProjectFormProps) {
  const router = useRouter();
  const showToast = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [savedDraft, setSavedDraft] = useState(() => toProjectDraft(record));
  const [draft, setDraft] = useState(savedDraft);
  const [locale, setLocale] = useState<Locale>(routing.defaultLocale);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const isNew = !record;
  const isDirty = !isSameDraft(draft, savedDraft);
  const suggestedId = slugify(draft.title.en);

  const update = <Key extends keyof ProjectDraft>(key: Key, value: ProjectDraft[Key]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const updateLocalized = (field: LocalizedField, value: string) =>
    setDraft((current) => ({ ...current, [field]: { ...current[field], [locale]: value } }));

  const missingCount = (target: Locale) => LOCALIZED_FIELDS.filter((field) => !draft[field][target].trim()).length;

  // Saved images are only released by saving; uploads that never made it into a save are deleted right away.
  const releaseUnsaved = (urls: string[]) => {
    const unsaved = urls.filter((url) => !savedDraft.images.includes(url));
    if (unsaved.length > 0) void discardUploads(unsaved);
  };

  const save = () =>
    startTransition(async () => {
      const submitted = { ...draft, id: draft.id || suggestedId };
      const result = await action(submitted);
      if (result.status === "error") {
        setError(result.message);
        return;
      }
      setError(null);
      setSavedDraft(submitted);
      if (isNew) {
        showToast("Project created");
        router.replace(ADMIN_ROUTES.project(result.id));
      } else {
        showToast("Saved");
        router.refresh();
      }
    });

  const discard = () => {
    releaseUnsaved(draft.images);
    setDraft(savedDraft);
    setError(null);
  };

  return (
    <form
      ref={form}
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
      className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]"
    >
      <div className="flex min-w-0 flex-col gap-6">
        <Panel
          title="Copy"
          action={
            <div className="w-48">
              <Segmented
                label="Language"
                value={locale}
                onChange={setLocale}
                options={routing.locales.map((target) => ({
                  value: target,
                  label: (
                    <>
                      {target.toUpperCase()}
                      {missingCount(target) > 0 && <span className="text-xs text-muted">{missingCount(target)} empty</span>}
                    </>
                  ),
                }))}
              />
            </div>
          }
        >
          <Field label="Title" hint={LOCALE_NAMES[locale]}>
            <input
              value={draft.title[locale]}
              onChange={(event) => updateLocalized("title", event.target.value)}
              className={`${controlClassName} text-xl`}
            />
          </Field>
          <Field label="Description" hint="One or two lines, shown in the list">
            <textarea
              value={draft.description[locale]}
              onChange={(event) => updateLocalized("description", event.target.value)}
              className={`${textareaClassName} min-h-20`}
            />
          </Field>
          <Field label="Detail" hint="A blank line starts a new paragraph">
            <textarea
              value={draft.detail[locale]}
              onChange={(event) => updateLocalized("detail", event.target.value)}
              className={`${textareaClassName} min-h-64`}
            />
          </Field>
        </Panel>

        <Panel title="Images">
          <ImagesField
            images={draft.images}
            onChange={(change) => setDraft((current) => ({ ...current, images: change(current.images) }))}
            onRemove={(image) => {
              update("images", draft.images.filter((item) => item !== image));
              releaseUnsaved([image]);
            }}
          />
        </Panel>

        {error && (
          <pre role="alert" className="whitespace-pre-wrap rounded-[4px] border border-signal/50 px-5 py-4 text-sm text-signal">
            {error}
          </pre>
        )}
      </div>

      <div className="flex flex-col gap-6 lg:sticky lg:top-24">
        <Panel title="Details">
          {isNew && (
            <Field label="Id" hint="In the URL, permanent">
              <input
                value={draft.id}
                placeholder={suggestedId}
                onChange={(event) => update("id", event.target.value)}
                pattern={SLUG_PATTERN.source}
                className={controlClassName}
              />
            </Field>
          )}
          <Field label="Year">
            <input
              type="number"
              required
              value={draft.year}
              onChange={(event) => update("year", event.target.value)}
              className={controlClassName}
            />
          </Field>
          <div className="flex flex-col gap-2">
            <span className="text-sm">Category</span>
            <Segmented
              label="Category"
              value={draft.category}
              onChange={(category) => update("category", category)}
              options={PROJECT_CATEGORIES.map((value) => ({ value, label: value }))}
            />
          </div>
          <Field label="Stack" hint="Comma separated">
            <input value={draft.stack} onChange={(event) => update("stack", event.target.value)} className={controlClassName} />
          </Field>
          <label className="flex cursor-pointer items-center justify-between gap-4 text-sm">
            Built with agents
            <input
              type="checkbox"
              checked={draft.builtWithAgents}
              onChange={(event) => update("builtWithAgents", event.target.checked)}
              className="peer sr-only"
            />
            <span className="relative h-5 w-9 rounded-full border border-line-strong bg-bg transition-colors peer-checked:border-fg peer-checked:bg-fg peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-fg after:absolute after:top-0.5 after:left-0.5 after:size-3.5 after:rounded-full after:bg-muted after:transition-transform peer-checked:after:translate-x-4 peer-checked:after:bg-bg" />
          </label>
        </Panel>

        <Panel title="Links">
          <Field label="Live site">
            <input
              type="url"
              placeholder="https://"
              value={draft.url}
              onChange={(event) => update("url", event.target.value)}
              className={controlClassName}
            />
          </Field>
          <Field label="GitHub">
            <input
              type="url"
              placeholder="https://github.com/"
              value={draft.github}
              onChange={(event) => update("github", event.target.value)}
              className={controlClassName}
            />
          </Field>
        </Panel>
      </div>

      <SaveBar
        form={form}
        isVisible={isNew || isDirty}
        isPending={isPending}
        status={isNew ? "New project" : "Unsaved changes"}
        saveLabel={isNew ? "Create project" : "Save changes"}
        onDiscard={isNew ? undefined : discard}
      />
    </form>
  );
}
