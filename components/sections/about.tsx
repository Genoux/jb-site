import { useTranslations } from "next-intl";
import { Cell, GridRow, GridSection, SectionHeader } from "@/components/grid";
import { MetaLabel } from "@/components/ui";

type TimelineEntry = { year: string; title: string; text: string };

export function About() {
  const t = useTranslations("about");
  const timeline = t.raw("timeline") as TimelineEntry[];

  return (
    <GridSection id="about" aria-labelledby="about-title">
      <SectionHeader position={2} headingId="about-title" title={t("title")} meta={t("meta")} />

      <GridRow>
        <Cell className="grid gap-8 px-5 py-8 md:grid-cols-2 md:gap-16 md:px-8 md:py-12">
          <div className="flex flex-col gap-6">
            <MetaLabel>{t("how_label")}</MetaLabel>
            <p className="text-2xl leading-[1.35] tracking-[-0.03em] md:text-3xl">{t("how_lead")}</p>
          </div>
          <p className="max-w-[62ch] self-end text-[15px] leading-[1.75] text-body">{t("how_body")}</p>
        </Cell>
      </GridRow>

      <GridRow aria-label={t("timeline_label")} role="list">
        {timeline.map((entry) => (
          <Cell
            key={entry.year}
            role="listitem"
            span="quarter"
            className="flex flex-col gap-10 px-5 pt-6 pb-8 md:px-6"
          >
            <span className="text-5xl font-medium tracking-[-0.05em] md:text-6xl">{entry.year}</span>
            <div className="flex flex-col gap-2">
              <span className="text-lg font-medium tracking-[-0.02em]">{entry.title}</span>
              <p className="text-[13px] leading-[1.65] text-muted">{entry.text}</p>
            </div>
          </Cell>
        ))}
      </GridRow>
    </GridSection>
  );
}
