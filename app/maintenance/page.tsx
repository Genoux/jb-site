import { redirect } from "next/navigation";
import { isMaintenanceOn } from "@/lib/settings";
import { Cell, GridFrame, GridRow, LatticeSpotlight, LinkCell } from "@/components/grid";
import { MetaLabel, StatusDot } from "@/components/ui";
import { loadSiteProfile } from "@/lib/profile";
import { EXTERNAL_LINK_PROPS, RESUME_PATH } from "@/lib/site";

// Outside the locale routes, so the copy is written in both languages instead of coming from messages.
export default async function Maintenance() {
  if (!(await isMaintenanceOn())) redirect("/");
  const { github, linkedin } = await loadSiteProfile();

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
          <LinkCell label="GitHub" value={github.handle} logo="github" isPairedOnMobile href={github.href} {...EXTERNAL_LINK_PROPS} />
          <LinkCell label="LinkedIn" value={linkedin.handle} logo="linkedin" isPairedOnMobile href={linkedin.href} {...EXTERNAL_LINK_PROPS} />
          <LinkCell label="CV" value="Curriculum vitæ" href={RESUME_PATH} {...EXTERNAL_LINK_PROPS} />
        </GridRow>
      </GridFrame>
    </div>
  );
}
