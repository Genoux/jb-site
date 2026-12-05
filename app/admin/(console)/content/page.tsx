import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { getCopySummaries } from "@/lib/copy";
import { ADMIN_ROUTES } from "@/lib/site";
import { PageHeader } from "../../_components/page-header";

export default async function AdminContent() {
  await requireAdmin();
  const sections = await getCopySummaries();

  return (
    <main className="flex flex-col gap-6">
      <PageHeader
        title="Content"
        description="The copy of each section of the site. A new section shows up here as soon as its strings are in messages/*.json."
      />
      <ul className="flex flex-col gap-px overflow-hidden rounded-[4px] border border-line bg-line">
        {sections.map(({ section, count, sample, editedCount }) => (
          <li key={section}>
            <Link
              href={ADMIN_ROUTES.section(section)}
              className="flex items-center gap-4 bg-cell px-5 py-4 transition-colors duration-150 hover:bg-cell-raised"
            >
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="capitalize">{section}</span>
                <span className="truncate text-xs text-muted">{sample}</span>
              </span>
              {editedCount > 0 && <span className="text-sm text-fg">{editedCount} edited</span>}
              <span className="w-20 text-right text-sm text-muted tabular-nums">
                {count} {count === 1 ? "string" : "strings"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
