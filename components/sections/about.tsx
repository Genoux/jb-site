import { useTranslations } from "next-intl";
import { Cell, GridRow, GridSection, SectionHeader } from "@/components/grid";
import { MetaLabel, ScrollReveal, ScrollShape } from "@/components/ui";

type TimelineEntry = { years: string; company: string; role: string; text: string };

export function About() {
  const t = useTranslations("about");
  const timeline = t.raw("timeline") as TimelineEntry[];

  return (
    <GridSection id="about" aria-labelledby="about-title">
      <SectionHeader headingId="about-title" title={t("title")} meta={t("meta")} />

      <GridRow>
        <Cell className="grid gap-8 px-5 py-10 md:grid-cols-2 md:gap-16 md:px-8 md:py-14">
          <ScrollReveal className="flex flex-col gap-6">
            <MetaLabel>{t("how_label")}</MetaLabel>
            <p className="text-2xl leading-[1.35] tracking-[-0.03em] md:text-3xl">{t("how_lead")}</p>
          </ScrollReveal>
          <ScrollReveal distance={80} className="self-end">
            <p className="max-w-[62ch] text-base leading-[1.75] text-body">{t("how_body")}</p>
          </ScrollReveal>
        </Cell>
      </GridRow>

      <GridRow aria-label={t("timeline_label")} role="list">
        {timeline.map((entry, entryIndex) => (
          <Cell key={entry.company} role="listitem" span="quarter" className="px-5 pt-6 pb-8 md:px-8">
            {/* Later entries travel further, so one scroll staggers the row left to right. */}
            <ScrollReveal distance={40 + entryIndex * 28} className="flex flex-col gap-8">
              <span className="text-sm tabular-nums text-muted">{entry.years}</span>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <ScrollShape className="font-pixel text-3xl">{entry.company}</ScrollShape>
                  <span className="text-sm text-fg">{entry.role}</span>
                </div>
                <p className="text-sm leading-[1.65] text-body">{entry.text}</p>
              </div>
            </ScrollReveal>
          </Cell>
        ))}
      </GridRow>
    </GridSection>
  );
}
