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
  type Client,
  type Entry,
  type InboxItem,
  type InvoiceSummary,
  type Project,
  type Settings,
  type StudioData,
  type Template,
  type Transaction,
} from "./studio-model";
import {
  amount,
  choice,
  currency,
  date,
  field,
  projectFields,
  StudioInputError,
  transactionFields,
  uuid,
  webLink,
} from "./studio-validation";
import {
  completeTududiTask,
  normalizeTask,
  tududi,
  TududiError,
  tududiTasks,
} from "./tududi.server";

export function studioDb() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !secret) throw new Error("Studio database is not configured.");
  return createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
}

export type StudioDb = ReturnType<typeof studioDb>;

export function result<T>(response: { data: unknown; error: { code?: string } | null }): T {
  if (response.error) {
    if (response.error.code === "23503" || response.error.code === "23505") {
      throw new StudioInputError("A related record is missing or this value is already in use.");
    }
    throw new Error("Studio database request failed.");
  }
  return response.data as T;
}

type Table =
  | "projects"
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
export const table = (db: StudioDb, name: Table) => db.from("studio_" + name);
const selections: Partial<Record<Table, string>> = {
  projects: "*,contract_amount:contract_amount::text",
  transactions: "*,amount:amount::text",
};

export async function studioRows<T>(db: StudioDb, name: Table, project?: string) {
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

export async function getProject(db: StudioDb, id: unknown) {
  const project = result<Project | null>(
    await table(db, "projects").select(selections.projects!).eq("id", uuid(id)).maybeSingle(),
  );
  if (!project) throw new StudioInputError("Project was not found.");
  return project;
}

export async function getSettings(db: StudioDb) {
  return result<Settings>(
    await db.from("studio_settings").select("timezone,reminder_hour").eq("id", 1).single(),
  );
}

export async function takeRateLimit(db: StudioDb, scope: string, maxHits: number) {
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

export async function invoiceSummaries(db: StudioDb, transactions: Transaction[], today: string) {
  const [archive, links] = await Promise.all([
    readInvoiceArchive(),
    studioRows<InvoiceLink>(db, "invoice_links"),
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
    };
  });
}

export async function projectTasks(projects: Project[]) {
  const ids = projects.flatMap((project) =>
    project.tududi_project_id ? [project.tududi_project_id] : [],
  );
  if (!ids.length && (!process.env.TUDUDI_API_TOKEN || !process.env.TUDUDI_URL)) {
    return { tasks: [], taskError: "Tududi is not configured." };
  }
  try {
    return { tasks: await tududiTasks(ids), taskError: "" };
  } catch (error) {
    if (!(error instanceof TududiError)) throw error;
    return { tasks: [], taskError: error.message };
  }
}

export async function studioData(
  db: StudioDb,
  section: string,
  projectId?: string,
): Promise<StudioData> {
  const [projects, clients, templates, settings, inbox, entries, transactions, digests, activity] =
    await Promise.all([
      studioRows<Project>(db, "projects"),
      studioRows<Client>(db, "clients"),
      section === "projects" || section === "settings" ? studioRows<Template>(db, "templates") : [],
      getSettings(db),
      section === "inbox" ? studioRows<InboxItem>(db, "inbox") : [],
      projectId ? studioRows<Entry>(db, "entries", uuid(projectId)) : [],
      ["overview", "finance", "projects"].includes(section)
        ? studioRows<Transaction>(db, "transactions", projectId)
        : [],
      section === "settings" ? studioRows<{ id: string; status: string }>(db, "daily_digests") : [],
      projectId
        ? table(db, "activity")
            .select("id,action,created_at")
            .eq("project_id", projectId)
            .order("created_at", { ascending: false })
            .limit(20)
            .then(result<StudioData["activity"]>)
        : [],
    ]);
  const [invoiceState, taskState] = await Promise.all([
    ["overview", "finance", "projects"].includes(section)
      ? invoiceSummaries(db, transactions, localDay(settings.timezone))
          .then((invoices) => ({
            invoices: projectId
              ? invoices.filter((invoice) => invoice.project_id === projectId)
              : invoices,
            invoiceError: "",
          }))
          .catch(() => ({ invoices: [], invoiceError: "The invoice archive is unavailable." }))
      : { invoices: [], invoiceError: "" },
    ["overview", "tasks"].includes(section) || projectId
      ? projectTasks(projectId ? projects.filter((project) => project.id === projectId) : projects)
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
    ...invoiceState,
    ...taskState,
  };
}

async function linkTududi(db: StudioDb, project: Project) {
  if (project.tududi_project_id) return project;
  if (!process.env.TUDUDI_URL || !process.env.TUDUDI_API_TOKEN)
    throw new TududiError("Tududi is not configured.");
  const claim = randomUUID();
  const accepted = result<Project | null>(
    await table(db, "projects")
      .update({ tududi_link_claim: claim })
      .eq("id", project.id)
      .is("tududi_project_id", null)
      .is("tududi_link_claim", null)
      .select()
      .maybeSingle(),
  );
  if (!accepted)
    throw new StudioInputError("A task link is already being processed. Refresh the project.");
  try {
    const marker = "Studio project: " + project.id;
    const known = await tududi("/projects?status=all");
    if (!Array.isArray(known)) throw new TududiError("Tududi returned an unexpected project list.");
    const matches = known.filter((item) => item?.description === marker);
    if (matches.length > 1)
      throw new TududiError("More than one Tududi project uses this Studio ID.");
    const remote =
      matches[0] ?? (await tududi("/project", "POST", { name: project.name, description: marker }));
    if (!Number.isSafeInteger(remote?.id) || remote.id <= 0)
      throw new TududiError("Tududi did not return a project ID.");
    return result<Project>(
      await table(db, "projects")
        .update({ tududi_project_id: remote.id, tududi_link_claim: null })
        .eq("id", project.id)
        .eq("tududi_link_claim", claim)
        .select(selections.projects!)
        .single(),
    );
  } finally {
    await table(db, "projects")
      .update({ tududi_link_claim: null })
      .eq("id", project.id)
      .eq("tududi_link_claim", claim);
  }
}

export async function taskMutation(
  db: StudioDb,
  data: Record<string, unknown>,
  action: "create" | "edit" | "done" | "snooze",
) {
  const project = await getProject(db, data.project_id);
  if (!project.tududi_project_id) throw new StudioInputError("Link this project to Tududi first.");
  if (action === "create" && project.status === "Archived")
    throw new StudioInputError("Reopen this project before adding tasks.");
  const remoteId = project.tududi_project_id;
  const uid = action === "create" ? "" : field(data.uid, "task ID", 100, true);
  const path = uid ? "/task/" + encodeURIComponent(uid) : "/task";
  if (uid) {
    const task = normalizeTask(await tududi(path));
    if (task.project_id !== remoteId)
      throw new StudioInputError("Task does not belong to this project.");
    if (action === "done") {
      const completed = await completeTududiTask(task);
      result(
        await table(db, "activity").insert({
          action: "task:done",
          object_id: completed.uid,
          project_id: project.id,
        }),
      );
      return completed;
    }
  }
  const body =
    action === "snooze"
      ? { due_date: date(data.due_date, true) }
      : {
          name: field(data.name, "task name", 240, true),
          note: field(data.note, "task description", 8000),
          priority: choice(data.priority, priorities, "priority"),
          due_date: date(data.due_date),
          project_id: remoteId,
          ...(action === "create"
            ? {
                subtasks: field(data.subtasks, "subtasks", 4000)
                  .split("\n")
                  .map((name) => name.trim())
                  .filter(Boolean)
                  .map((name) => ({ name: field(name, "subtask", 240, true) })),
              }
            : {}),
        };
  const saved = normalizeTask(await tududi(path, uid ? "PATCH" : "POST", body));
  result(
    await table(db, "activity").insert({
      action: "task:" + action,
      object_id: saved.uid,
      project_id: project.id,
    }),
  );
  return saved;
}

export async function validatePayment(db: StudioDb, row: ReturnType<typeof transactionFields>) {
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
    throw new StudioInputError(
      "Use an active invoice linked to this project with the same currency.",
    );
  }
}

async function save<T>(db: StudioDb, name: Table, row: object, id?: unknown) {
  const query = id ? table(db, name).update(row).eq("id", uuid(id)) : table(db, name).insert(row);
  return result<T>(await query.select(selections[name] ?? "*").single());
}

export async function studioWrite(db: StudioDb, action: string, data: Record<string, unknown>) {
  switch (action) {
    case "client": {
      const email = field(data.email, "email", 254);
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        throw new StudioInputError("Enter a valid email address.");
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
    case "project": {
      const project = await save<Project>(db, "projects", projectFields(data), data.id);
      if (!data.id && process.env.TUDUDI_URL && process.env.TUDUDI_API_TOKEN) {
        try {
          return await linkTududi(db, project);
        } catch {
          return project;
        }
      }
      return project;
    }
    case "project-link":
      return linkTududi(db, await getProject(db, data.id));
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
      const source = result<InboxItem | null>(
        await table(db, "inbox").select().eq("id", id).is("processed_at", null).maybeSingle(),
      );
      if (!source) throw new StudioInputError("This capture is already processed.");
      if (data.kind === "note") {
        return result(
          await db.rpc("studio_capture_note", {
            capture_id: id,
            target_project: uuid(data.project_id),
          }),
        );
      }
      await taskMutation(
        db,
        {
          project_id: data.project_id,
          name: field(data.name, "task name", 240, true),
          note: source.body,
          due_date: data.due_date,
          priority: "medium",
        },
        "create",
      );
      return save(db, "inbox", { processed_at: new Date().toISOString() }, id);
    }
    case "entry": {
      const kind = choice(data.kind, ["note", "milestone", "reference", "time"], "entry type");
      const minutes = kind === "time" ? Number(field(data.minutes, "minutes", 6, true)) : null;
      if (minutes !== null && (!Number.isSafeInteger(minutes) || minutes <= 0 || minutes > 100000))
        throw new StudioInputError("Enter positive whole minutes.");
      return save<Entry>(db, "entries", {
        project_id: uuid(data.project_id),
        kind,
        title: field(data.title, "title", 160, true),
        body: kind === "reference" ? webLink(data.body) : field(data.body, "details", 10000),
        date: date(data.date, kind === "time"),
        minutes,
      });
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
        throw new StudioInputError("Enter a position between 0 and 99999.");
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
    case "transaction-status": {
      const id = uuid(data.id);
      const status = choice(data.status, ["Recorded", "Expected", "Cancelled"], "status");
      const row = result<Transaction>(
        await table(db, "transactions").select(selections.transactions!).eq("id", id).single(),
      );
      if (row.invoice_id && status === "Recorded") await validatePayment(db, { ...row, status });
      return save<Transaction>(db, "transactions", { status }, id);
    }
    case "invoice-link": {
      const id = field(data.invoice_id, "invoice ID", 128, true);
      const archive = await readInvoiceArchive();
      if (!archive?.data.invoices.some((invoice) => invoice.id === id))
        throw new StudioInputError("Invoice was not found.");
      return result(
        await table(db, "invoice_links")
          .upsert({
            invoice_id: id,
            project_id: uuid(data.project_id),
            status: choice(data.status, ["Draft", "Sent", "Cancelled"], "invoice status"),
            due_date: date(data.due_date),
          })
          .select()
          .single(),
      );
    }
    case "settings": {
      const timezone = field(data.timezone, "timezone", 96, true);
      try {
        localDay(timezone);
      } catch {
        throw new StudioInputError("Enter an IANA timezone such as Asia/Tehran.");
      }
      const hour = Number(field(data.reminder_hour, "reminder hour", 2, true));
      if (!Number.isInteger(hour) || hour < 0 || hour > 23)
        throw new StudioInputError("Enter an hour from 0 to 23.");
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
    case "task-done":
      return taskMutation(db, data, "done");
    default:
      throw new StudioInputError("Unknown Studio action.");
  }
}

export async function saveStudioAsset(db: StudioDb, data: FormData) {
  const file = data.get("file");
  if (!(file instanceof File) || !file.size || file.size > 3_000_000)
    throw new StudioInputError("Choose a file under 3 MB.");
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
    throw new StudioInputError("Choose a PNG, JPEG, or WebP image.");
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

export async function readStudioAsset(entry: Entry) {
  if (!entry.asset_path) return null;
  const asset = await get(entry.asset_path, { access: "private", ...blobCredentials() });
  return asset?.statusCode === 200 ? asset.stream : null;
}

export async function stagePayment(db: StudioDb, fields: Record<string, unknown>) {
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
