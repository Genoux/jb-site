import { requireAdmin } from "@/lib/auth/admin";
import { getSiteSettings } from "@/lib/settings";
import { ADMIN_ROUTES } from "@/lib/site";
import { ButtonLink } from "../../_components/button";
import { MaintenanceSwitch } from "../../_components/maintenance-switch";
import { PageHeader } from "../../_components/page-header";

export default async function AdminSettings() {
  await requireAdmin();
  const { maintenance } = await getSiteSettings();

  return (
    <main className="flex flex-col gap-6">
      <PageHeader title="Settings" description="Site-wide switches. They apply right away, with no deploy." />
      <ul className="flex flex-col gap-px overflow-hidden rounded-[4px] border border-line bg-line">
        <li className="flex items-center gap-4 bg-cell px-5 py-4">
          <span className="flex min-w-0 flex-1 flex-col">
            <span>Maintenance</span>
            <span className="text-xs text-muted">Visitors see the maintenance page. You can still preview the site.</span>
          </span>
          <MaintenanceSwitch isOn={maintenance} />
        </li>
        <li className="flex items-center gap-4 bg-cell px-5 py-4">
          <span className="flex min-w-0 flex-1 flex-col">
            <span>Preview</span>
            <span className="text-xs text-muted">Browse the site as visitors will see it, even during maintenance.</span>
          </span>
          <ButtonLink href={ADMIN_ROUTES.preview} prefetch={false} target="_blank">
            Open preview
          </ButtonLink>
        </li>
      </ul>
    </main>
  );
}
