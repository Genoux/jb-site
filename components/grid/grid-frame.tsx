import { cn } from "@/lib/utils";
import { GridReveal } from "./grid-reveal";

/**
 * The 1px gap over a line-coloured background draws the stitched rules between rows. The outer border is
 * an overlay above every child (sticky nav included), so no filled cell can ever cover the frame's edge.
 * overflow-clip rounds the corners without becoming a scroll container, so sticky children still work.
 */
export function GridFrame({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "reveal-frame relative isolate flex flex-col gap-px overflow-clip rounded-[4px] bg-line",
        "after:pointer-events-none after:absolute after:inset-0 after:z-40 after:rounded-[4px] after:border after:border-line",
        className,
      )}
      {...props}
    >
      {children}
      <GridReveal />
    </div>
  );
}
