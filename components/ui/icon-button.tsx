import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const iconButtonVariants = cva(
  "flex size-10 shrink-0 cursor-pointer items-center justify-center border border-border text-muted transition-colors duration-200 hover:border-fg/30 hover:text-fg bg-[#0d0d0d]",
  {
    variants: {
      tone: {
        default: "",
        accent:
          "text-fg shadow-[0_8px_30px_rgba(0,0,0,0.45)] hover:border-accent hover:text-accent active:scale-[0.98]",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
);

export type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof iconButtonVariants>;

export function IconButton({ className, tone, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      className={cn(iconButtonVariants({ tone }), className)}
      {...props}
    />
  );
}
