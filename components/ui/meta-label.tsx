import { cn } from "@/lib/utils";

const metaLabelClassName = "text-[11px] uppercase tracking-[0.1em] text-muted";

export function MetaLabel({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn(metaLabelClassName, className)} {...props} />;
}
