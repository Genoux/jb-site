import { cellVariants } from "@/components/grid";
import { MetaLabel } from "@/components/ui";
import { cn } from "@/lib/utils";

type ContactCellProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  label: string;
  value: string;
};

export function ContactCell({ label, value, className, ...linkProps }: ContactCellProps) {
  return (
    <a
      className={cn(
        cellVariants({ span: "quarter", hover: "fill" }),
        "flex min-h-36 flex-col justify-between gap-8 px-5 py-5",
        className,
      )}
      {...linkProps}
    >
      <MetaLabel>{label}</MetaLabel>
      <span className="break-all text-lg font-medium tracking-[-0.02em]">{value}</span>
    </a>
  );
}
