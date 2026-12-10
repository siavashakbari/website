import { createFileRoute } from "@tanstack/react-router";
import { AdminInvoicesView } from "@/components/vault/InvoiceManager";
export const Route = createFileRoute("/vault/project-management/finance/invoices")({
  validateSearch: (search: Record<string, unknown>): { invoice?: string; project?: string } => ({
    invoice: typeof search.invoice === "string" ? search.invoice : undefined,
    project: typeof search.project === "string" ? search.project : undefined,
  }),
  component: InvoiceRoute,
});

function InvoiceRoute() {
  const { invoice, project } = Route.useSearch();
  return <AdminInvoicesView key={invoice} invoiceId={invoice} projectId={project} />;
}
