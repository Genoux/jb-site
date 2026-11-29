"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Cell, cellVariants, GridRow } from "@/components/grid";
import { ButtonLink, MetaLabel } from "@/components/ui";
import type { Project } from "@/lib/projects";
import { cn, formatIndex } from "@/lib/utils";

type ProjectDialogProps = {
  project: Project | null;
  position: number;
  onClose: () => void;
};

export function ProjectDialog({ project, position, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && dialog && !dialog.open) dialog.showModal();
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[calc(100svh-2rem)] w-[min(1200px,calc(100vw-1rem))] overflow-y-auto border border-line bg-line p-0 text-fg backdrop:bg-bg/80 backdrop:backdrop-blur-sm"
    >
      {project && (
        <ProjectDetail project={project} position={position} onClose={() => dialogRef.current?.close()} />
      )}
    </dialog>
  );
}

function ProjectDetail({ project, position, onClose }: { project: Project; position: number; onClose: () => void }) {
  const t = useTranslations("project");
  const tWork = useTranslations("work");

  const facts = [
    { label: t("year"), value: String(project.year) },
    { label: t("category"), value: tWork(`categories.${project.category}`) },
    { label: t("stack"), value: project.stack.join(" · ") },
  ];

  return (
    <div className="flex flex-col gap-px">
      <GridRow className="sticky top-0 z-10 grid-cols-[3.25rem_1fr_auto]">
        <Cell span={null} className="flex h-13 items-center px-4">
          <MetaLabel>{formatIndex(position)}</MetaLabel>
        </Cell>
        <Cell span={null} className="flex h-13 items-center px-4">
          <h2 id="project-dialog-title" className="text-base font-medium tracking-[-0.01em]">
            {project.title}
          </h2>
        </Cell>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className={cn(
            cellVariants({ span: null, hover: "fill" }),
            "h-13 cursor-pointer px-5 text-xs uppercase tracking-[0.08em]",
          )}
        >
          {t("close")} ✕
        </button>
      </GridRow>

      <GridRow>
        <Cell span="half" className="flex flex-col lg:col-span-7">
          {project.images.map((src, index) => (
            <div key={src} className="relative aspect-16/10 border-b border-line bg-bg">
              <Image
                src={src}
                alt={t("image_alt", { title: project.title, index: index + 1 })}
                fill
                sizes="(min-width: 1024px) 700px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </Cell>

        <Cell span="half" className="flex flex-col gap-8 px-5 py-6 lg:col-span-5">
          <p className="text-lg leading-[1.5] tracking-[-0.02em]">{project.description}</p>
          <div className="flex flex-col gap-4 text-[13px] leading-[1.8] text-body">
            {project.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {project.builtWithAgents && (
            <p className="text-[13px] leading-[1.7] text-muted">
              <span aria-hidden="true">{"// "}</span>
              {t("built_with_agents")}
            </p>
          )}

          <dl className="border-t border-line text-[13px]">
            {facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-6 border-b border-line py-3">
                <dt className="text-muted">{fact.label}</dt>
                <dd className="text-right">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap">
            {project.url && (
              <ButtonLink href={project.url} target="_blank" rel="noopener noreferrer">
                {t("visit")} ↗
              </ButtonLink>
            )}
            {project.github && (
              <ButtonLink
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(project.url && "border-l-0")}
              >
                {t("source")} ↗
              </ButtonLink>
            )}
          </div>
        </Cell>
      </GridRow>
    </div>
  );
}
