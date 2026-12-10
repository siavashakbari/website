import { createFileRoute } from "@tanstack/react-router";
import { sameSecret, sendProjectManagementDigest } from "@/lib/project-management-telegram.server";
import { projectManagementDb } from "@/lib/project-management.server";

export const Route = createFileRoute("/api/studio-digest")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (
          !sameSecret(
            process.env.CRON_SECRET,
            request.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1] ?? null,
          )
        ) {
          return new Response(null, { status: 401 });
        }
        try {
          return Response.json(await sendProjectManagementDigest(projectManagementDb()), {
            headers: { "cache-control": "no-store" },
          });
        } catch {
          return new Response(null, { status: 503 });
        }
      },
    },
  },
});
