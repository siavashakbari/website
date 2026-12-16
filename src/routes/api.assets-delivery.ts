import { createFileRoute } from "@tanstack/react-router";
import { requireVaultAdmin } from "@/lib/vault-auth.server";
import { loadDelivery, brands, Invalid, save, file } from "@/lib/delivery-store.server";
const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "private, no-store" } });
async function manage(request: Request) {
  try {
    await requireVaultAdmin(request);
  } catch {
    return json({ error: "Vault sign-in required." }, 401);
  }
  try {
    await loadDelivery();
    const params = new URL(request.url).searchParams;
    if (params.has("file"))
      return (
        (await file(params.get("brand") || "", params.get("file")!)) ||
        json({ error: "Unavailable." }, 404)
      );
    let id = "";
    if (request.method === "POST") {
      const size = Number(request.headers.get("content-length"));
      if (!size || size > 101 * 1024 * 1024)
        return json({ error: "Keep each save below 100 MB." }, 413);
      id = await save(await request.formData());
    }
    return json({ brands: brands(), id });
  } catch (e) {
    if (e instanceof Invalid) return json({ error: e.message }, 400);
    console.error("Delivery storage failure", e instanceof Error ? e.name : "unknown");
    return json({ error: "Could not access the private delivery database." }, 503);
  }
}
export const Route = createFileRoute("/api/assets-delivery")({
  server: {
    handlers: { GET: ({ request }) => manage(request), POST: ({ request }) => manage(request) },
  },
});
