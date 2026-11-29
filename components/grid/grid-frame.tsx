import { cn } from "@/lib/utils";

// The 1px gap over a line-coloured background is what draws the stitched rules between rows.
export function GridFrame({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("m-2 flex flex-col gap-px border border-line bg-line sm:m-4 lg:m-6", className)}
      {...props}
    />
  );
}
