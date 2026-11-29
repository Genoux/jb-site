"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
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
  const positionOf = (project: Project) => projects.indexOf(project) + 1;
  const previewedProject = visibleProjects.find((project) => project.id === previewedId) ?? visibleProjects[0];
  const openProject = projects.find((project) => project.id === openProjectId) ?? null;

  return (
    <>
      <CategoryTabs active={filter} counts={counts} onSelect={setFilter} />

      <GridRow>
        <Cell className="flex flex-col lg:col-span-7">
          <ol>
            {visibleProjects.map((project) => (
              <ProjectRow
                key={project.id}
                project={project}
                position={positionOf(project)}
                isPreviewed={project.id === previewedProject.id}
                onPreview={() => setPreviewedId(project.id)}
                onOpen={() => setOpenProjectId(project.id)}
              />
            ))}
          </ol>
          <a
            href={SOCIAL_LINKS.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-fill grid flex-1 grid-cols-[4rem_1fr] items-start"
          >
            <span className="self-stretch border-r border-line px-4 py-4 text-[11px] tracking-[0.1em] text-muted">↗</span>
            <span className="px-4 py-4">
              <span className="block text-base font-medium tracking-[-0.01em]">{t("more_title")}</span>
              <span className="block text-[13px] text-muted">{displayUrl(SOCIAL_LINKS.github.href)}</span>
            </span>
          </a>
        </Cell>

        <Cell className="hidden lg:col-span-5 lg:flex">
          <ProjectPreview project={previewedProject} />
        </Cell>
      </GridRow>

      <ProjectDialog
        project={openProject}
        position={openProject ? positionOf(openProject) : 0}
        onClose={() => setOpenProjectId(null)}
      />
    </>
  );
}
