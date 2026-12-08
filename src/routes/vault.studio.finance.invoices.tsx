import { createFileRoute } from "@tanstack/react-router";
import { AdminInvoicesView } from "@/components/vault/InvoiceManager";
export const Route = createFileRoute("/vault/studio/finance/invoices")({
  component: AdminInvoicesView,
});
