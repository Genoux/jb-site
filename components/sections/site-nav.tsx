import { useTranslations } from "next-intl";
import { Cell, cellVariants, GridRow } from "@/components/grid";
import { StatusDot } from "@/components/ui";
import { RESUME_PATH, SECTION_IDS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LocaleSwitch } from "./locale-switch";

const navCellClassName = "flex h-13 items-center whitespace-nowrap px-3 text-xs uppercase tracking-[0.08em] md:px-5";

export function SiteNav() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-30">
      <nav>
        <GridRow>
          <a
            href="#top"
            aria-label={t("home")}
            className={cn(cellVariants({ span: null, hover: "fill" }), navCellClassName, "col-span-6 gap-3 md:col-span-2")}
          >
            <StatusDot />
            John Barry
          </a>

          {SECTION_IDS.map((sectionId) => (
            <a
              key={sectionId}
              href={`#${sectionId}`}
              className={cn(
                cellVariants({ span: null, hover: "fill" }),
                navCellClassName,
                "hidden justify-center md:col-span-1 md:flex",
              )}
            >
              {t(sectionId)}
            </a>
          ))}

          <Cell span={null} className={cn(navCellClassName, "hidden truncate text-muted md:col-span-4 md:flex")}>
            <span className="truncate">{t("status")}</span>
          </Cell>

          <LocaleSwitch label={t("language")} cellClassName={navCellClassName} />

          <a
            href={RESUME_PATH}
            download
            className={cn(
              cellVariants({ span: null, hover: "fill" }),
              navCellClassName,
              "col-span-2 justify-center md:col-span-1",
            )}
          >
            {t("resume")} ↓
          </a>
        </GridRow>
      </nav>
    </header>
  );
}
