import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/vault/studio/")({
  beforeLoad: () => {
    throw redirect({ to: "/vault/studio/$section", params: { section: "overview" } });
  },
});
