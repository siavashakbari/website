import { createFileRoute } from "@tanstack/react-router";
import { sameSecret, sendStudioDigest } from "@/lib/studio-telegram.server";
import { studioDb } from "@/lib/studio.server";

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
          return Response.json(await sendStudioDigest(studioDb()), {
            headers: { "cache-control": "no-store" },
          });
        } catch {
          return new Response(null, { status: 503 });
        }
      },
    },
  },
});
