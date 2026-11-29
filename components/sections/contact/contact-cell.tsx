import { cellVariants } from "@/components/grid";
import { MetaLabel } from "@/components/ui";
import { cn } from "@/lib/utils";

type ContactCellProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  label: string;
  value: string;
  glyph?: string;
  isPrimary?: boolean;
};

export function ContactCell({ label, value, glyph, isPrimary = false, className, ...linkProps }: ContactCellProps) {
  return (
    <a
      className={cn(
        cellVariants({ span: null, hover: "raise" }),
        "group flex min-h-44 flex-col justify-between gap-10 px-5 py-6 md:px-8",
        isPrimary ? "col-span-12 lg:col-span-6" : "col-span-12 md:col-span-4 lg:col-span-2 md:px-6",
        className,
      )}
      {...linkProps}
    >
      <MetaLabel>{label}</MetaLabel>
      <span className="flex items-end justify-between gap-4">
        <span
          className={cn(
            "break-all font-medium tracking-[-0.03em]",
            isPrimary ? "text-2xl md:text-4xl" : "text-lg",
          )}
        >
          {value}
        </span>
        {glyph && (
          <span
            aria-hidden="true"
            className="text-lg text-muted transition duration-200 ease-out-soft group-hover:-translate-y-0.5 group-hover:text-fg"
          >
            {glyph}
          </span>
        )}
      </span>
    </a>
  );
}
