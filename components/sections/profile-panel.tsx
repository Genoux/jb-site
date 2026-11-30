import { useTranslations } from "next-intl";
import { Cell, GridRow } from "@/components/grid";
import { MetaLabel, RiseMask } from "@/components/ui";

type SkillGroup = { group: string; items: string[] };
type ProfileFact = { label: string; value: string; detail?: string };

/**
 * The right half of the intro row. Skills and facts are separate cells stacked on the frame's 1px gap,
 * so every divider is a real grid rule that meets the cell edges.
 */
export function ProfilePanel({ revealFrom }: { revealFrom: number }) {
  const t = useTranslations("intro");
  const skillGroups = t.raw("skills") as SkillGroup[];
  const facts = t.raw("facts") as ProfileFact[];
  const factsRevealFrom = revealFrom + 1 + skillGroups.length;

  return (
    <div className="col-span-12 flex flex-col gap-px md:col-span-6">
      <Cell className="flex flex-1 flex-col gap-6 px-5 py-8 md:px-8 md:py-10">
        <MetaLabel>
          <RiseMask index={revealFrom}>{t("skills_label")}</RiseMask>
        </MetaLabel>
        <dl className="flex flex-col gap-4">
          {skillGroups.map((skillGroup, groupIndex) => (
            <div key={skillGroup.group} className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="pt-1.5 text-sm text-muted">
                <RiseMask block index={revealFrom + 1 + groupIndex}>
                  {skillGroup.group}
                </RiseMask>
              </dt>
              <dd>
                <RiseMask block index={revealFrom + 1 + groupIndex}>
                  <ul className="flex flex-wrap gap-1.5">
                    {skillGroup.items.map((skill) => (
                      <li
                        key={skill}
                        className="border border-line-strong px-2.5 py-1 text-sm text-fg transition-colors duration-200 ease-out-soft hover:border-fg"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </RiseMask>
              </dd>
            </div>
          ))}
        </dl>
      </Cell>

      <GridRow className="grid-cols-2">
        {facts.map((fact, factIndex) => (
          <Cell key={fact.label} span={null} className="flex flex-col gap-2 px-5 py-6 md:px-8">
            <MetaLabel>
              <RiseMask index={factsRevealFrom + factIndex}>{fact.label}</RiseMask>
            </MetaLabel>
            <RiseMask block index={factsRevealFrom + factIndex}>
              <span className="block text-base text-fg">{fact.value}</span>
              {fact.detail && <span className="block text-sm text-muted">{fact.detail}</span>}
            </RiseMask>
          </Cell>
        ))}
      </GridRow>
    </div>
  );
}
