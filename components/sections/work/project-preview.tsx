import Image from "next/image";
import { useTranslations } from "next-intl";
import { MetaLabel } from "@/components/ui";
import type { Project } from "@/lib/projects";

export function ProjectPreview({ project }: { project: Project }) {
  const t = useTranslations("work");

  return (
    <figure className="flex w-full flex-col">
      <div className="relative aspect-16/11 overflow-hidden border-b border-line bg-bg">
        <Image
          key={project.id}
          src={project.images[0]}
          alt=""
          fill
          sizes="(min-width: 1024px) 40vw, 0px"
          className="object-cover"
        />
      </div>
      <figcaption className="flex flex-1 flex-col justify-between gap-6 px-5 py-5">
        <p className="text-[13px] leading-[1.65] text-body">{project.description}</p>
        <MetaLabel>{[t(`categories.${project.category}`), ...project.stack].join(" · ")}</MetaLabel>
      </figcaption>
    </figure>
  );
}
