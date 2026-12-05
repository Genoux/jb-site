import { useTranslations } from "next-intl";
import { Cell, cellVariants, GridFrame, GridRow, LinkCell } from "@/components/grid";
import { ArrowIcon, AsciiLogo, MetaLabel } from "@/components/ui";
import type { SiteProfile } from "@/lib/profile";
import { EXTERNAL_LINK_PROPS, RESUME_PATH } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EmailButton } from "./email-button";
import { FooterReveal } from "./footer-reveal";

const creditCellClassName = "flex h-14 items-center px-5 text-sm text-muted md:px-6";

/**
 * On roomy viewports it sits behind the page (z-0, sticky to the viewport bottom) so the content layer
 * scrolls up off it like a lid. Smaller screens stack it taller than the viewport, where a sticky footer
 * would never reveal its top, so there it simply follows the page.
 */
export function SiteFooter({ profile }: { profile: SiteProfile }) {
  const t = useTranslations("contact");
  const tFooter = useTranslations("footer");

  const links = [
    { label: t("github"), value: profile.github.handle, logo: "github", direction: "up-right", isPairedOnMobile: true, props: { href: profile.github.href, ...EXTERNAL_LINK_PROPS } },
    { label: t("linkedin"), value: profile.linkedin.handle, logo: "linkedin", direction: "up-right", isPairedOnMobile: true, props: { href: profile.linkedin.href, ...EXTERNAL_LINK_PROPS } },
    { label: t("resume"), value: t("resume_action"), logo: null, props: { href: RESUME_PATH, ...EXTERNAL_LINK_PROPS } },
  ] as const;

  return (
    <footer aria-labelledby="contact-title" className="relative z-0 px-2 pt-6 pb-2 roomy:sticky roomy:bottom-0 roomy:pb-24 sm:px-4 sm:pb-4 lg:px-6">
      <FooterReveal>
        <GridFrame>
          <GridRow>
            <Cell className="flex flex-col justify-end px-5 py-8 md:col-span-8 md:px-8">
              <h2 id="contact-title" className="font-pixel text-5xl md:text-7xl">
                {t("title")}
              </h2>
            </Cell>
            <EmailButton emailParts={profile.emailParts} className="reveal-cell reveal-wipe group relative col-span-12 flex min-h-40 cursor-pointer flex-col justify-between gap-8 overflow-hidden bg-fg px-5 py-8 text-left text-bg transition-colors duration-200 ease-out-soft hover:bg-body focus-visible:outline-bg md:col-span-4 md:px-6">
              <AsciiLogo name="email" className="text-[13.5px] text-bg/15 group-hover:text-bg/30" />
              <MetaLabel className="relative text-bg/60">{t("email")}</MetaLabel>
              <span className="relative flex items-center justify-between gap-4">
                <span className="font-pixel text-3xl group-hover:[--pixel-shape:20]">{t("email_action")}</span>
                <ArrowIcon />
              </span>
            </EmailButton>
          </GridRow>

          <GridRow>
            {links.map(({ props, ...link }) => (
              <LinkCell key={link.label} {...link} {...props} />
            ))}
          </GridRow>

          <GridRow>
            <Cell span="third" className={creditCellClassName}>
              {tFooter("copyright", { year: new Date().getFullYear() })}
            </Cell>
            <Cell span="third" className={cn(creditCellClassName, "md:justify-center")}>
              {tFooter("photo", { credit: profile.photoCredit })}
            </Cell>
            <a
              href="#top"
              className={cn(
                cellVariants({ span: "third", hover: "raise" }),
                creditCellClassName,
                "group justify-between text-body hover:text-fg md:col-span-12 lg:col-span-4",
              )}
            >
              {tFooter("top")}
              <ArrowIcon direction="up" className="size-3.5" />
            </a>
          </GridRow>
        </GridFrame>
      </FooterReveal>
    </footer>
  );
}
