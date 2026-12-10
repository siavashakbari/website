import { createFileRoute } from "@tanstack/react-router";
import { projectManagementHandlers } from "@/lib/project-management-api.server";

export const Route = createFileRoute("/api/project-management")({
  server: { handlers: projectManagementHandlers },
});
