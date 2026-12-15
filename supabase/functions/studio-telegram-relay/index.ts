import { timingSafeEqual } from "node:crypto";

const allowed = new Set([
  "getMe",
  "getWebhookInfo",
  "setWebhook",
  "answerCallbackQuery",
  "sendMessage",
  "sendDocument",
  "sendPhoto",
  "sendMediaGroup",
]);
const fail = (status: number) => Response.json({ ok: false }, { status });

Deno.serve(async (request) => {
  if (request.method !== "POST") return fail(405);
  const expected = Deno.env.get("STUDIO_RELAY_KEY");
  const provided = request.headers.get("x-studio-key") ?? "";
  if (
    !expected ||
    !/^[a-f0-9]{64}$/.test(expected) ||
    !/^[a-f0-9]{64}$/.test(provided) ||
    !timingSafeEqual(new TextEncoder().encode(expected), new TextEncoder().encode(provided))
  )
    return fail(401);

  const method = new URL(request.url).pathname.split("/").pop() ?? "";
  try {
    if (method === "health") {
      const result = await fetch("https://api.telegram.org/", {
        redirect: "manual",
        signal: AbortSignal.timeout(6000),
      });
      await result.body?.cancel();
      return Response.json({
        reachable: result.status < 400,
        status: result.status,
        configured: !!Deno.env.get("STUDIO_RELAY_BOT_TOKEN"),
      });
    }
    if (!allowed.has(method)) return fail(404);
    const token = Deno.env.get("STUDIO_RELAY_BOT_TOKEN");
    if (!token || !/^\d+:[\w-]+$/.test(token)) return fail(503);
    if (request.headers.get("x-studio-bot") !== token.split(":")[0]) return fail(403);
    const type = request.headers.get("content-type") ?? "";
    const json = /^application\/json(?:;|$)/i.test(type);
    if (
      !json &&
      !(
        /^multipart\/form-data;\s*boundary=/i.test(type) &&
        ["sendPhoto", "sendMediaGroup", "sendDocument"].includes(method)
      )
    )
      return fail(415);
    let body: BodyInit | null = request.body;
    if (method === "setWebhook") {
      if (!json) return fail(415);
      const settings = await request.json();
      if (
        settings.url !== "https://www.siavashakbari.ir/api/studio-telegram" ||
        typeof settings.secret_token !== "string" ||
        !/^[a-f0-9]{64}$/.test(settings.secret_token)
      )
        return fail(400);
      body = JSON.stringify({
        url: settings.url,
        secret_token: settings.secret_token,
        allowed_updates: ["message", "callback_query"],
      });
    }
    const reply = await fetch("https://api.telegram.org/bot" + token + "/" + method, {
      method: "POST",
      headers: { "content-type": type },
      body,
      redirect: "error",
      signal: AbortSignal.timeout(40000),
    });
    return new Response(reply.body, {
      status: reply.status,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-store",
      },
    });
  } catch {
    return fail(502);
  }
});
