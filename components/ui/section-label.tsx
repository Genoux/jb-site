import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const sectionLabelClassName =
  "font-mono text-xs text-muted tracking-widest uppercase";

export const SectionLead = () => (
  <span className="text-accent">›</span>
);

export const SectionLabel = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(function SectionLabel({ className, children, ...props }, ref) {
  return (
    <p ref={ref} className={cn(sectionLabelClassName, className)} {...props}>
      <SectionLead /> {children}
    </p>
  );
});
