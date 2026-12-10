import { createFileRoute } from "@tanstack/react-router";
import { projectManagementHandlers } from "@/lib/project-management-api.server";

export const Route = createFileRoute("/api/studio")({
  server: { handlers: projectManagementHandlers },
});
