import { ArrowIcon, AsciiLogo, MetaLabel, ScrambleText } from "@/components/ui";
import type { ASCII_LOGOS } from "@/lib/ascii-logos";
import { cn } from "@/lib/utils";
import { cellVariants } from "./cell";

type LinkCellProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  label: string;
  value: string;
  logo?: keyof typeof ASCII_LOGOS | null;
  direction?: React.ComponentProps<typeof ArrowIcon>["direction"];
  // Pairs two short cells side by side on phones instead of giving each a full row.
  isPairedOnMobile?: boolean;
};

export function LinkCell({ label, value, logo, direction, isPairedOnMobile, className, ...props }: LinkCellProps) {
  return (
    <a
      className={cn(
        cellVariants({ span: null, hover: "raise" }),
        "group relative flex min-h-32 flex-col justify-between gap-6 overflow-hidden px-5 py-5 md:col-span-4 md:min-h-44 md:px-6",
        isPairedOnMobile ? "col-span-6" : "col-span-12",
        className,
      )}
      {...props}
    >
      {logo && <AsciiLogo name={logo} className="text-[15px]" />}
      <MetaLabel className="relative">{label}</MetaLabel>
      <span className="relative flex items-center gap-2 text-lg">
        <ScrambleText text={value} />
        <ArrowIcon direction={direction} className="text-muted group-hover:text-fg" />
      </span>
    </a>
  );
}
