import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/vault/studio")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: location.href.replace(/^\/vault\/studio(?=\/|\?|#|$)/, "/vault/project-management"),
    });
  },
});
