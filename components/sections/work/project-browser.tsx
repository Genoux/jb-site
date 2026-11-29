"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
import { ArrowIcon, ScrollReveal } from "@/components/ui";
import { countByCategory, type Project } from "@/lib/projects";
import { SOCIAL_LINKS } from "@/lib/site";
import { displayUrl } from "@/lib/utils";
import { CategoryTabs, type CategoryFilter } from "./category-tabs";
import { ProjectDialog } from "./project-dialog";
import { ProjectPreview } from "./project-preview";
import { ProjectRow } from "./project-row";

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const t = useTranslations("work");
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [previewedId, setPreviewedId] = useState<string | null>(null);
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

  const counts = { all: projects.length, ...countByCategory(projects) };
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);
  const previewedProject = visibleProjects.find((project) => project.id === previewedId) ?? visibleProjects[0];
  const openProject = projects.find((project) => project.id === openProjectId) ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <CategoryTabs active={filter} counts={counts} onSelect={setFilter} />

      <GridRow>
        <Cell className="flex flex-col lg:col-span-7">
          <ol>
            <AnimatePresence initial={false} mode="popLayout">
              {visibleProjects.map((project) => (
                <ProjectRow
                  key={project.id}
                  project={project}
                  isPreviewed={project.id === previewedProject.id}
                  onPreview={() => setPreviewedId(project.id)}
                  onOpen={() => setOpenProjectId(project.id)}
                />
              ))}
            </AnimatePresence>
          </ol>
          <a
            href={SOCIAL_LINKS.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-24 flex-1 items-center justify-between gap-6 px-5 py-6 transition-colors duration-200 ease-out-soft hover:bg-cell-raised md:px-8"
          >
            <ScrollReveal className="flex flex-col gap-1">
              <span className="font-pixel text-2xl group-hover:[--pixel-shape:20] md:text-[1.75rem]">{t("more_title")}</span>
              <span className="text-sm text-body">{displayUrl(SOCIAL_LINKS.github.href)}</span>
            </ScrollReveal>
            <span className="flex size-12 shrink-0 items-center justify-center border border-line-strong transition-colors duration-200 ease-out-soft group-hover:border-fg">
              <ArrowIcon className="transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </Cell>

        <Cell className="hidden lg:col-span-5 lg:flex">
          <ProjectPreview project={previewedProject} />
        </Cell>
      </GridRow>

      <ProjectDialog project={openProject} onClose={() => setOpenProjectId(null)} />
    </MotionConfig>
  );
}
