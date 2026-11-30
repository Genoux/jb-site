import { Cell, GridFrame, GridRow, LatticeSpotlight, LinkCell } from "@/components/grid";
import { MetaLabel, StatusDot } from "@/components/ui";
import { RESUME_PATH, SOCIAL_LINKS } from "@/lib/site";

const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

// Outside the locale routes, so the copy is written in both languages instead of coming from messages.
export default function Maintenance() {
  return (
    <div className="flex min-h-svh flex-col p-2 sm:p-4 lg:p-6">
      <LatticeSpotlight />
      <GridFrame className="flex-1">
        <GridRow className="flex-1">
          <Cell texture="lattice" className="flex flex-col justify-between gap-16 px-5 py-6 md:px-8 md:py-8">
            <MetaLabel className="relative flex items-center gap-3">
              <StatusDot />
              Maintenance
            </MetaLabel>
            <div className="relative flex flex-col gap-4">
              <h1 className="font-pixel text-[clamp(2.75rem,7vw,6rem)] leading-[1.02]">Site en maintenance.</h1>
              <p className="font-pixel text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.1] text-muted">
                Down for maintenance.
              </p>
            </div>
          </Cell>
        </GridRow>
        <GridRow>
          <LinkCell label="GitHub" value={SOCIAL_LINKS.github.handle} logo="github" isPairedOnMobile href={SOCIAL_LINKS.github.href} {...externalLinkProps} />
          <LinkCell label="LinkedIn" value={SOCIAL_LINKS.linkedin.handle} logo="linkedin" isPairedOnMobile href={SOCIAL_LINKS.linkedin.href} {...externalLinkProps} />
          <LinkCell label="Télécharger" value="Curriculum vitæ" direction="down" href={RESUME_PATH} download />
        </GridRow>
      </GridFrame>
    </div>
  );
}
