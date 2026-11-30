import { cn } from "@/lib/utils";

const ROTATION = { "up-right": "rotate-0", up: "-rotate-45", down: "rotate-135" } as const;

// Every arrow sits in a `group` link and nudges toward where it points when the link is hovered.
const NUDGE = {
  "up-right": "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  up: "group-hover:-translate-y-0.5",
  down: "group-hover:translate-y-0.5",
} as const;

type ArrowIconProps = {
  direction?: keyof typeof ROTATION;
  className?: string;
};

// Drawn rather than typed: the ↗/↓ glyphs sit on the text baseline and never centre in a box.
export function ArrowIcon({ direction = "up-right", className }: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      className={cn(
        "size-5 shrink-0 transition-[color,translate] duration-200 ease-out-soft",
        ROTATION[direction],
        NUDGE[direction],
        className,
      )}
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}
