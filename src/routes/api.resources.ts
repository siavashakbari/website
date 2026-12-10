import { createFileRoute } from "@tanstack/react-router";
import { deleteResource, saveResource, searchResources } from "@/lib/resources.server";
import { projectManagementDb } from "@/lib/project-management.server";
import { ProjectManagementInputError } from "@/lib/project-management-validation";
import { requireVaultAdmin } from "@/lib/vault-auth.server";

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "private, no-store" } });

async function handle(request: Request) {
  try {
    await requireVaultAdmin(request);
  } catch {
    return json({ error: "Vault administrator access required." }, 401);
  }
  try {
    const db = projectManagementDb();
    const params = new URL(request.url).searchParams;
    if (request.method === "GET") {
      const offset = Number(params.get("offset") ?? 0);
      if (!Number.isSafeInteger(offset) || offset < 0 || offset > 2147483647)
        return json({ error: "Invalid results page." }, 400);
      return json(await searchResources(db, params.get("q"), offset, 24));
    }
    const id = request.method === "POST" ? null : params.get("id");
    if (request.method === "DELETE" && id) {
      await deleteResource(db, id);
      return json({ deleted: true });
    }
    if (request.method === "DELETE" || (request.method === "PATCH" && !id))
      return json({ error: "Resource ID required." }, 400);
    const raw = await request.text();
    if (raw.length > 100000) return json({ error: "Request is too large." }, 413);
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data))
      return json({ error: "Invalid resource." }, 400);
    const saved = await saveResource(db, data as Record<string, unknown>, id ?? undefined);
    return saved ? json(saved, id ? 200 : 201) : json({ error: "Resource was removed." }, 404);
  } catch (error) {
    if (error instanceof SyntaxError) return json({ error: "Invalid JSON." }, 400);
    if (error instanceof ProjectManagementInputError) return json({ error: error.message }, 400);
    return json({ error: "Resources are unavailable. Try again shortly." }, 503);
  }
}

export const Route = createFileRoute("/api/resources")({
  server: {
    handlers: {
      GET: ({ request }) => handle(request),
      POST: ({ request }) => handle(request),
      PATCH: ({ request }) => handle(request),
      DELETE: ({ request }) => handle(request),
    },
  },
});
