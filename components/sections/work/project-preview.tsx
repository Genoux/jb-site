import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { MetaLabel } from "@/components/ui";
import type { Project } from "@/lib/projects";

const WIPE_HIDDEN = "inset(0 0 100% 0)";
const WIPE_SHOWN = "inset(0 0 0% 0)";

export function ProjectPreview({ project }: { project: Project }) {
  const t = useTranslations("work");
  const prefersReducedMotion = useReducedMotion();

  return (
    <figure className="sticky top-16 -mt-px flex w-full flex-col self-start border-y border-line">
      <div className="relative aspect-16/11 overflow-hidden border-b border-line bg-bg">
        <AnimatePresence initial={false}>
          <motion.div
            key={project.id}
            className="absolute inset-0"
            initial={prefersReducedMotion ? { opacity: 0 } : { clipPath: WIPE_HIDDEN, zIndex: 1 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { clipPath: WIPE_SHOWN, zIndex: 1 }}
            exit={{ opacity: 0, zIndex: 0, transition: { delay: 0.35, duration: 0 } }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Image src={project.images[0]} alt="" fill sizes="(min-width: 1024px) 40vw, 0px" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>
      <figcaption className="flex flex-col gap-5 px-6 py-6">
        <p className="line-clamp-4 text-[15px] leading-[1.7] text-body">{project.paragraphs[0]}</p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <MetaLabel>{t(`categories.${project.category}`)}</MetaLabel>
          <span className="text-sm text-muted">{project.stack.join(", ")}</span>
        </div>
      </figcaption>
    </figure>
  );
}
