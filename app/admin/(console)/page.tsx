import { requireAdmin } from "@/lib/auth/admin";
import { getProjectRecords } from "@/lib/load-projects";
import { ADMIN_ROUTES } from "@/lib/site";
import { ButtonLink } from "../_components/button";
import { PageHeader } from "../_components/page-header";
import { ProjectList, type ProjectSummary } from "../_components/project-list";

export default async function AdminProjects() {
  await requireAdmin();
  const projects: ProjectSummary[] = (await getProjectRecords()).map((record) => ({
    id: record.id,
    title: record.title.en,
    year: record.year,
    category: record.category,
    thumbnail: record.images[0] ?? null,
  }));

  return (
    <main className="flex flex-col gap-6">
      <PageHeader
        title="Projects"
        description={`${projects.length} on the site, in this order. Drag to reorder.`}
        actions={
          <ButtonLink href={ADMIN_ROUTES.newProject} tone="primary">
            New project
          </ButtonLink>
        }
      />
      <ProjectList projects={projects} />
    </main>
  );
}
