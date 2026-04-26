"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { buttonVariants, SectionLabel } from "@/components/ui";
import { cn } from "@/lib/utils";

const EASE = [0.25, 1, 0.5, 1] as const;
const glitchFrames = ["404", "4Ø4", "４０４", "4_4", "404"];

export default function NotFound() {
  const locale = useLocale();
  const t = useTranslations("not_found");
  const [glitch, setGlitch] = useState("404");
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % glitchFrames.length;
      setGlitch(glitchFrames[i]);
    }, 120);
    const stop = setTimeout(() => {
      clearInterval(id);
      setGlitch("404");
    }, 1400);
    return () => {
      clearInterval(id);
      clearTimeout(stop);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => setCursor((v) => !v), 530);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="flex min-h-screen flex-col justify-end px-8 pb-20 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <SectionLabel className="mb-8">{t("label")}</SectionLabel>

        <h1 className="font-mono text-[clamp(5rem,20vw,18rem)] leading-none tracking-tight text-fg">
          {glitch}
        </h1>

        <div className="mt-10 flex max-w-sm flex-col gap-3">
          <p className="font-mono text-sm leading-relaxed text-fg">
            {t("headline_sub")}
            <br />
            {t("headline_sub2")}
          </p>
          <p className="font-mono text-sm leading-relaxed text-muted">
            {t("cmd1")}
            <br />
            {t("cmd2")}
            <br />
            {t("cmd3")}
            <br />
            &gt; <span className="text-accent">{t("cmd4").replace("> ", "")}</span>
            <br />
            &gt;{" "}
            <span className={cursor ? "opacity-100" : "opacity-0"}>█</span>
          </p>
        </div>

        <div className="mt-10">
          <Link
            href={`/${locale}`}
            className={cn(buttonVariants({ variant: "outline" }), "inline-block")}
          >
            {t("back")}
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
