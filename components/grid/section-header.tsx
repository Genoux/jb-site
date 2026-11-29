import { ScrollReveal, ScrollShape } from "@/components/ui";
import { Cell } from "./cell";
import { GridRow } from "./grid-row";

type SectionHeaderProps = {
  title: string;
  meta?: string;
  headingId?: string;
};

export function SectionHeader({ title, meta, headingId }: SectionHeaderProps) {
  return (
    <GridRow>
      <Cell className="px-5 pt-16 pb-6 md:px-8 md:pt-24 md:pb-8">
        <ScrollReveal distance={64} className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id={headingId} className="font-pixel text-5xl md:text-7xl">
            <ScrollShape>{title}</ScrollShape>
          </h2>
          {meta && <p className="text-sm text-muted">{meta}</p>}
        </ScrollReveal>
      </Cell>
    </GridRow>
  );
}
