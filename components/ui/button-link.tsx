import { cn } from "@/lib/utils";

const buttonClassName =
  "reveal-outline group relative inline-flex h-12 min-w-40 items-center justify-between gap-3 whitespace-nowrap border border-line-strong bg-cell/60 px-4 text-sm text-fg transition-colors duration-200 ease-out-soft hover:z-10 hover:border-fg hover:bg-cell-raised focus-visible:z-10 sm:px-6";

export function ButtonLink({ className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cn(buttonClassName, className)} {...props} />;
}
