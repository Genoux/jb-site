import { useTranslations } from "next-intl";
import { Cell, GridFrame, GridRow } from "@/components/grid";
import { buttonClassName, MetaLabel } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export default function NotFound() {
  const t = useTranslations("not_found");

  return (
    <GridFrame className="m-2 min-h-[calc(100svh-3rem)] sm:m-4 lg:m-6">
      <GridRow className="flex-1">
        <Cell texture="lattice" className="flex min-h-[70svh] flex-col justify-between gap-12 px-5 py-6 md:px-8">
          <MetaLabel>{t("label")}</MetaLabel>
          <div className="flex flex-col gap-6">
            <h1 className="text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.045em]">
              {t("title")}
            </h1>
            <p className="text-[13px] text-muted">
              ~ % {t("command")}
            </p>
            <Link href="/" className={cn(buttonClassName, "self-start")}>
              {t("back")}
            </Link>
          </div>
        </Cell>
      </GridRow>
    </GridFrame>
  );
}
