import { Cell, GridFrame, GridRow } from "@/components/grid";
import { buttonClassName, MetaLabel, StatusDot } from "@/components/ui";
import { SOCIAL_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Maintenance() {
  return (
    <GridFrame className="m-2 sm:m-4 lg:m-6">
      <GridRow>
        <Cell texture="lattice" className="flex min-h-[calc(100svh-3rem)] flex-col justify-between gap-12 px-5 py-6 md:px-8">
          <MetaLabel className="flex items-center gap-3">
            <StatusDot />
            Maintenance
          </MetaLabel>
          <div className="flex flex-col gap-6">
            <h1 className="text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.045em]">
              Site en maintenance.
              <br />
              <span className="text-muted">Down for maintenance.</span>
            </h1>
            <p className="text-[13px] text-muted">
              ~ % deploy
            </p>
            <a
              href={SOCIAL_LINKS.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonClassName, "self-start")}
            >
              LinkedIn ↗
            </a>
          </div>
        </Cell>
      </GridRow>
    </GridFrame>
  );
}
