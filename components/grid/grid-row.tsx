import { cn } from "@/lib/utils";

type GridRowProps = React.HTMLAttributes<HTMLDivElement>;

// The 1px gap over a line-coloured background is what draws the stitched rules between cells.
export function GridRow({ className, ...props }: GridRowProps) {
  return <div className={cn("reveal-lines grid grid-cols-12 gap-px bg-line", className)} {...props} />;
}
