import { createFileRoute } from "@tanstack/react-router";
import { videoReadRange } from "@/lib/video-range";
import { readObject } from "@/lib/storage.server";

export const Route = createFileRoute("/api/blob-media")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const pathname = new URL(request.url).searchParams.get("pathname") || "";
        if (!/^(?:blog-)?(?:images|videos)\/[a-zA-Z0-9._-]+$/.test(pathname)) {
          return new Response("Not found", { status: 404 });
        }
        const video = /^(?:blog-)?videos\//.test(pathname);
        const range = video ? request.headers.get("range") : null;
        if (range && !/^bytes=(?:\d+-\d*|-\d+)$/.test(range)) {
          return new Response(null, { status: 416 });
        }
        try {
          const result = await readObject(pathname, videoReadRange(range), request.signal);
          if (!result || !result.type.startsWith(video ? "video/" : "image/")) {
            await result?.body.cancel();
            return new Response("Not found", { status: 404 });
          }
          const headers = new Headers({
            "content-type": result.type,
            "cache-control": pathname.startsWith("blog-")
              ? "no-store"
              : video
                ? "public, max-age=0, s-maxage=86400"
                : "public, max-age=31536000, s-maxage=86400, immutable",
            "x-content-type-options": "nosniff",
            "content-security-policy": "sandbox; default-src 'none'; style-src 'unsafe-inline'",
            etag: result.etag,
          });
          if (video) headers.set("accept-ranges", "bytes");
          if (result.length !== undefined) headers.set("content-length", String(result.length));
          if (result.range) headers.set("content-range", result.range);
          return new Response(result.body, {
            status: headers.has("content-range") ? 206 : 200,
            headers,
          });
        } catch (error) {
          if (range && error instanceof Error && error.name === "InvalidRange") {
            return new Response(null, { status: 416 });
          }
          if (!request.signal.aborted) console.error("Media read failed:", error);
          return new Response("Media unavailable", { status: 503 });
        }
      },
    },
  },
});
