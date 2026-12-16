import { createStart, createMiddleware } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import { renderErrorPage } from "./lib/error-page";
import {
  loadRequestPublishedSnapshot,
  withRequestPublishedSnapshot,
  type PublishedSnapshot,
} from "./lib/published-store-server";
import { withRequestLocale } from "./lib/locale-request.server";
import { isNonPublicPath, stripLocale } from "./lib/locale";

const publishedContentMiddleware = createMiddleware().server(async ({ next }) => {
  const request = getRequest();
  const pathname = new URL(request.url).pathname;
  if (pathname === "/Assets-Delivery") return next();
  if (/^\/(?:api\/|(?:robots|llms)\.txt$|vault\/studio(?:\/|$))/.test(pathname)) return next();
  let snapshot: PublishedSnapshot | undefined;
  try {
    snapshot = await loadRequestPublishedSnapshot();
  } catch (error) {
    console.error("Could not load published content for SSR:", error);
  }
  if (!snapshot && !isNonPublicPath(stripLocale(pathname))) {
    return new Response(renderErrorPage(), {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  return withRequestLocale(pathname, () => withRequestPublishedSnapshot(snapshot, () => next()));
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, publishedContentMiddleware],
}));
