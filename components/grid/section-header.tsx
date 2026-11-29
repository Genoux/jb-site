import { MetaLabel } from "@/components/ui";
import { formatIndex } from "@/lib/utils";
import { Cell } from "./cell";
import { GridRow } from "./grid-row";

type SectionHeaderProps = {
  position: number;
  title: string;
  meta?: string;
  headingId?: string;
};

export function SectionHeader({ position, title, meta, headingId }: SectionHeaderProps) {
  return (
    <GridRow>
      <Cell className="flex flex-col gap-10 px-5 pt-5 pb-6 md:gap-16 md:px-8 md:pb-8">
        <div className="flex items-baseline justify-between gap-6">
          <MetaLabel>{formatIndex(position)}</MetaLabel>
          {meta && <MetaLabel className="text-right">{meta}</MetaLabel>}
        </div>
        <h2 id={headingId} className="text-5xl font-medium tracking-[-0.05em] md:text-7xl">
          {title}
        </h2>
      </Cell>
    </GridRow>
  );
}
