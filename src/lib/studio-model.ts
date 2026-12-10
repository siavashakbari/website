export const studioSections = [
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
export type StudioData = {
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
