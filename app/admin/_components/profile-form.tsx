"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import type { Profile } from "@/lib/profile";
import { cn } from "@/lib/utils";
import { discardUploads } from "../actions";
import { createResumeUpload, saveProfile } from "../profile-actions";
import { checkProfile, RESUME_FILE_NAME, RESUME_TYPE } from "../profile-input";
import { Button } from "./button";
import { controlClassName, Field, Panel } from "./field";
import { SaveBar } from "./save-bar";
import { useToast } from "./toast";

const TEXT_FIELDS = [
  { key: "githubUrl", label: "GitHub", hint: "Footer, work section and maintenance page", type: "url" },
  { key: "linkedinUrl", label: "LinkedIn", hint: "Footer and maintenance page", type: "url" },
  { key: "email", label: "Email", hint: "The footer's email button", type: "email" },
  { key: "photoCredit", label: "Hero photo credit", hint: "Footer", type: "text" },
] as const;

const FIELD_KEYS = [...TEXT_FIELDS.map((field) => field.key), "resumeUrl"] as const;

export function ProfileForm({ profile }: { profile: Profile }) {
  const form = useRef<HTMLFormElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [savedValues, setSavedValues] = useState(profile);
  const [values, setValues] = useState(profile);
  const [isUploading, setIsUploading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const showToast = useToast();

  const errors = checkProfile(values);
  const changedCount = FIELD_KEYS.filter((key) => values[key] !== savedValues[key]).length;
  const hasUnsavedUpload = values.resumeUrl !== savedValues.resumeUrl;

  const setValue = (key: keyof Profile, value: string) => setValues((current) => ({ ...current, [key]: value }));

  const uploadResume = async (file: File | undefined) => {
    if (!file) return;
    if (file.type !== RESUME_TYPE) {
      showToast("The CV has to be a PDF", "error");
      return;
    }
    setIsUploading(true);
    try {
      const { uploadUrl, url } = await createResumeUpload();
      const response = await fetch(uploadUrl, { method: "PUT", body: file, headers: { "content-type": RESUME_TYPE } });
      if (!response.ok) throw new Error(`Storage answered ${response.status}`);
      if (hasUnsavedUpload) void discardUploads([values.resumeUrl]);
      setValue("resumeUrl", url);
    } catch {
      showToast(`${file.name} did not upload. Try again.`, "error");
    } finally {
      setIsUploading(false);
    }
  };

  const save = () =>
    startTransition(async () => {
      const result = await saveProfile(values);
      if (result.status === "error") {
        showToast(result.message, "error");
        return;
      }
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
      className="flex flex-col gap-6"
    >
      <Panel title="Links">
        {TEXT_FIELDS.map((field) => (
          <Field key={field.key} label={field.label} hint={field.hint}>
            <input
              type={field.type}
              value={values[field.key]}
              onChange={(event) => setValue(field.key, event.target.value)}
              aria-invalid={Boolean(errors[field.key])}
              className={cn(controlClassName, errors[field.key] && "border-signal focus:border-signal")}
            />
            {errors[field.key] && <span className="text-xs text-signal">{errors[field.key]}</span>}
          </Field>
        ))}
      </Panel>

      <Panel title="CV">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <a href={values.resumeUrl} target="_blank" rel="noreferrer" className="truncate underline-offset-4 hover:underline">
              {RESUME_FILE_NAME}
            </a>
            <span className="text-xs text-muted">
              {hasUnsavedUpload ? "New upload, not saved yet." : "What visitors download from the CV buttons."}
            </span>
          </span>
          <Button onClick={() => fileInput.current?.click()} disabled={isUploading || isPending}>
            {isUploading ? "Uploading…" : "Upload a new PDF"}
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept={RESUME_TYPE}
            className="hidden"
            onChange={(event) => {
              void uploadResume(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </div>
        {errors.resumeUrl && <span className="text-xs text-signal">{errors.resumeUrl}</span>}
      </Panel>

      <SaveBar
        form={form}
        isVisible={changedCount > 0}
        isPending={isPending || isUploading}
        status={`${changedCount} unsaved ${changedCount === 1 ? "change" : "changes"}`}
        saveLabel="Save changes"
        onDiscard={() => {
          if (hasUnsavedUpload) void discardUploads([values.resumeUrl]);
          setValues(savedValues);
        }}
      />
    </form>
  );
}
