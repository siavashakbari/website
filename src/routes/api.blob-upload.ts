import { createFileRoute } from "@tanstack/react-router";
import { uploadMedia } from "@/lib/storage.server";
import { requireVaultAdmin } from "@/lib/vault-auth.server";

export const Route = createFileRoute("/api/blob-upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          await requireVaultAdmin(request);
        } catch {
          return Response.json({ error: "Vault sign-in required." }, { status: 401 });
        }
        try {
          return await uploadMedia(request);
        } catch (error) {
          console.error(
            "Could not upload media:",
            error instanceof Error ? error.message : "Unknown error",
          );
          return Response.json({ error: "Could not upload media." }, { status: 503 });
        }
      },
    },
  },
});
