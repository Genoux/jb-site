export const SECTION_IDS = ["work", "about", "contact"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export const SOCIAL_LINKS = {
  github: { handle: "@Genoux", href: "https://github.com/Genoux" },
  linkedin: { handle: "jhnbrry", href: "https://www.linkedin.com/in/jhnbrry/" },
} as const;

// Mirror Tailwind's md and lg breakpoints for code that has to branch on them in JS.
export const MD_MEDIA_QUERY = "(width >= 48rem)";
export const LG_MEDIA_QUERY = "(width >= 64rem)";

export const RESUME_PATH = "/johnbarry-cv.pdf";
export const ADMIN_PATH = "/admin";
export const ADMIN_ROUTES = {
  projects: ADMIN_PATH,
  projectsPrefix: `${ADMIN_PATH}/projects`,
  newProject: `${ADMIN_PATH}/projects/new`,
  project: (id: string) => `${ADMIN_PATH}/projects/${id}`,
  content: `${ADMIN_PATH}/content`,
  section: (section: string) => `${ADMIN_PATH}/content/${section}`,
  signIn: `${ADMIN_PATH}/sign-in`,
};

export const EXTERNAL_LINK_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;

export const HERO_PHOTO_CREDIT = "Jonny Gios / Unsplash";

// Split so the address never appears whole in the served HTML, which keeps it out of naive scrapers.
const EMAIL_PARTS = ["john.olivierb", "@", "gmail.com"] as const;

export const getEmailAddress = () => EMAIL_PARTS.join("");

// Neon Object Storage bucket (public read) that admin uploads go to; the endpoint comes from the Neon integration.
const MEDIA_BUCKET = "media";
export const mediaBucketUrl = (storageEndpoint: string) => `${storageEndpoint}/${MEDIA_BUCKET}`;
