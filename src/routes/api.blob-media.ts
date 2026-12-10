import { createFileRoute } from "@tanstack/react-router";
import { get } from "@vercel/blob";
import { blobCredentials } from "@/lib/blob-credentials.server";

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
          const result = await get(pathname, {
            access: "private",
            ...blobCredentials(request),
            useCache: true,
            abortSignal: request.signal,
            ...(range ? { headers: { range } } : {}),
          });
          if (
            !result ||
            result.statusCode !== 200 ||
            !result.blob.contentType.startsWith(video ? "video/" : "image/")
          ) {
            await result?.stream?.cancel();
            return new Response("Not found", { status: 404 });
          }
          const headers = new Headers({
            "content-type": result.blob.contentType,
            "cache-control": pathname.startsWith("blog-")
              ? "no-store"
              : video
                ? "public, max-age=0, s-maxage=86400"
                : "public, max-age=31536000, s-maxage=86400, immutable",
            "x-content-type-options": "nosniff",
            "content-security-policy": "sandbox; default-src 'none'; style-src 'unsafe-inline'",
            etag: result.blob.etag,
          });
          if (video) {
            for (const name of ["accept-ranges", "content-range", "content-length"]) {
              const value = result.headers.get(name);
              if (value) headers.set(name, value);
            }
          }
          return new Response(result.stream, {
            status: headers.has("content-range") ? 206 : 200,
            headers,
          });
        } catch (error) {
          if (
            range &&
            error instanceof Error &&
            error.message.includes("Failed to fetch blob: 416")
          ) {
            return new Response(null, { status: 416 });
          }
          if (!request.signal.aborted) console.error("Vercel media read failed:", error);
          return new Response("Media unavailable", { status: 503 });
        }
      },
    },
  },
});
