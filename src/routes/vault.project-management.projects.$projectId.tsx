import { createFileRoute } from "@tanstack/react-router";
import { ProjectManagementWorkspace } from "@/components/vault/ProjectManagementWorkspace";

export const Route = createFileRoute("/vault/project-management/projects/$projectId")({
  component: ProjectManagementProject,
});

function ProjectManagementProject() {
  const { projectId } = Route.useParams();
  return <ProjectManagementWorkspace key={projectId} section="projects" projectId={projectId} />;
}
