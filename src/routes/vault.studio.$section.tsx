import { createFileRoute, notFound } from "@tanstack/react-router";
import { StudioWorkspace } from "@/components/vault/StudioWorkspace";
import { studioSections } from "@/lib/studio-model";

export const Route = createFileRoute("/vault/studio/$section")({
  beforeLoad: ({ params }) => {
    if (!studioSections.some(([key]) => key === params.section)) throw notFound();
  },
  component: StudioSection,
});

function StudioSection() {
  const { section } = Route.useParams();
  return <StudioWorkspace key={section} section={section} />;
}
