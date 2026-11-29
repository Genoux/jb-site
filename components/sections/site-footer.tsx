import { useTranslations } from "next-intl";
import { Cell, cellVariants, GridFrame, GridRow } from "@/components/grid";
import { ArrowIcon, MetaLabel, ScrambleText } from "@/components/ui";
import { ASCII_LOGOS } from "@/lib/ascii-logos";
import { HERO_PHOTO_CREDIT, RESUME_PATH, SOCIAL_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EmailButton } from "./email-button";
import { FooterReveal } from "./footer-reveal";

const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;
const linkCellClassName = cn(
  cellVariants({ span: "third", hover: "raise" }),
  "group flex min-h-44 flex-col justify-between gap-6 px-5 py-5 md:px-6",
);
const creditCellClassName = "flex h-14 items-center px-5 text-sm text-muted md:px-6";

/**
 * Sits behind the page (z-0, sticky to the viewport bottom) so the content layer scrolls up off it
 * like a lid. It must stay shorter than the viewport, or its top would never be revealed.
 */
export function SiteFooter() {
  const t = useTranslations("contact");
  const tFooter = useTranslations("footer");

  const links = [
    { label: t("github"), value: SOCIAL_LINKS.github.handle, logo: ASCII_LOGOS.github, direction: "up-right", props: { href: SOCIAL_LINKS.github.href, ...externalLinkProps } },
    { label: t("linkedin"), value: SOCIAL_LINKS.linkedin.handle, logo: ASCII_LOGOS.linkedin, direction: "up-right", props: { href: SOCIAL_LINKS.linkedin.href, ...externalLinkProps } },
    { label: t("resume"), value: t("resume_action"), logo: null, direction: "down", props: { href: RESUME_PATH, download: true } },
  ] as const;

  return (
    <footer aria-labelledby="contact-title" className="sticky bottom-0 z-0 px-2 pt-6 pb-24 sm:px-4 lg:px-6">
      <FooterReveal>
        <GridFrame>
          <GridRow>
            <Cell className="flex flex-col justify-end px-5 py-8 md:col-span-8 md:px-8">
              <h2 id="contact-title" className="font-pixel text-5xl md:text-7xl">
                {t("title")}
              </h2>
            </Cell>
            <EmailButton
              className={cn(
                cellVariants({ span: null, hover: "raise" }),
                "group col-span-12 flex min-h-40 cursor-pointer flex-col justify-between gap-8 px-5 py-8 text-left md:col-span-4 md:px-6",
              )}
            >
              <MetaLabel>{t("email")}</MetaLabel>
              <span className="flex items-center justify-between gap-4">
                <span className="font-pixel text-3xl group-hover:[--pixel-shape:20]">{t("email_action")}</span>
                <ArrowIcon className="size-5 transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </EmailButton>
          </GridRow>

          <GridRow>
            {links.map((link) => (
              <a key={link.label} {...link.props} className={linkCellClassName}>
                <span className="flex items-start justify-between gap-4">
                  <MetaLabel>{link.label}</MetaLabel>
                  {link.logo && (
                    <pre
                      aria-hidden="true"
                      className="text-[7px] leading-none text-line-strong transition-colors duration-300 ease-out-soft group-hover:text-fg"
                    >
                      {link.logo}
                    </pre>
                  )}
                </span>
                <span className="flex items-center justify-between gap-4 text-lg">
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
