"use client";

import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ChevronLeft, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  IconButton,
  Tag,
  buttonVariants,
  lucideMonoIconProps,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";
import GradientVeil from "./GradientVeil";

interface Props {
  project: Project | null;
  onClose: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** Above nav (z-40) and all page content — no portal needed */
const Z_BACKDROP = 5000;
const Z_PANEL = 5010;

function ProjectImageStack({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-1">
      {project.images.map((src, i) => (
        <div key={i} className="relative w-full">
          <Image
            src={src}
            alt={`${project.title} — image ${i + 1}`}
            width={1200}
            height={900}
            className="block h-auto w-full"
            priority={i === 0}
          />
        </div>
      ))}
    </div>
  );
}

function ProjectDetailContent({ project }: { project: Project }) {
  const t = useTranslations("modal");

  return (
    <div className="flex max-md:pb-24 flex-col gap-6 p-6 sm:p-8 md:gap-8 md:p-10 xl:p-16">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted">
          {project.images.length} image{project.images.length !== 1 ? "s" : ""}
        </span>
        <span className="font-mono text-xs text-muted">{project.year}</span>
      </div>

      <h2 className="font-mono text-2xl leading-tight tracking-tight text-fg sm:text-3xl xl:text-4xl">
        {project.title}
      </h2>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <p className="font-mono text-sm leading-relaxed text-accent">
        {project.description}
      </p>

      <div className="border-t border-border pt-6">
        <p className="whitespace-pre-line font-mono text-sm leading-[1.9] text-muted">
          {project.detail}
        </p>
      </div>

      {(project.url || project.github) && (
        <div className="flex flex-col gap-3 pt-2">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: "modalPrimary",
                size: "full",
              })}
            >
              <span>{t("visit")}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: "modalSecondary",
                size: "full",
              })}
            >
              <span>{t("source")}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProjectModal({ project, onClose }: Props) {
  const t = useTranslations("modal");
  const [imagesOpen, setImagesOpen] = useState(false);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (imagesOpen) {
        setImagesOpen(false);
        return;
      }
      onClose();
    },
    [onClose, imagesOpen]
  );

  useEffect(() => {
    if (!project) return;
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, handleKey]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ zIndex: Z_BACKDROP }}
            className="fixed inset-0 bg-[#080808]/90"
            onClick={() => (imagesOpen ? setImagesOpen(false) : onClose())}
          />

          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: EASE }}
            style={{ zIndex: Z_PANEL }}
            className="fixed inset-4 flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden border border-border bg-[#0d0d0d] md:inset-8 md:max-h-none"
          >
            <IconButton
              onClick={onClose}
              aria-label={t("close")}
              className={cn(
                "absolute top-4 right-4 z-50 md:top-5 md:right-5",
                imagesOpen ? "hidden md:flex" : "flex"
              )}
            >
              <X {...lucideMonoIconProps} />
            </IconButton>

            <div className="hidden min-h-0 flex-1 pt-12 md:flex md:flex-row md:pt-0">
              <div className="relative h-full w-[60%] shrink-0 overflow-y-auto">
                <GradientVeil color="#0d0d0d" height="5rem" className="z-10" />
                <div className="min-h-0">
                  <ProjectImageStack project={project} />
                </div>
              </div>

              <div className="relative flex h-full min-h-0 w-[40%] flex-col border-l border-border">
                <GradientVeil color="#0d0d0d" height="5rem" className="z-10" />
                <div className="min-h-0 flex-1 overflow-y-auto">
                  <ProjectDetailContent project={project} />
                </div>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 flex-col pt-12 md:hidden">
              <GradientVeil color="#0d0d0d" height="5rem" className="z-10" />
              <div className="min-h-0 flex-1 overflow-y-auto">
                <ProjectDetailContent project={project} />
              </div>

              <IconButton
                tone="accent"
                onClick={() => setImagesOpen(true)}
                aria-expanded={imagesOpen}
                aria-label={t("open_photos")}
                className="absolute bottom-5 right-5 z-20"
              >
                <Camera {...lucideMonoIconProps} />
              </IconButton>
            </div>

            <AnimatePresence>
              {imagesOpen && (
                <motion.div
                  key="gallery-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="absolute inset-0 z-40 flex flex-col bg-[#0d0d0d] md:hidden"
                >
                  <div className="flex shrink-0 items-center border-b border-border px-3 py-2.5">
                    <IconButton
                      onClick={() => setImagesOpen(false)}
                      aria-label={t("back_to_details")}
                    >
                      <ChevronLeft {...lucideMonoIconProps} />
                    </IconButton>
                  </div>
                  <div className="relative min-h-0 flex-1 overflow-y-auto">
                    <GradientVeil color="#0d0d0d" height="4rem" className="z-10" />
                    <div className="pb-8">
                      <ProjectImageStack project={project} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
