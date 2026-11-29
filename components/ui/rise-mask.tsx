import { cn } from "@/lib/utils";

type RiseMaskProps = {
  index: number;
  children: React.ReactNode;
  block?: boolean;
  className?: string;
};

/**
 * One step of the page-load sequence: the content slides up inside its own clipping parent, delayed by
 * `index`. The padding/negative-margin pair keeps descenders inside the clip without moving the line box.
 */
export function RiseMask({ index, children, block = false, className }: RiseMaskProps) {
  const Tag = block ? "div" : "span";
  return (
    <Tag className={cn("-mb-[0.15em] overflow-hidden pb-[0.15em]", !block && "inline-block align-top", className)}>
      <Tag className={cn("rise-in", !block && "inline-block")} style={{ "--rise-index": index } as React.CSSProperties}>
        {children}
      </Tag>
    </Tag>
  );
}
