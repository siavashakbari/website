import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/vault/project-management/")({
  beforeLoad: () => {
    throw redirect({ to: "/vault/project-management/$section", params: { section: "clients" } });
  },
});
