import { useTranslations } from "next-intl";
import { GridRow, GridSection, SectionHeader } from "@/components/grid";
import { RESUME_PATH, SOCIAL_LINKS } from "@/lib/site";
import { ContactCell } from "./contact-cell";
import { EmailCell } from "./email-cell";

const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Contact() {
  const t = useTranslations("contact");

  return (
    <GridSection id="contact" aria-labelledby="contact-title">
      <SectionHeader headingId="contact-title" title={t("title")} meta={t("meta")} />

      <GridRow>
        <EmailCell label={t("email")} placeholder={t("email_reveal")} />
        <ContactCell
          label={t("github")}
          value={SOCIAL_LINKS.github.handle}
          glyph="↗"
          href={SOCIAL_LINKS.github.href}
          {...externalLinkProps}
        />
        <ContactCell
          label={t("linkedin")}
          value={SOCIAL_LINKS.linkedin.handle}
          glyph="↗"
          href={SOCIAL_LINKS.linkedin.href}
          {...externalLinkProps}
        />
        <ContactCell label={t("resume")} value={t("resume_action")} glyph="↓" href={RESUME_PATH} download />
      </GridRow>
    </GridSection>
  );
}
