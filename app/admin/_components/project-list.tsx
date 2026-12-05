"use client";

import { Reorder, useDragControls } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { ADMIN_ROUTES } from "@/lib/site";
import { reorderProjects } from "../actions";
import { useToast } from "./toast";

export type ProjectSummary = {
  id: string;
  title: string;
  year: number;
  category: string;
  thumbnail: string | null;
};

const sameOrder = (first: ProjectSummary[], second: ProjectSummary[]) =>
  first.every((project, index) => project.id === second[index]?.id);

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  const [items, setItems] = useState(projects);
  const savedOrder = useRef(projects);
  const latestItems = useRef(projects);
  const [, startTransition] = useTransition();
  const showToast = useToast();

  // The drop handler runs before React re-renders, so it reads the order from a ref rather than state.
  const showOrder = (order: ProjectSummary[]) => {
    latestItems.current = order;
    setItems(order);
  };

  const saveOrder = () => {
    const order = latestItems.current;
    if (sameOrder(order, savedOrder.current)) return;
    startTransition(async () => {
      try {
        await reorderProjects(order.map((project) => project.id));
        savedOrder.current = order;
        showToast("Order saved");
      } catch {
        showOrder(savedOrder.current);
        showToast("Order not saved. Try again.", "error");
      }
    });
  };

  const moveBy = (id: string, offset: number) => {
    const from = items.findIndex((project) => project.id === id);
    const to = from + offset;
    if (to < 0 || to >= items.length) return;
    const reordered = [...items];
    reordered.splice(to, 0, ...reordered.splice(from, 1));
    showOrder(reordered);
    saveOrder();
  };

  if (items.length === 0) {
    return <p className="border border-dashed border-line px-6 py-12 text-center text-muted">No projects yet. Create the first one.</p>;
  }

  return (
    <Reorder.Group axis="y" values={items} onReorder={showOrder}className="flex flex-col gap-px overflow-hidden rounded-[4px] border border-line bg-line">
      {items.map((project) => (
        <ProjectRow key={project.id} project={project} onDrop={saveOrder} onMove={(offset) => moveBy(project.id, offset)} />
      ))}
    </Reorder.Group>
  );
}

type ProjectRowProps = { project: ProjectSummary; onDrop: () => void; onMove: (offset: number) => void };

function ProjectRow({ project, onDrop, onMove }: ProjectRowProps) {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      value={project}
      dragListener={false}
      dragControls={dragControls}
      onDragEnd={onDrop}
      className="group relative flex items-center bg-cell data-[dragging]:z-10"
      whileDrag={{ scale: 1.01, boxShadow: "0 12px 32px rgb(0 0 0 / 0.5)" }}
    >
      <button
        type="button"
        aria-label={`Reorder ${project.title}. Drag, or press Alt with the arrow keys.`}
        onPointerDown={(event) => dragControls.start(event)}
        onKeyDown={(event) => {
          if (!event.altKey || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
          event.preventDefault();
          onMove(event.key === "ArrowUp" ? -1 : 1);
        }}
        className="flex h-16 w-10 shrink-0 cursor-grab touch-none items-center justify-center text-muted hover:text-fg active:cursor-grabbing"
      >
        <GripIcon />
      </button>
      <Link
        href={ADMIN_ROUTES.project(project.id)}
        className="flex min-w-0 flex-1 items-center gap-4 py-3 pr-4 transition-colors duration-150 hover:bg-cell-raised"
        draggable={false}
      >
        <span className="relative h-10 w-16 shrink-0 overflow-hidden rounded-[2px] border border-line bg-bg">
          {project.thumbnail && <Image src={project.thumbnail} alt="" fill sizes="64px" className="object-cover" draggable={false} />}
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate">{project.title}</span>
          <span className="truncate text-xs text-muted">{project.id}</span>
        </span>
        <span className="hidden text-sm text-muted sm:block">{project.category}</span>
        <span className="w-12 text-right text-sm tabular-nums text-muted">{project.year}</span>
      </Link>
    </Reorder.Item>
  );
}

function GripIcon() {
  return (
    <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor" aria-hidden="true">
      {[2, 8, 14].flatMap((y) => [2, 8].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />))}
    </svg>
  );
}
