"use client";

import { useLocale } from "next-intl";
import { cellVariants } from "@/components/grid";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type LocaleSwitchProps = {
  label: string;
  cellClassName: string;
};

export function LocaleSwitch({ label, cellClassName }: LocaleSwitchProps) {
  const activeLocale = useLocale();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={label} className="contents">
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          scroll={false}
          aria-current={locale === activeLocale ? "true" : undefined}
          className={cn(
            cellVariants({ span: null, hover: "fill" }),
            cellClassName,
            "col-span-2 justify-center md:col-span-1",
            locale === activeLocale ? "text-fg" : "text-muted",
          )}
        >
          {locale}
        </Link>
      ))}
    </div>
  );
}
