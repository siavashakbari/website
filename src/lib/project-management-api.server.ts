import { requireVaultAdmin } from "@/lib/vault-auth.server";
import {
  csv,
  projectManagementBackup,
  projectManagementExport,
} from "@/lib/project-management-export.server";
import type { Entry, TaskRecord } from "@/lib/project-management-model";
import {
  readProjectManagementAsset,
  result,
  saveProjectManagementAsset,
  projectManagementData,
  projectManagementDb,
  projectManagementWrite,
  table,
  takeRateLimit,
} from "@/lib/project-management.server";
import {
  connectProjectManagementTelegram,
  notifyProjectManagementTask,
  notifyProjectManagementNote,
  sendProjectManagementDigest,
} from "@/lib/project-management-telegram.server";
import { choice, ProjectManagementInputError, uuid } from "@/lib/project-management-validation";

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
    if (error instanceof ProjectManagementInputError) return json({ error: error.message }, 400);
    return json(
      {
        error:
          "Project Management data is unavailable. Check the database and server configuration.",
      },
      503,
    );
  }
}

type RequestContext = { request: Request };

export const projectManagementHandlers = {
  GET: ({ request }: RequestContext) =>
    authorized(request, async () => {
      const db = projectManagementDb();
      const search = new URL(request.url).searchParams;
      const asset = search.get("asset");
      if (asset) {
        const entry = result<Entry | null>(
          await table(db, "entries").select().eq("id", uuid(asset)).maybeSingle(),
        );
        const body = entry && (await readProjectManagementAsset(entry));
        if (!body) return json({ error: "File not found." }, 404);
        return entry.kind === "board"
          ? new Response(body, {
              headers: {
                ...headers,
                "content-type": entry.asset_type!,
                "content-security-policy": "sandbox; default-src 'none'",
              },
            })
          : file(body, "project-management-file-" + entry.id, "application/octet-stream");
      }
      if (search.has("backup"))
        return file(
          JSON.stringify(await projectManagementBackup(db), null, 2),
          "project-management-backup.json",
          "application/json",
        );
      if (search.has("export")) {
        const project = uuid(search.get("project"));
        const format = choice(search.get("format"), ["html", "pdf"], "export format");
        const mode = choice(search.get("mode"), ["internal", "client"], "export mode");
        const view = choice(search.get("view") ?? "report", ["report", "flow"], "export view");
        const report = await projectManagementExport(db, project, format, mode, view);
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
        const data = await projectManagementData(db, "finance", projectId);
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
        return file(csv(rows), "project-management-" + kind + ".csv", "text/csv; charset=utf-8");
      }
      const section = choice(
        search.get("section") || "overview",
        ["overview", "projects", "tasks", "finance", "clients", "inbox", "settings"],
        "section",
      );
      const project = search.get("project");
      return json(
        await projectManagementData(db, section, project ? uuid(project) : undefined, {
          includeUnlinkedInvoices: section === "projects" && Boolean(project),
        }),
      );
    }),
  POST: ({ request }: RequestContext) =>
    authorized(request, async () => {
      const db = projectManagementDb();
      if (!(await takeRateLimit(db, "studio-writes", 70)))
        return json({ error: "Too many changes. Try again in a minute." }, 429);
      const type = request.headers.get("content-type") || "";
      const length = Number(request.headers.get("content-length"));
      if (type.startsWith("multipart/form-data")) {
        if (length > 3_100_000) return json({ error: "Choose a file under 3 MB." }, 413);
        return json(await saveProjectManagementAsset(db, await request.formData()));
      }
      if (!type.startsWith("application/json")) return json({ error: "Use a JSON request." }, 415);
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
        return json({ error: "Invalid Project Management request." }, 400);
      if (data.action === "telegram-connect")
        return json(await connectProjectManagementTelegram(db));
      if (data.action === "digest-test") return json(await sendProjectManagementDigest(db, true));
      if (data.action === "digest-retry") return json(await sendProjectManagementDigest(db));
      const saved = await projectManagementWrite(db, data.action, data);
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
            await notifyProjectManagementNote(
              db,
              typeof saved === "string" ? saved : task.id,
              uuid(data.project_id),
            );
          else await notifyProjectManagementTask(db, task);
          return json({ ...(isNote ? { kind: "note" } : task), telegramDelivered: true });
        } catch (error) {
          return json({
            ...(isNote ? { kind: "note" } : task),
            telegramDelivered: false,
            telegramMessage:
              error instanceof ProjectManagementInputError
                ? error.message
                : "Check the bot connection in Project Management Settings.",
          });
        }
      }
      return json(saved);
    }),
};
