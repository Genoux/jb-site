import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] px-4 text-sm transition-colors duration-150 ease-out-soft focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-fg disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      tone: {
        primary: "bg-fg text-bg hover:bg-body",
        secondary: "border border-line-strong text-fg hover:border-fg hover:bg-cell-raised",
        quiet: "text-muted hover:bg-cell-raised hover:text-fg",
        danger: "border border-signal/60 text-signal hover:border-signal hover:bg-signal/10",
      },
    },
    defaultVariants: { tone: "secondary" },
  },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

export function Button({ tone, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariants) {
  return <button type="button" className={cn(buttonVariants({ tone }), className)} {...props} />;
}

export function ButtonLink({ tone, className, ...props }: React.ComponentProps<typeof Link> & ButtonVariants) {
  return <Link className={cn(buttonVariants({ tone }), className)} {...props} />;
}
