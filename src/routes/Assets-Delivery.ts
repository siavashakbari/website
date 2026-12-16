import { createFileRoute } from "@tanstack/react-router";
import { serveDelivery } from "@/lib/delivery-page.server";
export const Route = createFileRoute("/Assets-Delivery")({
  server: {
    handlers: {
      GET: ({ request }) => serveDelivery(request),
      POST: ({ request }) => serveDelivery(request),
    },
  },
});
