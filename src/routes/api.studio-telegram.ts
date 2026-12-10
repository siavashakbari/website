import { createFileRoute } from "@tanstack/react-router";
import {
  receiveProjectManagementTelegram,
  sameSecret,
  webhookSecret,
} from "@/lib/project-management-telegram.server";
import { projectManagementDb } from "@/lib/project-management.server";

export const Route = createFileRoute("/api/studio-telegram")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!sameSecret(webhookSecret(), request.headers.get("x-telegram-bot-api-secret-token"))) {
          return new Response(null, { status: 401 });
        }
        const raw = await request.text();
        if (raw.length > 40_000) return new Response(null, { status: 413 });
        let update;
        try {
          update = JSON.parse(raw);
        } catch {
          return new Response(null, { status: 400 });
        }
        if (!update || typeof update !== "object" || Array.isArray(update))
          return new Response(null, { status: 400 });
        try {
          await receiveProjectManagementTelegram(projectManagementDb(), update);
          return new Response(null, { status: 204 });
        } catch {
          return new Response(null, { status: 503 });
        }
      },
    },
  },
});
