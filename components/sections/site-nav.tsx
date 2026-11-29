import { useTranslations } from "next-intl";
import { Cell, cellVariants, GridRow } from "@/components/grid";
import { StatusDot } from "@/components/ui";
import { RESUME_PATH, SECTION_IDS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LocaleSwitch } from "./locale-switch";

const navCellClassName = "flex h-16 items-center whitespace-nowrap px-4 text-sm md:px-6";
const navLinkClassName = cn(cellVariants({ span: null, hover: "raise" }), navCellClassName, "text-body hover:text-fg");

export function SiteNav() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-30">
      <nav>
        <GridRow>
          <a
            href="#top"
            aria-label={t("home")}
            className={cn(navLinkClassName, "col-span-6 text-base font-medium text-fg md:col-span-3 lg:col-span-2")}
          >
            John Barry
          </a>

          {SECTION_IDS.map((sectionId) => (
            <a
              key={sectionId}
              href={`#${sectionId}`}
              className={cn(navLinkClassName, "hidden justify-center md:col-span-1 md:flex")}
            >
              {t(sectionId)}
            </a>
          ))}

          <Cell span={null} className={cn(navCellClassName, "hidden gap-3 text-body md:col-span-3 md:flex lg:col-span-4")}>
            <StatusDot />
            <span className="truncate">{t("status")}</span>
          </Cell>

          <LocaleSwitch label={t("language")} linkClassName={navLinkClassName} />

          <a href={RESUME_PATH} download className={cn(navLinkClassName, "col-span-2 justify-center md:col-span-1")}>
            {t("resume")}
          </a>
        </GridRow>
      </nav>
    </header>
  );
}
