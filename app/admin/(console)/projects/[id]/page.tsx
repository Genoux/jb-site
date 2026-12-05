import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { getProjectRecord } from "@/lib/load-projects";
import { ADMIN_ROUTES } from "@/lib/site";
import { updateProject } from "../../../actions";
import { DeleteProjectButton } from "../../../_components/delete-project-button";
import { PageHeader } from "../../../_components/page-header";
import { ProjectForm } from "../../../_components/project-form";

export default async function EditProject({ params }: PageProps<"/admin/projects/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const record = await getProjectRecord(id);
  if (!record) notFound();

  return (
    <main className="flex flex-col gap-8">
      <PageHeader
        title={record.title.en}
        description={`${record.category}, ${record.year}`}
        back={{ href: ADMIN_ROUTES.projects, label: "Projects" }}
        actions={<DeleteProjectButton id={id} title={record.title.en} />}
      />
      <ProjectForm action={updateProject.bind(null, id)} record={record} />
    </main>
  );
}
