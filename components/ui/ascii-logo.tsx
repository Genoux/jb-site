import { ASCII_LOGOS } from "@/lib/ascii-logos";
import { cn } from "@/lib/utils";

type AsciiLogoProps = {
  name: keyof typeof ASCII_LOGOS;
  className?: string;
};

/**
 * Bleeds off the top-right corner of its container (which must be `relative overflow-hidden` and a
 * `group`) and fades toward the content. leading-[1.2] squares Geist Mono's cell so the art keeps its
 * proportions. The default suits the tall work-list cell; shorter cells pass a smaller text-[…] to keep the mark at the same ~1.3× of the cell height. Phones drop it, as their cells are too small to hold text over it.
 */
export function AsciiLogo({ name, className }: AsciiLogoProps) {
  return (
    <pre
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -top-10 -right-10 hidden text-[19px] leading-[1.2] md:block text-line-strong transition-colors duration-300 ease-out-soft group-hover:text-body",
        "[mask-image:linear-gradient(to_bottom_left,black_35%,transparent_95%)]",
        className,
      )}
    >
      {ASCII_LOGOS[name]}
    </pre>
  );
}
