import { useTranslations } from "next-intl";
import { Cell, cellVariants, GridFrame, GridRow } from "@/components/grid";
import { ArrowIcon, AsciiLogo, MetaLabel, ScrambleText } from "@/components/ui";
import { HERO_PHOTO_CREDIT, RESUME_PATH, SOCIAL_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EmailButton } from "./email-button";
import { FooterReveal } from "./footer-reveal";

const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;
const linkCellClassName = cn(
  cellVariants({ span: null, hover: "raise" }),
  "group relative col-span-12 flex min-h-32 md:col-span-4 flex-col md:min-h-44 justify-between gap-6 overflow-hidden px-5 py-5 md:px-6",
);
const creditCellClassName = "flex h-14 items-center px-5 text-sm text-muted md:px-6";

/**
 * On roomy viewports it sits behind the page (z-0, sticky to the viewport bottom) so the content layer
 * scrolls up off it like a lid. Smaller screens stack it taller than the viewport, where a sticky footer
 * would never reveal its top, so there it simply follows the page.
 */
export function SiteFooter() {
  const t = useTranslations("contact");
  const tFooter = useTranslations("footer");

  const links = [
    { label: t("github"), value: SOCIAL_LINKS.github.handle, logo: "github", direction: "up-right", props: { href: SOCIAL_LINKS.github.href, ...externalLinkProps } },
    { label: t("linkedin"), value: SOCIAL_LINKS.linkedin.handle, logo: "linkedin", direction: "up-right", props: { href: SOCIAL_LINKS.linkedin.href, ...externalLinkProps } },
    { label: t("resume"), value: t("resume_action"), logo: null, direction: "down", props: { href: RESUME_PATH, download: true } },
  ] as const;

  return (
    <footer aria-labelledby="contact-title" className="relative z-0 px-2 pt-6 pb-24 roomy:sticky roomy:bottom-0 sm:px-4 lg:px-6">
      <FooterReveal>
        <GridFrame>
          <GridRow>
            <Cell className="flex flex-col justify-end px-5 py-8 md:col-span-8 md:px-8">
              <h2 id="contact-title" className="font-pixel text-5xl md:text-7xl">
                {t("title")}
              </h2>
            </Cell>
            <EmailButton className="group relative col-span-12 flex min-h-40 cursor-pointer flex-col justify-between gap-8 overflow-hidden bg-fg px-5 py-8 text-left text-bg transition-colors duration-200 ease-out-soft hover:bg-body focus-visible:outline-bg md:col-span-4 md:px-6">
              <AsciiLogo name="email" className="text-[15px] text-bg/15 group-hover:text-bg/30" />
              <MetaLabel className="relative text-bg/60">{t("email")}</MetaLabel>
              <span className="relative flex items-center justify-between gap-4">
                <span className="font-pixel text-3xl group-hover:[--pixel-shape:20]">{t("email_action")}</span>
                <ArrowIcon className="size-5 transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </EmailButton>
          </GridRow>

          <GridRow>
            {links.map((link) => (
              <a key={link.label} {...link.props} className={linkCellClassName}>
                {link.logo && <AsciiLogo name={link.logo} className="text-[11px] lg:text-[15px]" />}
                <MetaLabel className="relative">{link.label}</MetaLabel>
                <span className="relative flex items-center gap-2 text-lg">
                  <ScrambleText text={link.value} />
                  <ArrowIcon
                    direction={link.direction}
                    className="text-muted transition duration-200 ease-out-soft group-hover:text-fg"
                  />
                </span>
              </a>
            ))}
          </GridRow>

          <GridRow>
            <Cell span="third" className={creditCellClassName}>
              {tFooter("copyright", { year: new Date().getFullYear() })}
            </Cell>
            <Cell span="third" className={cn(creditCellClassName, "md:justify-center")}>
              {tFooter("photo", { credit: HERO_PHOTO_CREDIT })}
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
              <ArrowIcon direction="up" className="size-3.5 transition-transform duration-200 ease-out-soft group-hover:-translate-y-0.5" />
            </a>
          </GridRow>
        </GridFrame>
      </FooterReveal>
    </footer>
  );
}
