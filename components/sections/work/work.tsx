import { useTranslations } from "next-intl";
import { GridSection, SectionHeader } from "@/components/grid";
import { yearRange, type Project } from "@/lib/projects";
import { ProjectBrowser } from "./project-browser";

export function Work({ projects }: { projects: Project[] }) {
  const t = useTranslations("work");
  const { from, to } = yearRange(projects);

  return (
    <GridSection id="work" aria-labelledby="work-title">
      <SectionHeader position={1} headingId="work-title" title={t("title")} meta={t("meta", { count: projects.length, from, to })} />
      <ProjectBrowser projects={projects} />
    </GridSection>
  );
}
