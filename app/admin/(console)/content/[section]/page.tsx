import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { getSectionCopy, isCopySection } from "@/lib/copy";
import { ADMIN_ROUTES } from "@/lib/site";
import { CopyForm } from "../../../_components/copy-form";
import { PageHeader } from "../../../_components/page-header";

export default async function EditSection({ params }: PageProps<"/admin/content/[section]">) {
  await requireAdmin();
  const { section } = await params;
  if (!isCopySection(section)) notFound();

  return (
    <main className="flex flex-col gap-6">
      <PageHeader
        title={section.charAt(0).toUpperCase() + section.slice(1)}
        description={`The "${section}" strings of messages/*.json. An edited string replaces the file's text on the site.`}
        back={{ href: ADMIN_ROUTES.content, label: "Content" }}
      />
      <CopyForm section={section} fields={await getSectionCopy(section)} />
    </main>
  );
}
