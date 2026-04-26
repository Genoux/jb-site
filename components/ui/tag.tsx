import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
};

export function Tag({ children, className, interactive }: Props) {
  return (
    <span
      className={cn(
        "border border-border px-2.5 py-1 font-mono text-xs text-muted",
        interactive &&
          "transition-colors duration-200 hover:border-fg/20 hover:text-fg",
        className
      )}
    >
      [{children}]
    </span>
  );
}
