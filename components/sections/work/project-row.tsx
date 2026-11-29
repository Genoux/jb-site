import Image from "next/image";
import { StatusDot } from "@/components/ui";
import type { Project } from "@/lib/projects";
import { formatIndex } from "@/lib/utils";

type ProjectRowProps = {
  project: Project;
  position: number;
  isPreviewed: boolean;
  onPreview: () => void;
  onOpen: () => void;
};

export function ProjectRow({ project, position, isPreviewed, onPreview, onOpen }: ProjectRowProps) {
  return (
    <li className="border-b border-line">
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={onPreview}
        onFocus={onPreview}
        className="hover-fill grid w-full cursor-pointer grid-cols-[4rem_4.5rem_1fr_auto] items-center gap-y-1 text-left lg:grid-cols-[4rem_1fr_auto]"
      >
        <span className="flex items-start gap-2 self-stretch border-r border-line px-4 py-4 text-[11px] tracking-[0.1em] text-muted">
          {formatIndex(position)}
          {isPreviewed && <StatusDot className="mt-1" />}
        </span>
        <span className="relative ml-4 aspect-4/3 overflow-hidden bg-bg lg:hidden">
          <Image src={project.images[0]} alt="" fill sizes="72px" className="object-cover" />
        </span>
        <span className="min-w-0 px-4 py-4">
          <span className="block text-base font-medium tracking-[-0.01em]">{project.title}</span>
          <span className="block truncate text-[13px] text-muted">{project.description}</span>
        </span>
        <span className="self-stretch border-l border-line px-4 py-4 text-[11px] tracking-[0.1em] text-muted">
          {project.year}
        </span>
      </button>
    </li>
  );
}
