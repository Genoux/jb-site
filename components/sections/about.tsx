import { useTranslations } from "next-intl";
import { Cell, GridRow, GridSection, SectionHeader } from "@/components/grid";
import { MetaLabel } from "@/components/ui";

type TimelineEntry = { year: string; title: string; text: string };

export function About() {
  const t = useTranslations("about");
  const timeline = t.raw("timeline") as TimelineEntry[];

  return (
    <GridSection id="about" aria-labelledby="about-title">
      <SectionHeader headingId="about-title" title={t("title")} meta={t("meta")} />

      <GridRow>
        <Cell className="grid gap-8 px-5 py-10 md:grid-cols-2 md:gap-16 md:px-8 md:py-14">
          <div className="flex flex-col gap-6">
            <MetaLabel>{t("how_label")}</MetaLabel>
            <p className="text-2xl leading-[1.35] tracking-[-0.03em] md:text-3xl">{t("how_lead")}</p>
          </div>
          <p className="max-w-[62ch] self-end text-base leading-[1.75] text-body">{t("how_body")}</p>
        </Cell>
      </GridRow>

      <GridRow aria-label={t("timeline_label")} role="list">
        {timeline.map((entry) => (
          <Cell
            key={entry.year}
            role="listitem"
            span="quarter"
            className="flex flex-col gap-8 px-5 pt-6 pb-8 md:px-8"
          >
            <span className="text-sm tabular-nums text-muted">{entry.year}</span>
            <div className="flex flex-col gap-2">
              <span className="text-xl font-medium tracking-[-0.02em]">{entry.title}</span>
              <p className="text-sm leading-[1.65] text-body">{entry.text}</p>
            </div>
          </Cell>
        ))}
      </GridRow>
    </GridSection>
  );
}
