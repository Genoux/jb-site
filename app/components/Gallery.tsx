"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { SectionLead, sectionLabelClassName } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";
import ProjectModal from "./ProjectModal";

const EASE = [0.25, 1, 0.5, 1] as const;

interface Props {
  projects: Project[];
}

function GalleryItem({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.06, ease: EASE }}
      className="group relative mb-3 cursor-pointer break-inside-avoid overflow-hidden"
      onClick={onClick}
      whileHover="hovered"
    >
      <motion.div
        variants={{ hovered: { scale: 1.03 } }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative block overflow-hidden"
      >
        <Image
          src={project.images[0]}
          alt={project.title}
          width={800}
          height={600}
          className="block h-auto w-full"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
      </motion.div>

      <motion.div
        variants={{ hovered: { opacity: 1 } }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-[#080808]/80 p-5"
      >
        <p className="font-mono text-sm leading-tight text-fg">{project.title}</p>
        <p className="mt-1 font-mono text-xs text-muted">
          {project.year} &nbsp;/&nbsp; {project.tags.slice(0, 2).join(", ")}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery({ projects }: Props) {
  const t = useTranslations("gallery");
  const [active, setActive] = useState<Project | null>(null);
  const sectionRef = useRef(null);
  const headingInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <>
      <section
        id="work"
        ref={sectionRef}
        className="border-t border-border px-8 py-32 md:px-16"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className={cn(sectionLabelClassName, "mb-16")}
        >
          <SectionLead /> {t("heading")}
        </motion.p>

        <div className="columns-1 [column-gap:12px] md:columns-2 lg:columns-3">
          {projects.map((project, i) => (
            <GalleryItem
              key={project.id}
              project={project}
              index={i}
              onClick={() => setActive(project)}
            />
          ))}
        </div>
      </section>

      <ProjectModal
        key={active?.id ?? "closed"}
        project={active}
        onClose={() => setActive(null)}
      />
    </>
  );
}
