"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { buttonVariants, SectionLead, sectionLabelClassName } from "@/components/ui";
import { cn } from "@/lib/utils";

const EASE = [0.25, 1, 0.5, 1] as const;

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      className="flex h-[72svh] flex-col items-start justify-center px-8 sm:h-[82svh] md:h-screen md:px-16"
    >
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.p
          variants={item}
          className={cn(sectionLabelClassName, "mb-8")}
        >
          <SectionLead /> {t("role")}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-mono text-[clamp(2.8rem,8vw,7rem)] leading-[0.95] tracking-tight text-fg"
        >
          John
          <br />
          Barry
          <span className="cursor-blink text-accent">_</span>
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-10 flex max-w-sm flex-col gap-1"
        >
          <p className="font-mono text-sm leading-relaxed text-muted">
            {t("tagline")}
            <br />
            {t("location")}
          </p>
        </motion.div>

        <motion.div variants={item} className="mt-10 flex items-center gap-6">
          <a href="#work" className={buttonVariants({ variant: "outline" })}>
            {t("cta_work")}
          </a>
          <a href="#contact" className={buttonVariants({ variant: "ghost" })}>
            {t("cta_contact")}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
