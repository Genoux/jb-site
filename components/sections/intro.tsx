import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
import { MetaLabel, ProfileReadout, type ProfileEntry } from "@/components/ui";

export function Intro() {
  const t = useTranslations("intro");

  return (
    <GridRow>
      <Cell span="half" texture="lattice" className="flex flex-col justify-between gap-12 px-5 py-6 md:px-8 md:py-8">
        <MetaLabel>{t("label")}</MetaLabel>
        <p className="max-w-[52ch] text-lg leading-[1.6] tracking-[-0.01em]">{t("body")}</p>
      </Cell>
      <Cell span="half" className="flex flex-col gap-8 px-5 py-6 md:px-8 md:py-8">
        <MetaLabel>{t("profile_label")}</MetaLabel>
        <ProfileReadout host={t("host")} entries={t.raw("profile") as ProfileEntry[]} />
      </Cell>
    </GridRow>
  );
}
