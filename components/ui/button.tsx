import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "font-mono text-xs tracking-widest uppercase transition-colors inline-flex items-center justify-center cursor-pointer disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        outline:
          "border border-border text-fg duration-300 hover:border-accent hover:text-accent",
        ghost: "text-muted duration-200 hover:text-fg",
        navAccent: "text-muted duration-200 hover:text-accent",
        modalPrimary:
          "group w-full justify-between border border-accent text-accent duration-200 hover:bg-accent hover:text-[#080808]",
        modalSecondary:
          "group w-full justify-between border border-border text-muted duration-200 hover:border-fg/30 hover:text-fg",
      },
      size: {
        default: "px-5 py-2.5",
        md: "px-5 py-3.5",
        mdWide: "gap-3 px-5 py-3.5",
        full: "w-full px-5 py-3.5",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
