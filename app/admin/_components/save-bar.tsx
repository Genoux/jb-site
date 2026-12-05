"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { Button } from "./button";

type SaveBarProps = {
  form: React.RefObject<HTMLFormElement | null>;
  isVisible: boolean;
  isPending: boolean;
  status: string;
  saveLabel: string;
  onDiscard?: () => void;
};

/** Pinned to the bottom while there is something to save. Cmd/Ctrl+S saves; leaving the page warns. */
export function SaveBar({ form, isVisible, isPending, status, saveLabel, onDiscard }: SaveBarProps) {
  useEffect(() => {
    if (!isVisible) return;
    const saveOnShortcut = (event: KeyboardEvent) => {
      if (event.key !== "s" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      form.current?.requestSubmit();
    };
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("keydown", saveOnShortcut);
    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => {
      window.removeEventListener("keydown", saveOnShortcut);
      window.removeEventListener("beforeunload", warnBeforeLeaving);
    };
  }, [form, isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-6 z-40 flex justify-center px-4"
        >
          <div className="flex w-full max-w-xl items-center gap-3 rounded-[4px] border border-line-strong bg-cell-raised/95 py-2 pr-2 pl-5 shadow-[0_16px_48px_rgb(0_0_0/0.6)] backdrop-blur-md">
            <span className="flex-1 text-sm text-muted">{status}</span>
            {onDiscard && (
              <Button tone="quiet" onClick={onDiscard} disabled={isPending}>
                Discard
              </Button>
            )}
            <Button tone="primary" onClick={() => form.current?.requestSubmit()} disabled={isPending}>
              {isPending ? "Saving…" : saveLabel}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
