import { z } from "zod";
import { mapLocales, routing } from "@/i18n/routing";
import { PROJECT_CATEGORIES, type LocalizedText, type ProjectCategory, type ProjectRecord } from "@/lib/projects";

export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const IMAGE_EXTENSIONS = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
} as const;

export type ImageType = keyof typeof IMAGE_EXTENSIONS;
export const IMAGE_TYPES = Object.keys(IMAGE_EXTENSIONS) as ImageType[];
export const IMAGE_FORMATS = Object.values(IMAGE_EXTENSIONS)
  .map((extension) => extension.toUpperCase())
  .join(", ");

/** What the editor holds and sends: text exactly as typed, validated and normalised by the schemas below. */
export type ProjectDraft = {
  id: string;
  year: string;
  category: ProjectCategory;
  stack: string;
  builtWithAgents: boolean;
  title: LocalizedText;
  description: LocalizedText;
  detail: LocalizedText;
  url: string;
  github: string;
  images: string[];
};

export const toProjectDraft = (record?: ProjectRecord): ProjectDraft => ({
  id: record?.id ?? "",
  year: String(record?.year ?? new Date().getFullYear()),
  category: record?.category ?? PROJECT_CATEGORIES[0],
  stack: record?.stack.join(", ") ?? "",
  builtWithAgents: record?.builtWithAgents ?? false,
  title: record?.title ?? mapLocales(() => ""),
  description: record?.description ?? mapLocales(() => ""),
  detail: record?.detail ?? mapLocales(() => ""),
  url: record?.url ?? "",
  github: record?.github ?? "",
  images: record?.images ?? [],
});

const localizedText = z.record(z.enum(routing.locales), z.string().trim().min(1, "Required in both languages"));

const optionalUrl = z
  .string()
  .trim()
  .transform((value) => value || null)
  .pipe(z.url({ protocol: /^https$/ }).nullable());

const imagePath = z.string().refine((path) => path.startsWith("/") || path.startsWith("https://"), {
  message: "Images are site paths (/projects/…) or https URLs",
});

export const projectInput = z.object({
  year: z.coerce.number().int().min(1990).max(2100),
  category: z.enum(PROJECT_CATEGORIES),
  stack: z.string().transform((value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  ),
  builtWithAgents: z.boolean(),
  title: localizedText,
  description: localizedText,
  detail: localizedText,
  url: optionalUrl,
  github: optionalUrl,
  images: z.array(imagePath),
});

export const newProjectInput = projectInput.extend({
  id: z.string().trim().regex(SLUG_PATTERN, "Lowercase words joined by dashes, like my-project"),
});
