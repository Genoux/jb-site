export const SECTION_IDS = ["work", "about", "contact"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export const SOCIAL_LINKS = {
  github: { handle: "@Genoux", href: "https://github.com/Genoux" },
  linkedin: { handle: "jhnbrry", href: "https://www.linkedin.com/in/jhnbrry/" },
} as const;

export const RESUME_PATH = "/johnbarry-cv.pdf";

export const HOME_TIME_ZONE = "America/Toronto";

export const HERO_PHOTO_CREDIT = "Seb Reivers / Unsplash";

// Split so the address never appears whole in the served HTML, which keeps it out of naive scrapers.
const EMAIL_PARTS = ["john.olivierb", "@", "gmail.com"] as const;

export const getEmailAddress = () => EMAIL_PARTS.join("");
