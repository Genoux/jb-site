import { cn } from "@/lib/utils";

export function GridFrame({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("m-2 flex flex-col gap-px border border-line bg-line sm:m-4 lg:m-6", className)}
      {...props}
    />
  );
}
