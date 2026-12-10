import type { InvoiceData } from "@/types/invoice";

export const projectManagementSections = [
  ["overview", "Overview"],
  ["projects", "Projects"],
  ["tasks", "Tasks"],
  ["finance", "Finance"],
  ["clients", "Clients"],
  ["inbox", "Inbox"],
  ["settings", "Settings"],
] as const;

export const projectStatuses = [
  "Planned",
  "In progress",
  "Waiting on client",
  "In review",
  "Delivered",
  "On hold",
  "Archived",
] as const;
export const priorities = ["low", "medium", "high"] as const;
export type Priority = (typeof priorities)[number];
export const taskStatuses = ["open", "waiting", "completed"] as const;
export type TaskStatus = (typeof taskStatuses)[number];
export const taskStatusLabels: Record<TaskStatus, string> = {
  open: "Open",
  waiting: "Waiting",
  completed: "Completed",
};
export type Project = {
  id: string;
  name: string;
  client_id: string;
  project_type: string;
  brief: string;
  scope: string;
  deliverables: string;
  next_action: string;
  status: (typeof projectStatuses)[number];
  priority: Priority;
  start_date: string;
  deadline: string | null;
  expected_payment_date: string | null;
  contract_amount: string;
  currency: string;
};
export type Client = { id: string; name: string; email: string; notes: string };
export type Template = { id: string; name: string; workflow: string };
export type Entry = {
  id: string;
  project_id: string;
  kind: "note" | "milestone" | "reference" | "file" | "board" | "time";
  title: string;
  body: string;
  date: string | null;
  minutes: number | null;
  asset_path: string | null;
  asset_type: string | null;
  position: number;
  created_at?: string;
};
export type Transaction = {
  id: string;
  project_id: string;
  invoice_id: string | null;
  amount: string;
  currency: string;
  kind: "income" | "expense";
  date: string;
  expected_date: string | null;
  status: "Recorded" | "Expected" | "Cancelled";
  category: string;
  description: string;
  created_at?: string;
};
export type InvoiceSummary = {
  id: string;
  number: string;
  client: string;
  currency: string;
  total: string;
  paid: string;
  outstanding: string;
  project_id: string | null;
  due_date: string | null;
  status: string;
  recorded_status: string;
  issued: string;
  details?: Pick<
    InvoiceData,
    | "createdAt"
    | "issueDateShamsi"
    | "issueDateGregorian"
    | "notes"
    | "items"
    | "advancePayment"
    | "bankInfo"
    | "includeSignature"
  >;
};
export type TaskRecord = {
  id: string;
  project_id: string;
  parent_id: string | null;
  kind?: "task" | "client_request";
  position: number;
  name: string;
  note: string;
  due_date: string | null;
  status: TaskStatus;
  priority: Priority;
  created_at?: string;
};
export type Task = TaskRecord & { subtasks: TaskRecord[] };
export type Settings = { timezone: string; reminder_hour: number };
export type InboxItem = { id: string; body: string; processed_at: string | null };
export type FlowNode = {
  id: string;
  project_id: string;
  parent_id: string | null;
  priority: Priority;
};
export type ProjectManagementData = {
  flow: FlowNode[];
  projects: Project[];
  clients: Client[];
  templates: Template[];
  settings: Settings;
  inbox: InboxItem[];
  entries: Entry[];
  transactions: Transaction[];
  invoices: InvoiceSummary[];
  invoiceError: string;
  tasks: Task[];
  taskError: string;
  digests: { id: string; status: string }[];
  activity: { id: number; action: string; created_at: string }[];
};

export function localDay(timeZone: string, now = new Date()) {
  const values = new Intl.DateTimeFormat("en", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type: string) => values.find((part) => part.type === type)?.value;
  return [value("year"), value("month"), value("day")].join("-");
}

export function nextWeekday(today: string, weekday: string) {
  const day = new Date(today + "T00:00:00Z");
  const weekdays = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const index = weekdays.indexOf(weekday.toLowerCase());
  if (index < 0 || index === day.getUTCDay()) return null;
  day.setUTCDate(day.getUTCDate() + ((index - day.getUTCDay() + 7) % 7));
  return day.toISOString().slice(0, 10);
}

export function utcReminderSchedule(settings: Settings, now = new Date()) {
  const local = new Date(localDay(settings.timezone, now) + "T00:00:00Z");
  local.setUTCHours(settings.reminder_hour);
  const format = new Intl.DateTimeFormat("en", {
    timeZone: settings.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  let instant = local;
  for (let attempt = 0; attempt < 3; attempt++) {
    const parts = format.formatToParts(instant);
    const day = localDay(settings.timezone, instant);
    const time = parts
      .filter((part) => part.type === "hour" || part.type === "minute")
      .map((part) => part.value)
      .join(":");
    const offset = Date.parse(day + "T" + time + ":00Z") - local.getTime();
    if (!offset) break;
    instant = new Date(instant.getTime() - offset);
  }
  return [instant.getUTCMinutes(), instant.getUTCHours(), "* * *"].join(" ");
}

export const openTask = (task: TaskRecord) => task.status !== "completed";
export const activeProject = (project: Project) =>
  !["Delivered", "Archived"].includes(project.status);

export function nextAction(project: Project, tasks: Task[]) {
  const open = tasks.filter(
    (task) =>
      task.project_id === project.id && task.status === "open" && task.kind !== "client_request",
  );
  open.sort(
    (a, b) =>
      (a.due_date ?? "9999").localeCompare(b.due_date ?? "9999") ||
      priorities.indexOf(b.priority) - priorities.indexOf(a.priority),
  );
  return project.next_action || open[0]?.name || "";
}

export function cents(value: string) {
  const [integer, fractional = ""] = value.split(".");
  const magnitude = BigInt(integer.replace(/^-/, "")) * 100n + BigInt(fractional.padEnd(2, "0"));
  return integer.startsWith("-") ? -magnitude : magnitude;
}

export function decimal(value: bigint) {
  const digits = (value < 0n ? -value : value).toString().padStart(3, "0");
  return (value < 0n ? "-" : "") + digits.slice(0, -2) + "." + digits.slice(-2);
}

export function financeTotals(transactions: Transaction[]) {
  const totals: Record<string, { income: bigint; expense: bigint; expected: bigint }> = {};
  for (const transaction of transactions) {
    if (transaction.status === "Cancelled") continue;
    const row = (totals[transaction.currency] ??= { income: 0n, expense: 0n, expected: 0n });
    if (transaction.status === "Recorded") row[transaction.kind] += cents(transaction.amount);
    else if (transaction.kind === "income") row.expected += cents(transaction.amount);
  }
  return Object.entries(totals).map(([currency, row]) => ({
    currency,
    income: decimal(row.income),
    expense: decimal(row.expense),
    expected: decimal(row.expected),
    net: decimal(row.income - row.expense),
  }));
}

export type FlowRecord = TaskRecord | Entry | InvoiceSummary | Transaction;

export function flowDetails(record: FlowRecord, invoices: InvoiceSummary[]) {
  if ("issued" in record) {
    const details = record.details;
    return {
      status: record.status,
      timing: [
        details?.createdAt && "Created " + details.createdAt.slice(0, 10),
        record.issued && "Issued " + record.issued,
        record.due_date && "Due " + record.due_date,
      ],
      amount: record.outstanding + " " + record.currency + " outstanding",
      due: record.due_date,
      upcoming:
        !["Draft", "Paid", "Cancelled"].includes(record.status) && Number(record.outstanding) > 0,
      facts: [
        ["Invoice number", record.number],
        ["Client", record.client],
        ["Created", details?.createdAt],
        ["Issued", record.issued],
        ["Shamsi issue date", details?.issueDateShamsi],
        ["Due", record.due_date],
        ["Billing status", record.recorded_status],
        ["Payment status", record.status],
        ["Total", record.total + " " + record.currency],
        ["Paid", record.paid + " " + record.currency],
        ["Outstanding", record.outstanding + " " + record.currency],
        ["Advance payment", details && details.advancePayment + " " + record.currency],
        ["Notes", details?.notes],
        ["Bank", details?.bankInfo?.bankName],
        ["Account holder", details?.bankInfo?.accountHolder],
        ["Card number", details?.bankInfo?.cardNumber],
        ["IBAN (Shaba)", details?.bankInfo?.shebaNumber],
        ["Signature", details && (details.includeSignature ? "Included" : "Omitted")],
      ],
    };
  }
  if ("amount" in record)
    return {
      status: record.status,
      timing: [record.date, record.expected_date && "Expected " + record.expected_date],
      amount: record.amount + " " + record.currency,
      due: record.expected_date ?? record.date,
      upcoming: record.status === "Expected",
      facts: [
        ["Type", record.kind === "income" ? "Income" : "Expense"],
        ["Status", record.status],
        ["Amount", record.amount + " " + record.currency],
        ["Date", record.date],
        ["Created", record.created_at],
        ["Expected date", record.expected_date],
        ["Category", record.category],
        ["Description", record.description],
        [
          "Invoice",
          invoices.find((invoice) => invoice.id === record.invoice_id)?.number ??
            (record.invoice_id ? "Linked invoice unavailable" : null),
        ],
      ],
    };
  if ("note" in record)
    return {
      status: taskStatusLabels[record.status],
      timing: [record.due_date && "Due " + record.due_date],
      amount: "",
      due: record.due_date,
      upcoming: record.status !== "completed",
      facts: [
        ["Status", taskStatusLabels[record.status]],
        ["Created", record.created_at],
        ["Due", record.due_date],
        ["Description", record.note],
      ],
    };
  return {
    status: "",
    timing: [record.date, record.minutes && record.minutes + " min"],
    amount: "",
    due: record.date,
    upcoming: record.kind === "milestone" && Boolean(record.date),
    facts: [
      ["Date", record.date],
      ["Created", record.created_at],
      ["Minutes", record.minutes],
      ["Details", record.body],
    ],
  };
}

export type ProjectFlowItem = {
  id: string;
  label: string;
  type: string;
  parent: string;
  priority: Priority;
  task?: TaskRecord;
  record: FlowRecord;
};

export function flowStatusColor(record?: FlowRecord) {
  const status = record && "status" in record ? record.status : "";
  if (["completed", "Recorded", "Paid"].includes(status)) return "#22c55e";
  if (["waiting", "Expected", "Sent", "Partially paid", "Cancelled"].includes(status))
    return "#808080";
  return "#ef4444";
}

export function layoutFlow<T extends Pick<ProjectFlowItem, "id" | "parent" | "label" | "priority">>(
  items: ReadonlyMap<string, T>,
) {
  const children = new Map<string, T[]>();
  for (const item of items.values()) {
    const parent = items.has(item.parent) ? item.parent : "";
    const group = children.get(parent) ?? [];
    group.push(item);
    children.set(parent, group);
  }
  for (const group of children.values())
    group.sort(
      (a, b) =>
        priorities.indexOf(b.priority) - priorities.indexOf(a.priority) ||
        a.label.localeCompare(b.label),
    );
  const queue = [{ id: "", column: -1, row: 0 }];
  const counts: number[] = [];
  for (const card of queue) {
    const column = card.column + 1;
    for (const child of children.get(card.id) ?? []) {
      const row = counts[column] ?? 0;
      queue.push({ id: child.id, column, row });
      counts[column] = row + 1;
    }
  }
  return {
    cards: queue.slice(1),
    columns: Math.max(1, counts.length),
    rows: Math.max(1, ...counts),
  };
}
export function projectFlowItems(project: Project, data: ProjectManagementData) {
  const items = new Map<string, ProjectFlowItem>();
  const metadata = new Map(data.flow.map((node) => [node.id, node]));
  function add(id: string, label: string, type: string, record: FlowRecord) {
    const node = metadata.get(id);
    const task = "note" in record ? record : undefined;
    items.set(id, {
      id,
      label,
      type,
      parent: node ? (node.parent_id ?? "") : task?.parent_id ? "task:" + task.parent_id : "",
      priority: task?.priority ?? node?.priority ?? "medium",
      task,
      record,
    });
  }
  for (const task of data.tasks) {
    add(
      "task:" + task.id,
      task.name,
      task.kind === "client_request" ? "Client request" : "Task",
      task,
    );
    for (const step of task.subtasks) add("task:" + step.id, step.name, "Step", step);
  }
  for (const e of data.entries) add("entry:" + e.id, e.title, e.kind, e);
  for (const t of data.transactions)
    add(
      "transaction:" + t.id,
      t.description || t.category || (t.kind === "expense" ? "Expense" : "Payment"),
      t.kind,
      t,
    );
  for (const i of data.invoices)
    if (i.project_id === project.id)
      add("invoice:" + i.id, "#" + i.number + " · " + i.client, "Invoice", i);
  return items;
}
