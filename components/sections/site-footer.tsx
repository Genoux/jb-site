import { useTranslations } from "next-intl";
import { Cell, cellVariants, GridRow } from "@/components/grid";
import { HERO_PHOTO_CREDIT } from "@/lib/site";
import { cn } from "@/lib/utils";

const footerCellClassName = "flex h-16 items-center px-5 text-sm text-muted md:px-6";

export function SiteFooter() {
  const t = useTranslations("footer");

  return (
    <footer>
      <GridRow>
        <Cell span="third" className={footerCellClassName}>
          {t("copyright", { year: new Date().getFullYear() })}
        </Cell>
        <Cell span="third" className={cn(footerCellClassName, "md:justify-center")}>
          {t("photo", { credit: HERO_PHOTO_CREDIT })}
        </Cell>
        <a
          href="#top"
          className={cn(
            cellVariants({ span: "third", hover: "raise" }),
            footerCellClassName,
            "group justify-between text-body hover:text-fg md:col-span-12 lg:col-span-4",
          )}
        >
          {t("top")}
          <span aria-hidden="true" className="transition-transform duration-200 ease-out-soft group-hover:-translate-y-0.5">
            ↑
          </span>
        </a>
      </GridRow>
    </footer>
  );
}
