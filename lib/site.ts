export const SECTION_IDS = ["work", "about", "contact"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

// Mirror Tailwind's md and lg breakpoints for code that has to branch on them in JS.
export const MD_MEDIA_QUERY = "(width >= 48rem)";
export const LG_MEDIA_QUERY = "(width >= 64rem)";

export const RESUME_PATH = "/cv";
export const ADMIN_PATH = "/admin";
export const ADMIN_ROUTES = {
  projects: ADMIN_PATH,
  projectsPrefix: `${ADMIN_PATH}/projects`,
  newProject: `${ADMIN_PATH}/projects/new`,
  project: (id: string) => `${ADMIN_PATH}/projects/${id}`,
  content: `${ADMIN_PATH}/content`,
  section: (section: string) => `${ADMIN_PATH}/content/${section}`,
  profile: `${ADMIN_PATH}/profile`,
  settings: `${ADMIN_PATH}/settings`,
  preview: `${ADMIN_PATH}/preview`,
  signIn: `${ADMIN_PATH}/sign-in`,
};

export const MAINTENANCE_PATH = "/maintenance";
export const EXIT_PREVIEW_PATH = "/api/preview/exit";

export const EXTERNAL_LINK_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;

// Neon Object Storage bucket (public read) that admin uploads go to.
const MEDIA_BUCKET = "media";
export const mediaBucketUrl = (storageEndpoint: string) => `${storageEndpoint}/${MEDIA_BUCKET}`;
