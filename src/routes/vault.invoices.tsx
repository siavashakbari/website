import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/vault/invoices")({
  beforeLoad: () => { throw redirect({ to: "/vault/studio/finance/invoices" }); },
});
