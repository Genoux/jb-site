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
      <Cell className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 px-5 pt-16 pb-6 md:px-8 md:pt-24 md:pb-8">
        <h2 id={headingId} className="text-4xl font-medium tracking-[-0.045em] md:text-5xl">
          {title}
        </h2>
        {meta && <p className="text-sm text-muted">{meta}</p>}
      </Cell>
    </GridRow>
  );
}
