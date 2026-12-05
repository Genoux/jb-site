import { ADMIN_PATH, EXIT_PREVIEW_PATH } from "@/lib/site";

const LINK_CLASS = "flex items-center border-l border-line px-4 text-muted transition-colors hover:text-fg";

export function PreviewBar({ isMaintenanceOn }: { isMaintenanceOn: boolean }) {
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex h-11 -translate-x-1/2 items-stretch overflow-hidden rounded-[4px] border border-line-strong bg-cell text-sm">
      <span className="flex items-center gap-2 px-4">
        <span className="size-2 rounded-full bg-signal" />
        Preview
      </span>
      <span className="hidden items-center border-l border-line px-4 text-muted sm:flex">
        {isMaintenanceOn ? "Visitors see the maintenance page" : "Site is public"}
      </span>
      <a href={ADMIN_PATH} className={LINK_CLASS}>
        Admin
      </a>
      <a href={EXIT_PREVIEW_PATH} className={LINK_CLASS}>
        Exit
      </a>
    </div>
  );
}
