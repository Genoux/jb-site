"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type LocaleSwitchProps = {
  label: string;
  linkClassName: string;
};

export function LocaleSwitch({ label, linkClassName }: LocaleSwitchProps) {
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
            linkClassName,
            "col-span-2 justify-center uppercase md:col-span-1",
            locale === activeLocale && "text-fg underline decoration-1 underline-offset-[6px]",
          )}
        >
          {locale}
        </Link>
      ))}
    </div>
  );
}
