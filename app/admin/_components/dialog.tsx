"use client";

import { useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export type DialogHandle = { open: () => void; close: () => void };

type DialogProps = {
  ref: React.Ref<DialogHandle>;
  title: string;
  children: React.ReactNode;
  className?: string;
};

/** A native modal <dialog>: focus trapping, Escape and the backdrop come from the platform. */
export function Dialog({ ref, title, children, className }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useImperativeHandle(ref, () => ({
    open: () => dialogRef.current?.showModal(),
    close: () => dialogRef.current?.close(),
  }));

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      className={cn(
        "m-auto w-[min(100%-2rem,28rem)] rounded-[4px] border border-line-strong bg-cell p-0 text-fg backdrop:bg-bg/80 backdrop:backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </dialog>
  );
}
