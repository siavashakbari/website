import { createFileRoute } from "@tanstack/react-router";
import { StudioWorkspace } from "@/components/vault/StudioWorkspace";

export const Route = createFileRoute("/vault/studio/projects/$projectId")({
  component: StudioProject,
});

function StudioProject() {
  const { projectId } = Route.useParams();
  return <StudioWorkspace key={projectId} section="projects" projectId={projectId} />;
}
