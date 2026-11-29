import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
import { MetaLabel, ProfileReadout, RiseMask, type ProfileEntry } from "@/components/ui";

// Picks up the page-load sequence after the hero's buttons, so the first screen reveals as one pass.
const SEQUENCE_START = 18;

export function Intro() {
  const t = useTranslations("intro");

  return (
    <GridRow>
      <Cell span="half" texture="lattice" className="flex flex-col justify-end px-5 py-8 md:px-8 md:py-10">
        <RiseMask block index={SEQUENCE_START}>
          <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.02em]">{t("body")}</p>
        </RiseMask>
      </Cell>
      <Cell span="half" className="flex flex-col gap-6 px-5 py-8 md:px-8 md:py-10">
        <MetaLabel>
          <RiseMask index={SEQUENCE_START + 1}>{t("profile_label")}</RiseMask>
        </MetaLabel>
        <ProfileReadout entries={t.raw("profile") as ProfileEntry[]} revealFrom={SEQUENCE_START + 2} />
      </Cell>
    </GridRow>
  );
}
