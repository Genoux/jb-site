"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui";
import { cn } from "@/lib/utils";
import GradientVeil from "./GradientVeil";

export default function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 120], [0, 1]);

  const links = [
    { href: "#work", label: t("work") },
    { href: "#about", label: t("about") },
    { href: "#contact", label: t("contact") },
  ];

  const switchLocale = () => {
    const next = locale === "fr" ? "en" : "fr";
    const newPath = pathname.replace(`/${locale}`, `/${next}`);
    router.push(newPath, { scroll: false });
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between px-8 md:px-16">
      <GradientVeil
        color="#080808"
        height="5rem"
        className="-z-10"
        motionStyle={{ opacity }}
      />

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      >
        <a
          href="#hero"
          className="font-mono text-sm tracking-tight text-fg transition-colors duration-200 hover:text-accent"
        >
          jb
        </a>
      </motion.div>

      <motion.ul
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
        className="flex items-center gap-8"
      >
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className={buttonVariants({ variant: "ghost" })}>
              {label}
            </a>
          </li>
        ))}

        <li>
          <button
            type="button"
            onClick={switchLocale}
            className={cn(buttonVariants({ variant: "navAccent" }), "cursor-pointer")}
          >
            {locale === "fr" ? "EN" : "FR"}
          </button>
        </li>
      </motion.ul>
    </nav>
  );
}
