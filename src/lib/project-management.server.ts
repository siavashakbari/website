import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { del, get, put } from "@vercel/blob";
import { blobCredentials } from "./blob-credentials.server";
import { readInvoiceArchive } from "./vercel-private-content.server";
import {
  cents,
  decimal,
  localDay,
  priorities,
  taskStatuses,
  type Client,
  type FlowNode,
  type Entry,
  type InboxItem,
  type InvoiceSummary,
  type Project,
  type Settings,
  type ProjectManagementData,
  type Task,
  type TaskRecord,
  type Template,
  type Transaction,
} from "./project-management-model";
import {
  amount,
  choice,
  currency,
  date,
  field,
  projectFields,
  ProjectManagementInputError,
  transactionFields,
  uuid,
  webLink,
} from "./project-management-validation";

export function projectManagementDb() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !secret) throw new Error("Project Management database is not configured.");
  return createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
}

export type ProjectManagementDb = ReturnType<typeof projectManagementDb>;

export function result<T>(response: { data: unknown; error: { code?: string } | null }): T {
  if (response.error) {
    if (response.error.code === "23503" || response.error.code === "23505") {
      throw new ProjectManagementInputError(
        "A related record is missing or this value is already in use.",
      );
    }
    throw new Error("Project Management database request failed.");
  }
  return response.data as T;
}

type Table =
  | "flow_nodes"
  | "projects"
  | "tasks"
  | "clients"
  | "templates"
  | "inbox"
  | "entries"
  | "transactions"
  | "invoice_links"
  | "daily_digests"
  | "activity"
  | "telegram_updates"
  | "telegram_pending";
export const table = (db: ProjectManagementDb, name: Table) => db.from("studio_" + name);
const selections: Partial<Record<Table, string>> = {
  projects: "*,contract_amount:contract_amount::text",
  transactions: "*,amount:amount::text",
};

export async function projectManagementRows<T>(
  db: ProjectManagementDb,
  name: Table,
  project?: string,
) {
  const rows: T[] = [];
  const column = name === "invoice_links" ? "invoice_id" : "id";
  for (let offset = 0; ; offset += 250) {
    let query = table(db, name)
      .select(selections[name] ?? "*")
      .order("created_at", { ascending: false })
      .order(column)
      .range(offset, offset + 249);
    if (project) query = query.eq("project_id", project);
    const page = result<T[]>(await query);
    rows.push(...page);
    if (page.length < 250) return rows;
  }
}

export async function getProject(db: ProjectManagementDb, id: unknown) {
  const project = result<Project | null>(
    await table(db, "projects").select(selections.projects!).eq("id", uuid(id)).maybeSingle(),
  );
  if (!project) throw new ProjectManagementInputError("Project was not found.");
  return project;
}

export async function getSettings(db: ProjectManagementDb) {
  return result<Settings>(
    await db.from("studio_settings").select("timezone,reminder_hour").eq("id", 1).single(),
  );
}

export async function takeRateLimit(db: ProjectManagementDb, scope: string, maxHits: number) {
  return result<boolean>(await db.rpc("studio_take_rate_limit", { scope, max_hits: maxHits }));
}

type InvoiceLink = {
  invoice_id: string;
  project_id: string;
  status: string;
  due_date: string | null;
};

function legacyMoney(value: number) {
  if (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER)
    throw new Error("Legacy invoice amount exceeds safe range.");
  return cents(value.toFixed(2));
}

export async function invoiceSummaries(
  db: ProjectManagementDb,
  transactions: Transaction[],
  today: string,
  detailProjectId?: string,
) {
  const [archive, links] = await Promise.all([
    readInvoiceArchive(),
    projectManagementRows<InvoiceLink>(db, "invoice_links"),
  ]);
  const mapping = new Map(links.map((link) => [link.invoice_id, link]));
  return (archive?.data.invoices ?? []).map((invoice): InvoiceSummary => {
    const link = mapping.get(invoice.id);
    const total = invoice.items.reduce(
      (sum, item) =>
        sum + (legacyMoney(item.rate || 0) * legacyMoney(item.quantity || 0) + 50n) / 100n,
      0n,
    );
    const paid = transactions
      .filter(
        (transaction) =>
          transaction.invoice_id === invoice.id &&
          transaction.currency === invoice.currency &&
          transaction.kind === "income" &&
          transaction.status === "Recorded",
      )
      .reduce(
        (sum, transaction) => sum + cents(transaction.amount),
        legacyMoney(invoice.advancePayment || 0),
      );
    const balance = total > paid ? total - paid : 0n;
    const baseStatus = link?.status || "Draft";
    const status =
      baseStatus === "Cancelled"
        ? baseStatus
        : total > 0n && balance === 0n
          ? "Paid"
          : baseStatus === "Paid"
            ? "Payment record needed"
            : baseStatus !== "Draft" && link?.due_date && link.due_date < today
              ? "Overdue"
              : paid > 0n
                ? "Partially paid"
                : baseStatus;
    return {
      id: invoice.id,
      number: invoice.invoiceNumber,
      client: invoice.clientName,
      currency: invoice.currency,
      total: decimal(total),
      paid: decimal(paid),
      outstanding: decimal(balance),
      status,
      recorded_status: baseStatus,
      project_id: link?.project_id ?? null,
      due_date: link?.due_date ?? null,
      issued: invoice.issueDateGregorian || invoice.issueDateShamsi,
      ...(detailProjectId && link?.project_id === detailProjectId
        ? {
            details: {
              createdAt: invoice.createdAt,
              issueDateShamsi: invoice.issueDateShamsi,
              issueDateGregorian: invoice.issueDateGregorian,
              notes: invoice.notes,
              items: invoice.items,
              advancePayment: invoice.advancePayment,
              bankInfo: invoice.bankInfo,
              includeSignature: invoice.includeSignature,
            },
          }
        : {}),
    };
  });
}

export async function projectTasks(db: ProjectManagementDb, projectId?: string) {
  try {
    const records = await projectManagementRows<TaskRecord>(db, "tasks", projectId);
    const parents = new Map<string, Task>();
    for (const task of records) {
      if (!task.parent_id) parents.set(task.id, { ...task, subtasks: [] });
    }
    for (const task of records) {
      if (task.parent_id) parents.get(task.parent_id)?.subtasks.push(task);
    }
    const tasks = [...parents.values()];
    for (const task of tasks) task.subtasks.sort((a, b) => a.position - b.position);
    return { tasks, taskError: "" };
  } catch {
    return {
      tasks: [],
      taskError:
        "Project Management tasks are unavailable. Check the Project Management database setup.",
    };
  }
}

export async function projectManagementData(
  db: ProjectManagementDb,
  section: string,
  projectId?: string,
  { includeUnlinkedInvoices = false } = {},
): Promise<ProjectManagementData> {
  const [
    projects,
    clients,
    templates,
    settings,
    inbox,
    entries,
    transactions,
    digests,
    activity,
    flow,
  ] = await Promise.all([
    projectManagementRows<Project>(db, "projects"),
    projectManagementRows<Client>(db, "clients"),
    ["clients", "projects", "settings"].includes(section)
      ? projectManagementRows<Template>(db, "templates")
      : [],
    getSettings(db),
    section === "inbox" ? projectManagementRows<InboxItem>(db, "inbox") : [],
    projectId ? projectManagementRows<Entry>(db, "entries", uuid(projectId)) : [],
    section === "overview" || section === "finance" || projectId
      ? projectManagementRows<Transaction>(db, "transactions", projectId)
      : [],
    section === "settings"
      ? projectManagementRows<{ id: string; status: string }>(db, "daily_digests")
      : [],
    projectId
      ? table(db, "activity")
          .select("id,action,created_at")
          .eq("project_id", projectId)
          .order("created_at", { ascending: false })
          .limit(20)
          .then(result<ProjectManagementData["activity"]>)
      : [],
    projectId ? projectManagementRows<FlowNode>(db, "flow_nodes", projectId) : [],
  ]);
  const [invoiceState, taskState] = await Promise.all([
    section === "overview" || section === "finance" || projectId
      ? invoiceSummaries(
          db,
          transactions,
          localDay(settings.timezone),
          section === "projects" ? projectId : undefined,
        )
          .then((invoices) => ({
            invoices: projectId
              ? invoices.filter(
                  (invoice) =>
                    invoice.project_id === projectId ||
                    (includeUnlinkedInvoices && !invoice.project_id),
                )
              : invoices,
            invoiceError: "",
          }))
          .catch(() => ({ invoices: [], invoiceError: "The invoice archive is unavailable." }))
      : { invoices: [], invoiceError: "" },
    ["overview", "tasks"].includes(section) || projectId
      ? projectTasks(db, projectId)
      : { tasks: [], taskError: "" },
  ]);
  return {
    projects,
    clients,
    templates,
    settings,
    inbox,
    entries,
    transactions,
    digests,
    activity,
    flow,
    ...invoiceState,
    ...taskState,
  };
}

export async function taskMutation(
  db: ProjectManagementDb,
  data: Record<string, unknown>,
  action: "create" | "edit" | "status" | "snooze",
  captureId?: string,
) {
  const projectId = uuid(data.project_id);
  if (action === "create") {
    const children = field(data.subtasks, "subtasks", 4000)
      .split("\n")
      .map((name) => name.trim())
      .filter(Boolean)
      .map((name) => field(name, "subtask", 240, true));
    if (children.length > 30) throw new ProjectManagementInputError("Add at most 30 subtasks.");
    const dueDate = date(data.due_date);
    const kind = choice(data.kind ?? "task", ["task", "client_request"], "task type");
    const response = await db.rpc(
      kind === "client_request" ? "studio_create_client_request" : "studio_create_task",
      {
        target_project: projectId,
        task_name: field(data.name, "task name", 240, true),
        task_note: field(data.note, "task description", 8000),
        task_due_date: dueDate,
        task_priority: choice(data.priority, priorities, "priority"),
        task_status: choice(data.status ?? "open", taskStatuses, "task status"),
        child_names: children,
        capture_id: captureId ?? null,
      },
    );
    if (response.error?.message === "studio_task_project_unavailable") {
      throw new ProjectManagementInputError("Choose an existing project that is not archived.");
    }
    if (response.error?.message === "studio_task_capture_processed") {
      throw new ProjectManagementInputError("This capture is already processed.");
    }
    return {
      id: result<string>(response),
      name: String(data.name).trim(),
      project_id: projectId,
      due_date: dueDate,
      kind,
    };
  }

  const taskId = uuid(data.id);
  const patch =
    action === "status"
      ? { status: choice(data.status, taskStatuses, "task status") }
      : action === "snooze"
        ? { due_date: date(data.due_date, true) }
        : {
            name: field(data.name, "task name", 240, true),
            note: field(data.note, "task description", 8000),
            due_date: date(data.due_date),
            priority: choice(data.priority, priorities, "priority"),
            ...(data.status !== undefined
              ? { status: choice(data.status, taskStatuses, "task status") }
              : {}),
          };
  let query = table(db, "tasks").update(patch).eq("id", taskId).eq("project_id", projectId);
  if (action === "snooze") query = query.neq("status", "completed");
  const saved = result<TaskRecord | null>(await query.select().maybeSingle());
  if (!saved)
    throw new ProjectManagementInputError(
      action === "snooze"
        ? "Only an unfinished task in this project can be snoozed."
        : "Task was not found in this project.",
    );
  return saved;
}

export async function validatePayment(
  db: ProjectManagementDb,
  row: ReturnType<typeof transactionFields>,
) {
  const [invoiceLink, archive] = await Promise.all([
    table(db, "invoice_links")
      .select("project_id,status")
      .eq("invoice_id", row.invoice_id)
      .maybeSingle(),
    readInvoiceArchive(),
  ]);
  const link = result<{ project_id: string; status: string } | null>(invoiceLink);
  const invoice = archive?.data.invoices.find((item) => item.id === row.invoice_id);
  if (
    !invoice ||
    !link ||
    link.project_id !== row.project_id ||
    link.status === "Cancelled" ||
    invoice.currency !== row.currency
  ) {
    throw new ProjectManagementInputError(
      "Use an active invoice linked to this project with the same currency.",
    );
  }
}

async function save<T>(db: ProjectManagementDb, name: Table, row: object, id?: unknown) {
  const query = id ? table(db, name).update(row).eq("id", uuid(id)) : table(db, name).insert(row);
  return result<T>(await query.select(selections[name] ?? "*").single());
}

export async function projectManagementWrite(
  db: ProjectManagementDb,
  action: string,
  data: Record<string, unknown>,
) {
  switch (action) {
    case "flow-convert": {
      const converted = await db
        .rpc("studio_entry_to_task", {
          target_project: uuid(data.project_id),
          entry_id: uuid(data.id),
        })
        .single();
      if (converted.error?.message === "studio_note_too_long")
        throw new ProjectManagementInputError(
          "This note exceeds the task description limit of 8,000 characters.",
        );
      if (converted.error?.message === "studio_flow_missing")
        throw new ProjectManagementInputError("This entry was already converted or deleted.");
      return result<TaskRecord>(converted);
    }
    case "flow-create": {
      const project_id = uuid(data.project_id);
      const kind = choice(data.kind, ["task", "client_request", "note", "milestone"], "type");
      const name = field(data.name, "name", 160, true);
      const due_date = date(data.date);
      const description = field(data.description, "description", 8000);
      const response = await db.rpc("studio_add_described_node", {
        target_project: project_id,
        parent_node: field(data.parent_id, "parent", 180) || null,
        node_kind: kind,
        node_name: name,
        node_priority: choice(data.priority, priorities, "priority"),
        node_date: due_date,
        node_description: description,
      });
      if (response.error?.message === "studio_task_project_unavailable")
        throw new ProjectManagementInputError("Reopen the project to add a node.");
      return { id: result<string>(response), project_id, kind, name, due_date };
    }
    case "flow-connect": {
      const connected = await db.rpc("studio_connect_node", {
        target_project: uuid(data.project_id),
        node_id: field(data.id, "node", 180, true),
        parent_node: field(data.parent_id, "parent", 180) || null,
        node_priority: choice(data.priority, priorities, "priority"),
      });
      if (connected.error?.message === "studio_flow_cycle")
        throw new ProjectManagementInputError("Choose a parent outside this branch.");
      if (connected.error?.message === "studio_flow_missing")
        throw new ProjectManagementInputError("This node was removed. Refresh the project.");
      result(connected);
      return { status: "saved" };
    }
    case "project-remove":
    case "client-remove": {
      const id = uuid(data.id);
      const deleted =
        action === "project-remove"
          ? await db.rpc("studio_remove_project", { target_project: id })
          : await db.rpc("studio_remove_client", { target_client: id });
      const paths = result<string[]>(deleted);
      if (paths.length) await del(paths, blobCredentials()).catch(() => undefined);
      return { id };
    }
    case "task-remove":
    case "transaction-remove":
    case "inbox-remove":
    case "template-remove": {
      const names = {
        "task-remove": "tasks",
        "transaction-remove": "transactions",
        "inbox-remove": "inbox",
        "template-remove": "templates",
      } as const;
      const id = uuid(data.id);
      let query = table(db, names[action]).delete().eq("id", id);
      if (action === "task-remove" || action === "transaction-remove")
        query = query.eq("project_id", uuid(data.project_id));
      result(await query);
      return { id };
    }
    case "invoice-unlink": {
      const removed = await table(db, "invoice_links")
        .delete()
        .eq("project_id", uuid(data.project_id))
        .eq("invoice_id", field(data.id, "invoice", 128, true));
      if (removed.error?.code === "23503")
        throw new ProjectManagementInputError(
          "Remove this invoice’s linked transactions before unlinking it.",
        );
      result(removed);
      return { status: "removed" };
    }
    case "client": {
      const email = field(data.email, "email", 254);
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        throw new ProjectManagementInputError("Enter a valid email address.");
      return save<Client>(
        db,
        "clients",
        {
          name: field(data.name, "client", 160, true),
          email,
          notes: field(data.notes, "notes", 8000),
        },
        data.id,
      );
    }
    case "template":
      return save<Template>(
        db,
        "templates",
        {
          name: field(data.name, "template name", 160, true),
          workflow: field(data.workflow, "workflow", 8000, true),
        },
        data.id,
      );
    case "project":
      return save<Project>(db, "projects", projectFields(data), data.id);
    case "project-archive":
      return save<Project>(db, "projects", { status: "Archived" }, uuid(data.id));
    case "inbox":
      return save<InboxItem>(db, "inbox", { body: field(data.body, "capture", 4000, true) });
    case "inbox-done":
      return save<InboxItem>(
        db,
        "inbox",
        { processed_at: new Date().toISOString() },
        uuid(data.id),
      );
    case "inbox-convert": {
      const id = uuid(data.id);
      const kind = choice(data.kind, ["note", "task"], "capture type");
      if (kind === "note") {
        const note = result<string | null>(
          await db.rpc("studio_capture_note", {
            capture_id: id,
            target_project: uuid(data.project_id),
          }),
        );
        if (!note) throw new ProjectManagementInputError("This capture is already processed.");
        return note;
      }
      return taskMutation(
        db,
        {
          project_id: data.project_id,
          name: data.name,
          due_date: data.due_date,
          priority: "medium",
        },
        "create",
        id,
      );
    }
    case "entry":
    case "entry-edit": {
      const projectId = uuid(data.project_id);
      const existing =
        action === "entry-edit"
          ? result<Entry | null>(
              await table(db, "entries")
                .select()
                .eq("id", uuid(data.id))
                .eq("project_id", projectId)
                .maybeSingle(),
            )
          : null;
      if (action === "entry-edit" && !existing)
        throw new ProjectManagementInputError("This entry is no longer in the project.");
      const kind =
        existing?.kind ??
        choice(data.kind, ["note", "milestone", "reference", "time"], "entry type");
      const minutes = kind === "time" ? Number(field(data.minutes, "minutes", 6, true)) : null;
      if (minutes !== null && (!Number.isSafeInteger(minutes) || minutes <= 0 || minutes > 100000))
        throw new ProjectManagementInputError("Enter positive whole minutes.");
      const patch = {
        title: field(data.title, "title", 160, true),
        body: kind === "reference" ? webLink(data.body) : field(data.body, "details", 10000),
        date: date(data.date, kind === "time"),
        minutes,
      };
      if (!existing) return save<Entry>(db, "entries", { project_id: projectId, kind, ...patch });
      return result<Entry>(
        await table(db, "entries")
          .update(patch)
          .eq("id", existing.id)
          .eq("project_id", projectId)
          .select()
          .single(),
      );
    }
    case "board-caption":
      return result(
        await table(db, "entries")
          .update({ title: field(data.title, "caption", 160, true) })
          .eq("kind", "board")
          .eq("id", uuid(data.id))
          .select()
          .single(),
      );
    case "board-order": {
      const position = Number(field(data.position, "position", 5, true));
      if (!Number.isInteger(position) || position < 0 || position > 99999)
        throw new ProjectManagementInputError("Enter a position between 0 and 99999.");
      return result(
        await table(db, "entries")
          .update({ position })
          .eq("kind", "board")
          .eq("id", uuid(data.id))
          .select()
          .single(),
      );
    }
    case "entry-remove": {
      const id = uuid(data.id);
      const entry = result<Entry>(await table(db, "entries").select().eq("id", id).single());
      result(await table(db, "entries").delete().eq("id", id));
      if (entry.asset_path) await del(entry.asset_path, blobCredentials()).catch(() => undefined);
      return { id };
    }
    case "transaction": {
      const row = transactionFields(data);
      if (row.invoice_id) await validatePayment(db, row);
      return save<Transaction>(db, "transactions", row);
    }
    case "transaction-edit": {
      const row = transactionFields(data);
      const id = uuid(data.id);
      const previous = result<Transaction | null>(
        await table(db, "transactions")
          .select(selections.transactions!)
          .eq("id", id)
          .eq("project_id", row.project_id)
          .maybeSingle(),
      );
      if (!previous)
        throw new ProjectManagementInputError("This transaction is no longer in the project.");
      if (
        row.invoice_id &&
        (row.status === "Recorded" ||
          row.invoice_id !== previous.invoice_id ||
          row.currency !== previous.currency)
      )
        await validatePayment(db, row);
      return result<Transaction>(
        await table(db, "transactions")
          .update(row)
          .eq("id", id)
          .eq("project_id", row.project_id)
          .select(selections.transactions!)
          .single(),
      );
    }
    case "transaction-status": {
      const id = uuid(data.id);
      const status = choice(data.status, ["Recorded", "Expected", "Cancelled"], "status");
      const row = result<Transaction>(
        await table(db, "transactions").select(selections.transactions!).eq("id", id).single(),
      );
      if (row.invoice_id && status === "Recorded") await validatePayment(db, { ...row, status });
      return save<Transaction>(db, "transactions", { status }, id);
    }
    case "invoice-attach":
    case "invoice-update":
    case "invoice-link": {
      const id = field(data.invoice_id, "invoice ID", 128, true);
      const archive = await readInvoiceArchive();
      if (!archive?.data.invoices.some((invoice) => invoice.id === id))
        throw new ProjectManagementInputError("Invoice was not found.");
      const row = {
        invoice_id: id,
        project_id: uuid(data.project_id),
        status: choice(
          data.status,
          action === "invoice-update"
            ? ["Draft", "Sent", "Paid", "Cancelled"]
            : ["Draft", "Sent", "Cancelled"],
          "invoice status",
        ),
        due_date: date(data.due_date),
      };
      const links = table(db, "invoice_links");
      if (action === "invoice-update") {
        const updated = result(
          await links
            .update({ status: row.status, due_date: row.due_date })
            .eq("invoice_id", id)
            .eq("project_id", row.project_id)
            .select()
            .maybeSingle(),
        );
        if (!updated)
          throw new ProjectManagementInputError(
            "This invoice is no longer linked to this project.",
          );
        return updated;
      }
      const saved = await (action === "invoice-attach" ? links.insert(row) : links.upsert(row))
        .select()
        .single();
      if (saved.error?.code === "23505" && action === "invoice-attach")
        throw new ProjectManagementInputError("This invoice is already linked to a project.");
      return result(saved);
    }
    case "settings": {
      const timezone = field(data.timezone, "timezone", 96, true);
      try {
        localDay(timezone);
      } catch {
        throw new ProjectManagementInputError("Enter an IANA timezone such as Asia/Tehran.");
      }
      const hour = Number(field(data.reminder_hour, "reminder hour", 2, true));
      if (!Number.isInteger(hour) || hour < 0 || hour > 23)
        throw new ProjectManagementInputError("Enter an hour from 0 to 23.");
      return result(
        await db
          .from("studio_settings")
          .update({ timezone, reminder_hour: hour })
          .eq("id", 1)
          .select()
          .single(),
      );
    }
    case "task-create":
      return taskMutation(db, data, "create");
    case "task-edit":
      return taskMutation(db, data, "edit");
    case "task-status":
      return taskMutation(db, data, "status");
    default:
      throw new ProjectManagementInputError("Unknown Project Management action.");
  }
}

export async function saveProjectManagementAsset(db: ProjectManagementDb, data: FormData) {
  const file = data.get("file");
  if (!(file instanceof File) || !file.size || file.size > 3_000_000)
    throw new ProjectManagementInputError("Choose a file under 3 MB.");
  const kind = choice(data.get("kind"), ["board", "file"], "file type");
  const project = await getProject(db, data.get("project_id"));
  const title = field(data.get("title") || file.name, "caption", 160, true);
  const prefix = Buffer.from(await file.slice(0, 12).arrayBuffer());
  const imageType =
    prefix.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
      ? "image/png"
      : prefix.subarray(0, 3).toString("hex") === "ffd8ff"
        ? "image/jpeg"
        : prefix.subarray(0, 4).toString() === "RIFF" &&
            prefix.subarray(8, 12).toString() === "WEBP"
          ? "image/webp"
          : "";
  if (kind === "board" && !imageType)
    throw new ProjectManagementInputError("Choose a PNG, JPEG, or WebP image.");
  const id = randomUUID();
  const path = "vault/studio/" + project.id + "/" + id;
  const assetType = kind === "board" ? imageType : "application/octet-stream";
  await put(path, file, { access: "private", ...blobCredentials(), contentType: assetType });
  try {
    return result<Entry>(
      await table(db, "entries")
        .insert({
          id,
          project_id: project.id,
          kind,
          title,
          asset_path: path,
          asset_type: assetType,
        })
        .select()
        .single(),
    );
  } catch (error) {
    // A failed response can follow a committed insert. Preserve the Blob if the database cannot confirm absence.
    const check = await table(db, "entries").select("id").eq("id", id).maybeSingle();
    if (!check.error && !check.data) await del(path, blobCredentials()).catch(() => undefined);
    throw error;
  }
}

export async function readProjectManagementAsset(entry: Entry) {
  if (!entry.asset_path) return null;
  const asset = await get(entry.asset_path, { access: "private", ...blobCredentials() });
  return asset?.statusCode === 200 ? asset.stream : null;
}

export async function stagePayment(db: ProjectManagementDb, fields: Record<string, unknown>) {
  const payment = transactionFields({
    ...fields,
    amount: amount(fields.amount, true),
    currency: currency(fields.currency),
    status: "Recorded",
  });
  if (payment.invoice_id) await validatePayment(db, payment);
  const row = result<{ id: string }>(
    await table(db, "telegram_pending").insert({ payload: payment }).select("id").single(),
  );
  return { ...payment, id: row.id };
}
