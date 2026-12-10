import { createFileRoute } from "@tanstack/react-router";
import {
  permitsProjectManagementExport,
  projectManagementExport,
} from "@/lib/project-management-export.server";
import { projectManagementDb } from "@/lib/project-management.server";
import { choice, uuid } from "@/lib/project-management-validation";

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
            !permitsProjectManagementExport(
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
          const report = await projectManagementExport(
            projectManagementDb(),
            project,
            format,
            "internal",
          );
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
