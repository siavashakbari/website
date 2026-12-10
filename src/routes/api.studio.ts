import { createFileRoute } from "@tanstack/react-router";
import { requireVaultAdmin } from "@/lib/vault-auth.server";
import { csv, studioBackup, studioExport } from "@/lib/studio-export.server";
import type { Entry, TaskRecord } from "@/lib/studio-model";
import {
  readStudioAsset,
  result,
  saveStudioAsset,
  studioData,
  studioDb,
  studioWrite,
  table,
  takeRateLimit,
} from "@/lib/studio.server";
import {
  connectStudioTelegram,
  notifyStudioTask,
  notifyStudioNote,
  sendStudioDigest,
} from "@/lib/studio-telegram.server";
import { choice, StudioInputError, uuid } from "@/lib/studio-validation";

const headers = {
  "cache-control": "private, no-store",
  "x-robots-tag": "noindex, nofollow",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
};
const json = (data: unknown, status = 200) => Response.json(data, { status, headers });

function file(body: BodyInit, filename: string, type: string) {
  return new Response(body, {
    headers: {
      ...headers,
      "content-type": type,
      "content-disposition": 'attachment; filename="' + filename + '"',
      "content-security-policy": "sandbox; default-src 'none'",
    },
  });
}

async function authorized(request: Request, handle: () => Promise<Response>) {
  try {
    await requireVaultAdmin(request);
  } catch {
    return json({ error: "Vault administrator access required." }, 401);
  }
  try {
    return await handle();
  } catch (error) {
    if (error instanceof StudioInputError) return json({ error: error.message }, 400);
    return json(
      { error: "Studio data is unavailable. Check the database and server configuration." },
      503,
    );
  }
}

export const Route = createFileRoute("/api/studio")({
  server: {
    handlers: {
      GET: ({ request }) =>
        authorized(request, async () => {
          const db = studioDb();
          const search = new URL(request.url).searchParams;
          const asset = search.get("asset");
          if (asset) {
            const entry = result<Entry | null>(
              await table(db, "entries").select().eq("id", uuid(asset)).maybeSingle(),
            );
            const body = entry && (await readStudioAsset(entry));
            if (!body) return json({ error: "File not found." }, 404);
            return entry.kind === "board"
              ? new Response(body, {
                  headers: {
                    ...headers,
                    "content-type": entry.asset_type!,
                    "content-security-policy": "sandbox; default-src 'none'",
                  },
                })
              : file(body, "studio-file-" + entry.id, "application/octet-stream");
          }
          if (search.has("backup"))
            return file(
              JSON.stringify(await studioBackup(db), null, 2),
              "studio-backup.json",
              "application/json",
            );
          if (search.has("export")) {
            const project = uuid(search.get("project"));
            const format = choice(search.get("format"), ["html", "pdf"], "export format");
            const mode = choice(search.get("mode"), ["internal", "client"], "export mode");
            const view = choice(search.get("view") ?? "report", ["report", "flow"], "export view");
            const report = await studioExport(db, project, format, mode, view);
            return file(
              new Blob([new Uint8Array(report.bytes)]).stream(),
              report.filename,
              report.type,
            );
          }
          if (search.has("csv")) {
            const kind = choice(search.get("csv"), ["invoices", "transactions"], "CSV report");
            const project = search.get("project");
            const projectId = project ? uuid(project) : undefined;
            const data = await studioData(db, "finance", projectId);
            if (kind === "invoices" && data.invoiceError)
              return json({ error: data.invoiceError }, 503);
            const rows =
              kind === "invoices"
                ? [
                    [
                      "ID",
                      "Number",
                      "Client",
                      "Currency",
                      "Total",
                      "Paid",
                      "Outstanding",
                      "Project",
                      "Status",
                      "Issued",
                      "Due",
                    ],
                    ...data.invoices.map((item) => [
                      item.id,
                      item.number,
                      item.client,
                      item.currency,
                      item.total,
                      item.paid,
                      item.outstanding,
                      item.project_id ?? "",
                      item.status,
                      item.issued,
                      item.due_date ?? "",
                    ]),
                  ]
                : [
                    [
                      "ID",
                      "Project",
                      "Invoice",
                      "Type",
                      "Amount",
                      "Currency",
                      "Date",
                      "Expected",
                      "Status",
                      "Category",
                      "Description",
                    ],
                    ...data.transactions.map((item) => [
                      item.id,
                      item.project_id,
                      item.invoice_id ?? "",
                      item.kind,
                      item.amount,
                      item.currency,
                      item.date,
                      item.expected_date ?? "",
                      item.status,
                      item.category,
                      item.description,
                    ]),
                  ];
            return file(csv(rows), "studio-" + kind + ".csv", "text/csv; charset=utf-8");
          }
          const section = choice(
            search.get("section") || "overview",
            ["overview", "projects", "tasks", "finance", "clients", "inbox", "settings"],
            "section",
          );
          const project = search.get("project");
          return json(
            await studioData(db, section, project ? uuid(project) : undefined, {
              includeUnlinkedInvoices: section === "projects" && Boolean(project),
            }),
          );
        }),
      POST: ({ request }) =>
        authorized(request, async () => {
          const db = studioDb();
          if (!(await takeRateLimit(db, "studio-writes", 70)))
            return json({ error: "Too many changes. Try again in a minute." }, 429);
          const type = request.headers.get("content-type") || "";
          const length = Number(request.headers.get("content-length"));
          if (type.startsWith("multipart/form-data")) {
            if (length > 3_100_000) return json({ error: "Choose a file under 3 MB." }, 413);
            return json(await saveStudioAsset(db, await request.formData()));
          }
          if (!type.startsWith("application/json"))
            return json({ error: "Use a JSON request." }, 415);
          if (length > 100_000) return json({ error: "Request is too large." }, 413);
          const raw = await request.text();
          if (raw.length > 100_000) return json({ error: "Request is too large." }, 413);
          let data;
          try {
            data = JSON.parse(raw);
          } catch {
            return json({ error: "Invalid JSON." }, 400);
          }
          if (!data || typeof data !== "object" || Array.isArray(data))
            return json({ error: "Invalid Studio request." }, 400);
          if (data.action === "telegram-connect") return json(await connectStudioTelegram(db));
          if (data.action === "digest-test") return json(await sendStudioDigest(db, true));
          if (data.action === "digest-retry") return json(await sendStudioDigest(db));
          const saved = await studioWrite(db, data.action, data);
          const isNote =
            data.kind === "note" && ["inbox-convert", "entry", "flow-create"].includes(data.action);
          if (
            isNote ||
            data.action === "task-create" ||
            data.action === "flow-convert" ||
            (data.action === "flow-create" && ["task", "client_request"].includes(data.kind)) ||
            (data.action === "inbox-convert" && data.kind === "task")
          ) {
            const task = saved as TaskRecord;
            try {
              if (isNote)
                await notifyStudioNote(
                  db,
                  typeof saved === "string" ? saved : task.id,
                  uuid(data.project_id),
                );
              else await notifyStudioTask(db, task);
              return json({ ...(isNote ? { kind: "note" } : task), telegramDelivered: true });
            } catch (error) {
              return json({
                ...(isNote ? { kind: "note" } : task),
                telegramDelivered: false,
                telegramMessage:
                  error instanceof StudioInputError
                    ? error.message
                    : "Check the bot connection in Studio Settings.",
              });
            }
          }
          return json(saved);
        }),
    },
  },
});
