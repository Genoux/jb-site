import { motion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/ui";
import type { Project } from "@/lib/projects";

type ProjectRowProps = {
  project: Project;
  isPreviewed: boolean;
  onPreview: () => void;
  onOpen: () => void;
};

export function ProjectRow({ project, isPreviewed, onPreview, onOpen }: ProjectRowProps) {
  const t = useTranslations("work");

  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="border-b border-line"
    >
      <ScrollReveal distance={32}>
        <button
          type="button"
          onClick={onOpen}
          onPointerEnter={onPreview}
          onFocus={onPreview}
          data-previewed={isPreviewed || undefined}
          className="group grid w-full cursor-pointer grid-cols-[4.5rem_1fr] items-center gap-x-4 px-5 py-5 text-left transition-colors duration-200 ease-out-soft hover:bg-cell-raised focus-visible:bg-cell-raised md:px-8 lg:data-previewed:bg-cell-raised lg:grid-cols-[1fr_auto] lg:gap-x-8"
        >
          <span className="relative aspect-4/3 overflow-hidden bg-bg lg:hidden">
            <Image src={project.images[0]} alt="" fill sizes="72px" className="object-cover" />
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="font-pixel text-2xl group-hover:[--pixel-shape:20] group-focus-visible:[--pixel-shape:20] md:text-[1.75rem]">
              {project.title}
            </span>
            <span className="truncate text-sm text-body">{project.description}</span>
          </span>
          <span className="hidden items-center gap-6 text-sm text-muted lg:flex">
            <span className="-translate-x-2 text-fg opacity-0 transition duration-200 ease-out-soft group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
              {t("open")}
            </span>
            <span className="tabular-nums">{project.year}</span>
          </span>
        </button>
      </ScrollReveal>
    </motion.li>
  );
}
