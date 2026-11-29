import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const cellVariants = cva("relative min-w-0 bg-cell text-fg", {
  variants: {
    span: {
      full: "col-span-12",
      half: "col-span-12 md:col-span-6",
      third: "col-span-12 md:col-span-6 lg:col-span-4",
      quarter: "col-span-12 sm:col-span-6 lg:col-span-3",
      quarterPaired: "col-span-6 lg:col-span-3",
    },
    texture: {
      none: "",
      lattice: "texture-lattice",
    },
    hover: {
      none: "",
      fill: "hover-fill",
    },
    selected: {
      true: "text-fg",
      false: "",
    },
  },
  defaultVariants: {
    span: "full",
    texture: "none",
    hover: "none",
    selected: false,
  },
});

type CellProps = React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof cellVariants>;

export function Cell({ span, texture, hover, selected, className, ...props }: CellProps) {
  return <div className={cn(cellVariants({ span, texture, hover, selected }), className)} {...props} />;
}
