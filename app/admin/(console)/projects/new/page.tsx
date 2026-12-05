import { requireAdmin } from "@/lib/auth/admin";
import { ADMIN_ROUTES } from "@/lib/site";
import { createProject } from "../../../actions";
import { PageHeader } from "../../../_components/page-header";
import { ProjectForm } from "../../../_components/project-form";

export default async function NewProject() {
  await requireAdmin();
  return (
    <main className="flex flex-col gap-8">
      <PageHeader title="New project" back={{ href: ADMIN_ROUTES.projects, label: "Projects" }} />
      <ProjectForm action={createProject} />
    </main>
  );
}
