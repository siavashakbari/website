import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { DEFAULT_LOCALE, isNonPublicPath, localeFromPath, withLocale } from "./lib/locale";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const requestedUrl = new URL(request.url);
      if (!isNonPublicPath(requestedUrl.pathname) && !localeFromPath(requestedUrl.pathname)) {
        if (/^\/(?:far|fr|ar|de|es|it|ru|zh|tr)(?:\/|$)/i.test(requestedUrl.pathname)) {
          return new Response("Unknown language", { status: 404 });
        }
        requestedUrl.pathname = withLocale(requestedUrl.pathname, DEFAULT_LOCALE);
        return Response.redirect(requestedUrl, 308);
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      if (!normalized.headers.get("content-type")?.includes("text/html")) return normalized;
      const headers = new Headers(normalized.headers);
      if (
        normalized.status === 404 ||
        /^\/(?:en\/|fa\/)?(?:vault|admin)(?:\/|$)/.test(requestedUrl.pathname)
      ) {
        headers.set("x-robots-tag", "noindex");
      }
      headers.set("cache-control", "no-store, max-age=0");
      return new Response(normalized.body, {
        status: normalized.status,
        statusText: normalized.statusText,
        headers,
      });
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
