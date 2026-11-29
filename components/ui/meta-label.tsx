import { cn } from "@/lib/utils";

const metaLabelClassName = "text-xs uppercase tracking-[0.08em] text-muted";

export function MetaLabel({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn(metaLabelClassName, className)} {...props} />;
}
