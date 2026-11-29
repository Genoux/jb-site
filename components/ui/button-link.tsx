import { cn } from "@/lib/utils";

export const buttonClassName =
  "hover-fill inline-flex h-11 min-w-40 items-center justify-center whitespace-nowrap border border-line-strong bg-cell/40 px-3 text-xs uppercase tracking-[0.08em] text-fg backdrop-blur-sm sm:px-5";

export function ButtonLink({ className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cn(buttonClassName, className)} {...props} />;
}
