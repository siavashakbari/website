import { createFileRoute } from "@tanstack/react-router";
import { permitsStudioExport, studioExport } from "@/lib/studio-export.server";
import { studioDb } from "@/lib/studio.server";
import { choice, uuid } from "@/lib/studio-validation";

export const Route = createFileRoute("/api/studio-export")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const query = new URL(request.url).searchParams;
        let project, format;
        try {
          project = uuid(query.get("project"));
          format = choice(query.get("format"), ["pdf", "html"], "export format");
          if (
            !permitsStudioExport(
              project,
              format,
              Number(query.get("expires")),
              query.get("signature") || "",
            )
          ) {
            return new Response(null, { status: 401 });
          }
        } catch {
          return new Response(null, { status: 401 });
        }
        try {
          const report = await studioExport(studioDb(), project, format, "internal");
          const body = new Blob([new Uint8Array(report.bytes)]).stream();
          return new Response(body, {
            headers: {
              "cache-control": "private, no-store",
              "x-robots-tag": "noindex, nofollow",
              "content-type": report.type,
              "content-disposition": 'attachment; filename="' + report.filename + '"',
              "content-security-policy": "sandbox; default-src 'none'",
              "referrer-policy": "no-referrer",
              "x-content-type-options": "nosniff",
            },
          });
        } catch {
          return new Response(null, { status: 503 });
        }
      },
    },
  },
});
