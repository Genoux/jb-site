"use client";

import { useOptimistic, useTransition } from "react";
import { cn } from "@/lib/utils";
import { setMaintenance } from "../settings-actions";
import { useToast } from "./toast";

export function MaintenanceSwitch({ isOn }: { isOn: boolean }) {
  const [optimisticIsOn, setOptimisticIsOn] = useOptimistic(isOn);
  const [isPending, startTransition] = useTransition();
  const showToast = useToast();

  const toggle = () =>
    startTransition(async () => {
      const nextIsOn = !optimisticIsOn;
      setOptimisticIsOn(nextIsOn);
      await setMaintenance(nextIsOn);
      showToast(nextIsOn ? "Maintenance on. The site is hidden." : "Maintenance off. The site is public.");
    });

  return (
    <button
      type="button"
      role="switch"
      aria-checked={optimisticIsOn}
      aria-label="Maintenance mode"
      onClick={toggle}
      disabled={isPending}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-150 disabled:opacity-60",
        optimisticIsOn ? "border-fg bg-fg" : "border-line-strong bg-cell-raised",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 size-4 rounded-full transition-transform duration-150",
          optimisticIsOn ? "translate-x-5 bg-bg" : "bg-muted",
        )}
      />
    </button>
  );
}
