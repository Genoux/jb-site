"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { cellVariants, GridRow, Cell } from "@/components/grid";
import { ArrowIcon, ScrambleText } from "@/components/ui";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { ProjectGallery } from "./project-gallery";

type ProjectDialogProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isGalleryExpanded, setIsGalleryExpanded] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && dialog && !dialog.open) dialog.showModal();
  }, [project]);

  const handleClose = () => {
    setIsGalleryExpanded(false);
    onClose();
  };

  // Escape leaves the expanded gallery first; a second press closes the dialog.
  const handleCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    if (!isGalleryExpanded) return;
    event.preventDefault();
    setIsGalleryExpanded(false);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onCancel={handleCancel}
      onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      aria-labelledby="project-dialog-title"
      className="project-dialog fixed inset-0 m-auto h-[calc(100svh-1rem)] max-h-none w-[calc(100vw-1rem)] max-w-none overflow-hidden border border-line bg-line p-0 text-fg backdrop:bg-bg/60 backdrop:backdrop-blur-[3px] sm:h-[calc(100svh-2rem)] sm:w-[calc(100vw-2rem)] md:h-[min(920px,calc(100svh-4rem))] md:w-[min(1440px,calc(100vw-4rem))]"
    >
      {project && (
        <ProjectDetail
          key={project.id}
          project={project}
          isGalleryExpanded={isGalleryExpanded}
          onToggleGallery={() => setIsGalleryExpanded((isExpanded) => !isExpanded)}
          onClose={() => dialogRef.current?.close()}
        />
      )}
    </dialog>
  );
}

type ProjectDetailProps = {
  project: Project;
  isGalleryExpanded: boolean;
  onToggleGallery: () => void;
  onClose: () => void;
};

function ProjectDetail({ project, isGalleryExpanded, onToggleGallery, onClose }: ProjectDetailProps) {
  const t = useTranslations("project");
  const tWork = useTranslations("work");

  const facts = [
    { label: t("year"), value: String(project.year) },
    { label: t("category"), value: tWork(`categories.${project.category}`) },
    { label: t("stack"), value: project.stack.join(", ") },
  ];

  const actions = [
    project.url && { label: t("visit"), href: project.url },
    project.github && { label: t("source"), href: project.github },
  ].filter((action) => !!action);

  return (
    <div className="flex h-full flex-col gap-px">
      <GridRow className="shrink-0 grid-cols-[1fr_auto]">
        <Cell span={null} className="flex h-16 items-center px-5 md:px-6">
          <h2 id="project-dialog-title" className="font-pixel text-3xl">
            {project.title}
          </h2>
        </Cell>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className={cn(
            cellVariants({ span: null, hover: "raise" }),
            "flex size-16 cursor-pointer items-center justify-center text-body hover:text-fg",
          )}
          aria-label={t("close")}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
            <path d="M3 3l10 10M13 3 3 13" />
          </svg>
        </button>
      </GridRow>

      {/*
        Below lg the whole body scrolls as one column: a side column any narrower leaves wide screenshots
        floating in empty space. From lg the panel keeps its own scroll beside the gallery, and expanding
        animates its track to zero so the gallery takes the full width.
      */}
      <div
        style={isGalleryExpanded ? { "--panel-track": "0px" } as React.CSSProperties : undefined}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-cell [--panel-width:380px] lg:grid lg:grid-cols-[minmax(0,1fr)_var(--panel-track,var(--panel-width))] lg:overflow-hidden lg:transition-[grid-template-columns] lg:duration-500 lg:ease-out-soft xl:[--panel-width:440px]"
      >
        <ProjectGallery
          title={project.title}
          images={project.images}
          isExpanded={isGalleryExpanded}
          onToggleExpanded={onToggleGallery}
          className="aspect-16/10 shrink-0 lg:aspect-auto lg:min-h-0"
        />

        <aside inert={isGalleryExpanded} className="flex min-w-0 flex-1 flex-col lg:overflow-hidden">
          <div className="flex flex-1 flex-col border-t border-line lg:h-full lg:w-(--panel-width) lg:border-t-0 lg:border-l">
            <div className="flex flex-1 flex-col gap-8 px-5 py-6 md:px-6 lg:scroll-fade lg:overflow-y-auto lg:pb-12">
              <p className="text-xl leading-[1.45] tracking-[-0.02em]">{project.description}</p>
              <div className="flex flex-col gap-4 text-[15px] leading-[1.75] text-body">
                {project.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {project.builtWithAgents && (
                <p className="text-sm leading-[1.7] text-muted">
                  <span aria-hidden="true">{"// "}</span>
                  {t("built_with_agents")}
                </p>
              )}
            </div>

            <dl className="border-t border-line text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-6 border-b border-line px-5 py-3 md:px-6">
                  <dt className="text-muted">{fact.label}</dt>
                  <dd className="text-right">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {actions.length > 0 && (
              <div className="flex flex-col gap-px bg-line">
                {actions.map((action) => (
                  <a
                    key={action.href}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      cellVariants({ span: null, hover: "raise" }),
                      "group flex h-14 items-center justify-between gap-4 px-5 text-base md:px-6",
                    )}
                  >
                    <ScrambleText text={action.label} />
                    <ArrowIcon />
                  </a>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
