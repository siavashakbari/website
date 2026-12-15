import { test } from "node:test";
import assert from "node:assert/strict";
import { sendTelegram, telegramMessageIds } from "../src/lib/telegram-api.server.ts";

process.env.STUDIO_RELAY_ORIGIN = "https://example.supabase.co";
process.env.STUDIO_RELAY_ANON_JWT = "test-jwt";
process.env.STUDIO_RELAY_KEY = "test-relay-key";

test("Telegram API-level rejection is treated as delivery failure even with HTTP 200", async () => {
  const fakeFetch = async () =>
    Response.json({ ok: false, description: "Bad Request: album must contain 2-10 items" });
  await assert.rejects(
    sendTelegram("123", "sendMediaGroup", new FormData(), fakeFetch),
    /Telegram sendMediaGroup failed/,
  );
});

test("a successful single-photo response yields one message ID", async () => {
  let method = "";
  const fakeFetch = async (url, options) => {
    assert.equal(url, "https://example.supabase.co/functions/v1/studio-telegram-relay/sendPhoto");
    assert.equal(options.headers.get("authorization"), "Bearer test-jwt");
    assert.equal(options.headers.get("x-studio-key"), "test-relay-key");
    assert.equal(options.headers.get("x-studio-bot"), "123");
    assert.equal(options.body, form);
    assert.equal(options.redirect, "error");
    method = url.split("/").at(-1);
    return Response.json({ ok: true, result: { message_id: 314 } });
  };
  const form = new FormData();
  form.append("photo", new Blob(["gif"], { type: "image/gif" }), "test.gif");
  const result = await sendTelegram("123", "sendPhoto", form, fakeFetch);
  assert.equal(method, "sendPhoto");
  assert.deepEqual(telegramMessageIds(result), [314]);
});
