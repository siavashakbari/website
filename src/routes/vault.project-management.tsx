import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/vault/project-management")({
  component: Outlet,
  head: () => ({ meta: [{ title: "Project Management | Vault" }] }),
});
