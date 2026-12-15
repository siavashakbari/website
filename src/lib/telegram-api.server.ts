export interface TelegramMessageRef {
  message_id: number;
}

type TelegramResult = TelegramMessageRef | TelegramMessageRef[];

export async function telegramRequest(
  botId: string,
  method: string,
  payload: Record<string, unknown> | FormData,
  fetcher: typeof fetch = fetch,
  timeoutMs = 10000,
) {
  const origin = process.env.STUDIO_RELAY_ORIGIN;
  const jwt = process.env.STUDIO_RELAY_ANON_JWT;
  const key = process.env.STUDIO_RELAY_KEY;
  if (
    !origin ||
    !/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(origin) ||
    !jwt ||
    !key ||
    !/^\d+$/.test(botId)
  )
    throw new Error("Telegram relay is not configured.");
  const headers = new Headers({
    authorization: "Bearer " + jwt,
    "x-studio-key": key,
    "x-studio-bot": botId,
  });
  if (!(payload instanceof FormData)) headers.set("content-type", "application/json");
  return fetcher(origin + "/functions/v1/studio-telegram-relay/" + method, {
    method: "POST",
    headers,
    body: payload instanceof FormData ? payload : JSON.stringify(payload),
    signal: AbortSignal.timeout(timeoutMs),
    redirect: "error",
  });
}

/** Telegram returns HTTP 200 for some API-level failures, so both layers must be checked. */
export async function sendTelegram<T extends TelegramResult>(
  botId: string,
  method: "sendMessage" | "sendPhoto" | "sendMediaGroup" | "sendDocument",
  payload: Record<string, unknown> | FormData,
  fetcher: typeof fetch = fetch,
  timeoutMs = 45_000,
): Promise<T> {
  const response = await telegramRequest(botId, method, payload, fetcher, timeoutMs);
  let body: { ok?: boolean; result?: T; description?: string };
  try {
    body = await response.json();
  } catch {
    throw new Error(`Telegram ${method} returned an invalid response (${response.status}).`);
  }
  if (!response.ok || !body.ok || !body.result) {
    throw new Error(
      `Telegram ${method} failed (${response.status}): ${body.description || "unknown error"}`,
    );
  }
  return body.result;
}

export function telegramMessageIds(result: TelegramResult): number[] {
  const messages = Array.isArray(result) ? result : [result];
  const ids = messages.map((message) => message.message_id);
  if (ids.some((id) => !Number.isSafeInteger(id) || id <= 0)) {
    throw new Error("Telegram did not return valid message IDs.");
  }
  return ids;
}
