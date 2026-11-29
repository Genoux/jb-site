import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
import { MetaLabel, ProfileReadout, type ProfileEntry } from "@/components/ui";
import { LocalClock } from "./local-clock";

export function Intro() {
  const t = useTranslations("intro");

  return (
    <GridRow>
      <Cell span="half" texture="lattice" className="flex flex-col justify-end px-5 py-8 md:px-8 md:py-10">
        <p className="max-w-[44ch] text-xl leading-[1.55] tracking-[-0.02em]">{t("body")}</p>
      </Cell>
      <Cell span="half" className="flex flex-col gap-10 px-5 py-8 md:px-8 md:py-10">
        <div className="flex flex-col gap-5">
          <MetaLabel>{t("clock.label")}</MetaLabel>
          <LocalClock />
        </div>
        <ProfileReadout entries={t.raw("profile") as ProfileEntry[]} />
      </Cell>
    </GridRow>
  );
}
