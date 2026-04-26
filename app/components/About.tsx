"use client";

import { useTranslations } from "next-intl";
import { FadeUp, SectionLabel, Tag } from "@/components/ui";

const skills = [
  "next.js",
  "react",
  "typescript",
  "framer-motion",
  "figma",
  "tailwind",
  "node.js",
  "postgres",
  "three.js",
  "webgl",
  "motion design",
  "typography",
  "brand identity",
  "design systems",
];

export default function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="border-t border-border px-8 py-32 md:px-16">
      <FadeUp>
        <SectionLabel className="mb-16">{t("heading")}</SectionLabel>
      </FadeUp>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24">
        <div className="flex flex-col gap-6">
          <FadeUp delay={0.05}>
            <p className="font-mono text-sm leading-[1.9] text-fg">{t("bio1")}</p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="font-mono text-sm leading-[1.9] text-muted">
              {t("bio2")}
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <p className="font-mono text-sm leading-[1.9] text-muted">
              {t("bio3")}
            </p>
          </FadeUp>
        </div>

        <div>
          <FadeUp delay={0.1}>
            <p className="mb-6 font-mono text-xs uppercase tracking-widest text-muted">
              {t("skills_heading")}
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Tag key={skill} interactive>
                  {skill}
                </Tag>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="mt-12 flex flex-col gap-3">
              <p className="font-mono text-sm text-fg">
                <span className="text-accent">→</span> {t("available")}
              </p>
              <p className="font-mono text-sm text-muted">{t("location")}</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
