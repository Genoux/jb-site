import { useTranslations } from "next-intl";
import { ScrambleText } from "@/components/ui";
import { RESUME_PATH, SECTION_IDS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LocaleSwitch } from "./locale-switch";
import { StickyHeader } from "./sticky-header";

// Dividers are borders, not the frame's gap trick, so the translucent header blurs the page and not the line colour.
const navItemClassName = "flex h-16 items-center whitespace-nowrap border-l border-line px-4 text-sm md:px-6";
const navLinkClassName = cn(
  navItemClassName,
  "text-body transition-colors duration-200 ease-out-soft hover:bg-fg/5 hover:text-fg focus-visible:bg-fg/5",
);

export function SiteNav() {
  const t = useTranslations("nav");

  return (
    <StickyHeader>
      <nav className="grid grid-cols-12">
        <a
          href="#top"
          aria-label={t("home")}
          className={cn(navLinkClassName, "col-span-6 border-l-0 font-pixel text-xl text-fg hover:[--pixel-shape:20] md:col-span-3 lg:col-span-2")}
        >
          John Barry
        </a>

        {SECTION_IDS.map((sectionId) => (
          <a
            key={sectionId}
            href={`#${sectionId}`}
            className={cn(navLinkClassName, "hidden justify-center md:col-span-1 md:flex")}
          >
            <ScrambleText text={t(sectionId)} />
          </a>
        ))}

        <div className={cn(navItemClassName, "hidden text-muted md:col-span-2 md:flex lg:col-span-3")}>
          <span className="truncate">{t("location")}</span>
        </div>

        <LocaleSwitch label={t("language")} linkClassName={navLinkClassName} />

        <a
          href={RESUME_PATH}
          download
          className={cn(
            navItemClassName,
            "col-span-2 justify-center bg-fg font-medium text-bg transition-colors duration-200 ease-out-soft hover:bg-body md:col-span-2",
          )}
        >
          <ScrambleText text={t("resume")} />
        </a>
      </nav>
    </StickyHeader>
  );
}
