import { z } from "zod";
import type { Profile } from "@/lib/profile";
import { handleOf } from "@/lib/utils";

export const RESUME_TYPE = "application/pdf";
export const RESUME_FILE_NAME = "johnbarry-cv.pdf";

export type ProfileErrors = Partial<Record<keyof Profile, string>>;

const profileLink = (hostname: RegExp, example: string) =>
  z
    .string()
    .trim()
    .pipe(z.url({ protocol: /^https$/, hostname, error: `A link like ${example}` }))
    .refine((href) => handleOf(href) !== "", `A link like ${example}`);

export const profileInput = z.object({
  githubUrl: profileLink(/^(www\.)?github\.com$/, "https://github.com/you"),
  linkedinUrl: profileLink(/^([a-z]{2,3}\.)?linkedin\.com$/, "https://www.linkedin.com/in/you"),
  email: z.string().trim().pipe(z.email("An address like you@example.com")),
  resumeUrl: z.url({ protocol: /^https$/, error: "Upload a CV" }),
  photoCredit: z.string().trim().min(1, "Required"),
});

export const checkProfile = (profile: Profile): ProfileErrors => {
  const result = profileInput.safeParse(profile);
  return result.success ? {} : Object.fromEntries(result.error.issues.map((issue) => [issue.path[0], issue.message]));
};
