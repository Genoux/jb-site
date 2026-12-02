"use client";

import { motion } from "motion/react";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type LocaleSwitchProps = {
  label: string;
  linkClassName: string;
  className?: string;
};

export function LocaleSwitch({ label, linkClassName, className }: LocaleSwitchProps) {
  const activeLocale = useLocale();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={label} className={cn("flex", className)}>
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          scroll={false}
          aria-current={locale === activeLocale ? "true" : undefined}
          className={cn(
            linkClassName,
            "flex-1 justify-center px-3 uppercase",
            locale === activeLocale && "text-fg underline decoration-1 underline-offset-[6px]",
          )}
        >
          {/* Counter-scaled while a layout animation resizes the nav, so the label never squashes. */}
          <motion.span layout="position">{locale}</motion.span>
        </Link>
      ))}
    </div>
  );
}
