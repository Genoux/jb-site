import { cn } from "@/lib/utils";

type GridSectionProps = React.HTMLAttributes<HTMLElement> & { as?: "section" | "header" | "footer" };

export function GridSection({ as: Tag = "section", className, ...props }: GridSectionProps) {
  return <Tag className={cn("flex flex-col gap-px", className)} {...props} />;
}
