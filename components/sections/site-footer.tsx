import { useTranslations } from "next-intl";
import { Cell, cellVariants, GridRow } from "@/components/grid";
import { StatusDot } from "@/components/ui";
import { HERO_PHOTO_CREDIT } from "@/lib/site";
import { cn } from "@/lib/utils";

const footerCellClassName = "flex h-13 items-center px-5 text-[11px] uppercase tracking-[0.08em] text-muted";

export function SiteFooter() {
  const t = useTranslations("footer");

  return (
    <footer>
      <GridRow>
        <Cell span="third" className={cn(footerCellClassName, "gap-3")}>
          <StatusDot />
          {t("copyright", { year: new Date().getFullYear() })}
        </Cell>
        <Cell span="third" className={cn(footerCellClassName, "md:justify-center")}>
          {t("photo", { credit: HERO_PHOTO_CREDIT })}
        </Cell>
        <a
          href="#top"
          className={cn(
            cellVariants({ span: "third", hover: "fill" }),
            footerCellClassName,
            "md:col-span-12 lg:col-span-4 lg:justify-end",
          )}
        >
          {t("top")} ↑
        </a>
      </GridRow>
    </footer>
  );
}
