import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectManagementWorkspace } from "@/components/vault/ProjectManagementWorkspace";
import { projectManagementSections } from "@/lib/project-management-model";

export const Route = createFileRoute("/vault/project-management/$section")({
  beforeLoad: ({ params }) => {
    if (!projectManagementSections.some(([key]) => key === params.section)) throw notFound();
  },
  component: ProjectManagementSection,
});

function ProjectManagementSection() {
  const { section } = Route.useParams();
  return <ProjectManagementWorkspace key={section} section={section} />;
}
