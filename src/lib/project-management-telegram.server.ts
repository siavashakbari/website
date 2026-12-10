import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { sendTelegram } from "./telegram-api.server";
import {
  addResourceButton,
  resourceTelegramCallback,
  resourceTelegramMessage,
  searchResourcesButton,
} from "./resources-telegram.server";
import {
  activeProject,
  financeTotals,
  localDay,
  nextAction,
  nextWeekday,
  openTask,
  priorities,
  type Entry,
  type Project,
  type Task,
  type TaskRecord,
  type Transaction,
} from "./project-management-model";
import {
  signProjectManagementExport,
  projectManagementExport,
  type ExportFormat,
} from "./project-management-export.server";
import {
  getProject,
  getSettings,
  invoiceSummaries,
  projectTasks,
  result,
  stagePayment,
  projectManagementRows,
  projectManagementWrite,
  table,
  takeRateLimit,
  taskMutation,
  type ProjectManagementDb,
} from "./project-management.server";
import { ProjectManagementInputError, date, uuid } from "./project-management-validation";

export function sameSecret(expected: string | undefined, supplied: string | null) {
  if (!expected || !supplied) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(supplied);
  return a.length === b.length && timingSafeEqual(a, b);
}

function botToken() {
  return process.env.STUDIO_TELEGRAM_BOT_TOKEN?.trim() || process.env.TELEGRAM_BOT_TOKEN?.trim();
}

export function webhookSecret() {
  const token = botToken();
  return (
    process.env.STUDIO_TELEGRAM_WEBHOOK_SECRET?.trim() ||
    (token
      ? createHmac("sha256", token).update("studio/private-webhook/v1").digest("hex")
      : undefined)
  );
}

async function telegram(db: ProjectManagementDb) {
  const token = botToken();
  if (!token)
    throw new ProjectManagementInputError(
      "Configure a Telegram bot token in the server environment.",
    );
  const binding = result<{ telegram_owner_chat: string | null } | null>(
    await db
      .from("studio_settings")
      .select("telegram_owner_chat")
      .eq("id", 1)
      .eq("telegram_bot_id", token.split(":")[0])
      .maybeSingle(),
  );
  const chat =
    binding?.telegram_owner_chat ||
    (process.env.STUDIO_TELEGRAM_BOT_TOKEN && process.env.STUDIO_TELEGRAM_CHAT_ID?.trim());
  if (!chat || !/^[1-9]\d*$/.test(chat))
    throw new ProjectManagementInputError(
      "Open Project Management Settings and connect your private Telegram chat.",
    );
  if (!binding?.telegram_owner_chat && process.env.STUDIO_TELEGRAM_USER_ID?.trim() !== chat)
    throw new ProjectManagementInputError(
      "Connect your private chat in Project Management Settings.",
    );
  return { token, chat };
}

async function botApi<T>(
  token: string,
  method: string,
  payload: Record<string, unknown> = {},
): Promise<T> {
  const response = await fetch("https://api.telegram.org/bot" + token + "/" + method, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });
  const reply = await response.json();
  if (!response.ok || !reply.ok)
    throw new ProjectManagementInputError(
      "Telegram rejected " + method + ". Check the bot token and site address.",
    );
  return reply.result;
}

export async function connectProjectManagementTelegram(db: ProjectManagementDb) {
  const token = botToken();
  if (!token)
    throw new ProjectManagementInputError(
      "Configure a Telegram bot token in the server environment.",
    );
  const base =
    process.env.STUDIO_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
      "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (!base?.startsWith("https://") || process.env.VERCEL_ENV === "preview")
    throw new ProjectManagementInputError(
      "Connect Telegram from the production site with its HTTPS address configured.",
    );
  const url = new URL("/api/studio-telegram", base).href;
  const [bot, hook] = await Promise.all([
    botApi<{ username: string }>(token, "getMe"),
    botApi<{ url: string }>(token, "getWebhookInfo"),
  ]);
  if (hook.url && hook.url !== url)
    throw new ProjectManagementInputError(
      "This bot already has a webhook at another address. Configure a dedicated Project Management bot or correct STUDIO_SITE_URL.",
    );
  await botApi(token, "setWebhook", {
    url,
    secret_token: webhookSecret(),
    allowed_updates: ["message", "callback_query"],
  });
  const code = randomBytes(24).toString("hex");
  result(
    await db
      .from("studio_settings")
      .update({
        telegram_pair_hash: createHash("sha256").update(code).digest("hex"),
        telegram_pair_until: new Date(Date.now() + 600000).toISOString(),
      })
      .eq("id", 1),
  );
  return { url: "https://t.me/" + bot.username + "?start=" + code };
}

const botKeyboard = {
  keyboard: [
    [{ text: "Projects" }, { text: "My tasks" }],
    [{ text: addResourceButton }],
    [{ text: searchResourcesButton }],
  ],
  resize_keyboard: true,
  is_persistent: true,
};
const projectsButton = { text: "Projects", callback_data: "projects:0" };
const projectButton = (id: string, text = "Project tasks") => ({
  text,
  callback_data: "project:" + id + ":0",
});

function pageButtons<T>(
  rows: T[],
  pageText: string,
  prefix: string,
  buttonFor: (row: T) => { text: string; callback_data: string },
) {
  const size = 8;
  const page = Math.min(
    /^\d+$/.test(pageText) ? Number(pageText) : 0,
    Math.max(0, Math.ceil(rows.length / size) - 1),
  );
  const buttons = rows.slice(page * size, (page + 1) * size).map((row) => [buttonFor(row)]);
  const nav = [];
  if (page > 0) nav.push({ text: "Previous", callback_data: prefix + (page - 1) });
  if ((page + 1) * size < rows.length)
    nav.push({ text: "Next", callback_data: prefix + (page + 1) });
  if (nav.length) buttons.push(nav);
  return buttons;
}

async function projectMenu(db: ProjectManagementDb, id: string, page: string) {
  const project = await getProject(db, uuid(id));
  const state = await projectTasks(db, project.id);
  if (state.taskError) throw new ProjectManagementInputError(state.taskError);
  const tasks = state.tasks
    .flatMap((task) => [task, ...task.subtasks])
    .sort(
      (a, b) =>
        Number(openTask(b)) - Number(openTask(a)) ||
        priorities.indexOf(b.priority) - priorities.indexOf(a.priority) ||
        a.name.localeCompare(b.name),
    );
  const buttons = pageButtons(tasks, page, "project:" + project.id + ":", (task) => ({
    text: (openTask(task) ? "" : "✓ ") + task.name.slice(0, 55),
    callback_data: "task:" + task.id,
  }));
  return {
    text: [
      project.name,
      project.status,
      project.deadline && "Deadline: " + project.deadline,
      nextAction(project, state.tasks) && "Next: " + nextAction(project, state.tasks),
      tasks.length ? "Choose a task." : "No tasks yet.",
    ]
      .filter(Boolean)
      .join("\n"),
    buttons: [
      ...buttons,
      [{ text: "Notes", callback_data: "notes:" + project.id + ":0" }, projectsButton],
    ],
  };
}

export async function notifyProjectManagementNote(
  db: ProjectManagementDb,
  id: string,
  projectId: string,
) {
  const { token, chat } = await telegram(db);
  const project = await getProject(db, projectId);
  const note = result<{ title: string; body: string }>(
    await table(db, "entries")
      .select("title,body")
      .eq("id", uuid(id))
      .eq("project_id", project.id)
      .eq("kind", "note")
      .single(),
  );
  const content = note.body.startsWith(note.title)
    ? note.body
    : [note.title, note.body].filter(Boolean).join("\n");
  await sendTelegram(
    token,
    "sendMessage",
    {
      chat_id: chat,
      text: ["New project note", project.name, content].join("\n\n").slice(0, 3900),
      reply_markup: { inline_keyboard: [[projectButton(project.id), projectsButton]] },
    },
    fetch,
    5000,
  );
}

const taskListButton = { text: "My tasks", callback_data: "tasks:0" };
const completeButton = (id: string, text = "Mark done") => ({ text, callback_data: "done:" + id });

export async function notifyProjectManagementTask(
  db: ProjectManagementDb,
  task: Pick<TaskRecord, "id" | "name" | "project_id" | "due_date" | "kind">,
) {
  const { token, chat } = await telegram(db);
  const project = await getProject(db, task.project_id);
  await sendTelegram(
    token,
    "sendMessage",
    {
      chat_id: chat,
      text: [
        task.kind === "client_request" ? "New client request" : "New task",
        project.name,
        task.name,
        task.due_date && "Due " + task.due_date,
      ]
        .filter(Boolean)
        .join("\n"),
      reply_markup: {
        inline_keyboard: [
          [completeButton(task.id), projectButton(task.project_id)],
          [projectsButton],
        ],
      },
    },
    fetch,
    5000,
  );
}

const showTasks = (list: Task[]) =>
  list.length
    ? list
        .slice(0, 22)
        .map((task) => "• " + task.name + (task.due_date ? " (" + task.due_date + ")" : ""))
        .join("\n") +
      (list.length > 22 ? "\n+" + (list.length - 22) + " more in Project Management" : "")
    : "No matching tasks.";

function uniqueMatch<T>(rows: T[], query: string, name: (row: T) => string, noun: string) {
  if (!query.trim()) throw new ProjectManagementInputError("Enter a " + noun + " name.");
  const normalize = (text: string) => text.normalize("NFKC").trim().toLocaleLowerCase();
  const target = normalize(query);
  const exact = rows.filter((row) => normalize(name(row)) === target);
  const matches = exact.length
    ? exact
    : rows.filter((row) => normalize(name(row)).includes(target));
  if (matches.length === 1) return matches[0];
  if (matches.length)
    throw new ProjectManagementInputError(
      "Which " + noun + "? " + matches.slice(0, 8).map(name).join(" · "),
    );
  throw new ProjectManagementInputError("Could not find that " + noun + ".");
}

const help = [
  "/tasks, /complete, /today, /overdue, /projects, /project NAME, /next",
  "/finance PROJECT, /invoice NUMBER",
  "/add PROJECT | TITLE | YYYY-MM-DD, /done TASK",
  "/expense PROJECT | AMOUNT CURRENCY | DESCRIPTION",
  "/income PROJECT | AMOUNT CURRENCY | DESCRIPTION",
  "/undo requests cancellation of the latest Telegram transaction",
  "/export PROJECT pdf (or html), /capture NOTE",
].join("\n");

type BotResponse =
  | {
      text: string;
      buttons?: { text: string; callback_data: string }[][];
      file?: undefined;
      messages?: string[];
      resource?: boolean;
    }
  | {
      file: Awaited<ReturnType<typeof projectManagementExport>>;
      text?: undefined;
      buttons?: undefined;
    };
export async function telegramCommand(
  db: ProjectManagementDb,
  message: string,
): Promise<BotResponse> {
  if (message.length > 4000) throw new ProjectManagementInputError("Send a shorter message.");
  let input = message.trim();
  if (input === "Projects") input = "/projects";
  if (input === "My tasks") input = "/tasks";
  if (input === "Complete a task") input = "/complete";
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
  input = input.replace(/[۰-۹]/g, (digit) => String(persianDigits.indexOf(digit)));
  const aliases: [RegExp, string][] = [
    [/^وضعیت پروژه\s+([^؟]+)؟?$/u, "/project $1"],
    [/^کار امروز$/u, "/today"],
    [/^برای\s+(.+?)\s+کار اضافه کن[:：]\s*(.+)$/u, "/add $1 | $2"],
    [/^کار\s+(.+?)\s+انجام شد$/u, "/done $1"],
    [/^خروجی\s+(.+?)\s+(pdf|html)$/iu, "/export $1 $2"],
    [/^از\s+(.+?)\s+([\d,٬]+)\s+(تومان|ریال)\s+دریافت کردم[.؟]?$/u, "/income $1 | $2 $3"],
    [/^what is the (?:current )?status of (.+?)\??$/i, "/project $1"],
    [/^add a task to (.+?):\s*(.+)$/i, "/add $1 | $2"],
    [
      /^for (.+?),\s*(.+?)\s+due (\d{4}-\d{2}-\d{2}|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)\.?$/i,
      "/add $1 | $2 | $3",
    ],
    [/^i finished (?:the )?(.+?)\.?$/i, "/done $1"],
    [/^i received ([\d,.]+)\s+(Toman|Rial|[A-Z]{3}) from (.+?)\.?$/i, "/income $3 | $1 $2"],
    [/^export (.+?)\s+as\s+(pdf|html)\.?$/i, "/export $1 $2"],
  ];
  for (const [pattern, command] of aliases) {
    if (pattern.test(input)) {
      input = input.replace(pattern, command);
      break;
    }
  }
  const match = /^\/(\w+)(?:@\w+)?(?:\s+([\s\S]*))?$/.exec(input);
  if (match?.[1] === "start") return { text: "Choose an option below." };
  if (!match)
    return {
      text: "Choose a project or check your tasks.",
      buttons: [[projectsButton, taskListButton]],
    };
  if (match[1] === "help") return { text: help, buttons: [[projectsButton, taskListButton]] };
  const [, command, raw = ""] = match;
  if (command === "capture") {
    await projectManagementWrite(db, "inbox", { body: raw });
    return { text: "Saved to Inbox." };
  }
  const [projects, settings] = await Promise.all([
    projectManagementRows<Project>(db, "projects"),
    getSettings(db),
  ]);
  const projectFor = (value: string) =>
    uniqueMatch(projects, value, (project) => project.name, "project");
  const today = localDay(settings.timezone);
  const tasksFor = async () => {
    const state = await projectTasks(db);
    if (state.taskError) throw new ProjectManagementInputError(state.taskError);
    const ids = new Set(projects.filter(activeProject).map((project) => project.id));
    return state.tasks
      .filter((task) => ids.has(task.project_id))
      .flatMap((task) => [task, ...task.subtasks.map((step) => ({ ...step, subtasks: [] }))]);
  };
  switch (command) {
    case "tasks":
    case "complete": {
      const tasks = (await tasksFor())
        .filter(openTask)
        .sort(
          (a, b) =>
            priorities.indexOf(b.priority) - priorities.indexOf(a.priority) ||
            (a.due_date ?? "9999").localeCompare(b.due_date ?? "9999") ||
            a.id.localeCompare(b.id),
        );
      if (!tasks.length)
        return { text: "You have no unfinished tasks.", buttons: [[projectsButton]] };
      const size = 8;
      const page = Math.min(
        /^\d+$/.test(raw) ? Number(raw) : 0,
        Math.ceil(tasks.length / size) - 1,
      );
      const start = page * size;
      const visible = tasks.slice(start, start + size);
      const buttons =
        command === "complete"
          ? visible.map((task, index) => [
              completeButton(task.id, "Mark " + (start + index + 1) + " done"),
            ])
          : [[{ text: "Complete a task", callback_data: "complete:" + page }]];
      const paging = [];
      if (page > 0) paging.push({ text: "Previous", callback_data: command + ":" + (page - 1) });
      if (start + size < tasks.length)
        paging.push({ text: "Next", callback_data: command + ":" + (page + 1) });
      if (paging.length) buttons.push(paging);
      const projectNames = new Map(projects.map((project) => [project.id, project.name]));
      return {
        text: [
          `${tasks.length} unfinished · ${start + 1}–${start + visible.length}`,
          ...visible.map((task, index) => {
            const detail = [
              projectNames.get(task.project_id),
              task.priority + " priority",
              task.due_date,
              task.kind === "client_request"
                ? "Client request"
                : task.status === "waiting"
                  ? "Waiting"
                  : "",
            ]
              .filter(Boolean)
              .join(" · ");
            return `${start + index + 1}. ${task.name}\n${detail}`;
          }),
        ].join("\n\n"),
        buttons: [...buttons, [projectsButton]],
      };
    }
    case "projects":
    case "project": {
      if (command === "projects" || !raw.trim()) {
        const sorted = projects
          .slice()
          .sort(
            (a, b) =>
              Number(activeProject(b)) - Number(activeProject(a)) || a.name.localeCompare(b.name),
          );
        return {
          text: sorted.length ? "Choose a project." : "No projects yet.",
          buttons: [
            ...pageButtons(sorted, raw, "projects:", (p) =>
              projectButton(p.id, p.name.slice(0, 56)),
            ),
            [taskListButton],
          ],
        };
      }
      return projectMenu(db, projectFor(raw).id, "0");
    }
    case "next": {
      const state = await projectTasks(db);
      return {
        text:
          [
            ...projects
              .filter(activeProject)
              .sort((a, b) => Number(b.priority === "high") - Number(a.priority === "high"))
              .map((project) => project.name + ": " + (nextAction(project, state.tasks) || "—")),
            state.taskError,
          ]
            .filter(Boolean)
            .join("\n") || "No active projects.",
      };
    }
    case "today":
    case "overdue": {
      const tasks = (await tasksFor()).filter(openTask);
      const overdue = tasks.filter((task) => task.due_date && task.due_date < today);
      return {
        text:
          command === "overdue"
            ? showTasks(overdue)
            : "Due today\n" +
              showTasks(tasks.filter((task) => task.due_date === today)) +
              "\n\nOverdue\n" +
              showTasks(overdue),
      };
    }
    case "finance": {
      const project = projectFor(raw);
      const transactions = await projectManagementRows<Transaction>(db, "transactions", project.id);
      const invoices = (await invoiceSummaries(db, transactions, today)).filter(
        (item) => item.project_id === project.id,
      );
      return {
        text: [
          project.name,
          "Contract: " + project.contract_amount + " " + project.currency,
          ...financeTotals(transactions).map(
            (total) =>
              total.currency +
              " · Received " +
              total.income +
              " · Expenses " +
              total.expense +
              " · Net " +
              total.net +
              " · Expected " +
              total.expected,
          ),
          ...invoices.map(
            (invoice) =>
              "#" +
              invoice.number +
              " · " +
              invoice.status +
              " · Outstanding " +
              invoice.outstanding +
              " " +
              invoice.currency,
          ),
        ].join("\n"),
      };
    }
    case "invoice": {
      const transactions = await projectManagementRows<Transaction>(db, "transactions");
      const invoices = await invoiceSummaries(db, transactions, today);
      const invoice = uniqueMatch(invoices, raw, (item) => item.number, "invoice");
      return {
        text:
          "#" +
          invoice.number +
          " · " +
          invoice.status +
          "\nOutstanding " +
          invoice.outstanding +
          " " +
          invoice.currency,
      };
    }
    case "add": {
      const [projectName, name, due, extra] = raw.split("|").map((part) => part.trim());
      if (!name || extra || /\bdue\s+/i.test(name))
        throw new ProjectManagementInputError(
          "Which project and date? Use /add PROJECT | TITLE | YYYY-MM-DD. The date is optional.",
        );
      const project = projectFor(projectName);
      const dueDay = due && /^[A-Za-z]+$/.test(due) ? nextWeekday(today, due) : date(due);
      if (due && !dueDay)
        throw new ProjectManagementInputError(
          "Which date did you mean? Use /add PROJECT | TITLE | YYYY-MM-DD.",
        );
      const task = await taskMutation(
        db,
        { project_id: project.id, name, due_date: dueDay, priority: "medium" },
        "create",
      );
      return { text: "Created: " + task.name };
    }
    case "done": {
      const task = uniqueMatch(
        (await tasksFor()).filter(openTask),
        raw,
        (item) => item.name,
        "task",
      );
      await taskMutation(
        db,
        { project_id: task.project_id, id: task.id, status: "completed" },
        "status",
      );
      return { text: "Completed: " + task.name };
    }
    case "undo": {
      const recent = result<Transaction | null>(
        await table(db, "transactions")
          .select("*,amount:amount::text")
          .eq("telegram_origin", true)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
      );
      if (!recent || recent.status !== "Recorded") {
        throw new ProjectManagementInputError("There is no recent Telegram transaction to undo.");
      }
      const pending = result<{ id: string }>(
        await table(db, "telegram_pending")
          .insert({ payload: { undo_id: recent.id } })
          .select("id")
          .single(),
      );
      const project = projects.find((item) => item.id === recent.project_id);
      return {
        text:
          "Cancel " +
          recent.kind +
          ": " +
          recent.amount +
          " " +
          recent.currency +
          " · " +
          (project?.name || "") +
          " · " +
          recent.date,
        buttons: [
          [
            { text: "Confirm cancellation", callback_data: "undo:" + pending.id },
            { text: "Keep transaction", callback_data: "cancel:" + pending.id },
          ],
        ],
      };
    }
    case "income":
    case "expense": {
      const [projectName, money = "", description = "", invoiceNumber = ""] = raw
        .split("|")
        .map((part) => part.trim());
      const project = projectFor(projectName);
      const parsed =
        /^((?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?)\s+([A-Za-z]{3}|Toman|Rial|تومان|ریال)$/iu.exec(
          money.replaceAll("٬", ","),
        );
      if (!parsed)
        throw new ProjectManagementInputError(
          "Use /" + command + " PROJECT | AMOUNT CURRENCY | DESCRIPTION.",
        );
      const unit = parsed[2].toUpperCase();
      const code = unit === "ریال" || unit === "RIAL" ? "IRR" : unit === "تومان" ? "TOMAN" : unit;
      let invoiceId: string | undefined;
      if (invoiceNumber) {
        const transactions = await projectManagementRows<Transaction>(
          db,
          "transactions",
          project.id,
        );
        const invoices = (await invoiceSummaries(db, transactions, today)).filter(
          (invoice) => invoice.project_id === project.id,
        );
        invoiceId = uniqueMatch(invoices, invoiceNumber, (item) => item.number, "invoice").id;
      }
      const pending = await stagePayment(db, {
        project_id: project.id,
        invoice_id: invoiceId,
        kind: command,
        amount: parsed[1].replaceAll(",", ""),
        currency: code,
        date: today,
        description,
      });
      return {
        text:
          "Confirm " +
          command +
          ": " +
          pending.amount +
          " " +
          pending.currency +
          " · " +
          project.name +
          (invoiceNumber ? " · invoice " + invoiceNumber : "") +
          (description ? "\n" + description : ""),
        buttons: [
          [
            { text: "Confirm", callback_data: "pay:" + pending.id },
            { text: "Cancel", callback_data: "cancel:" + pending.id },
          ],
        ],
      };
    }
    case "export": {
      const parts = /^(.+?)\s+(pdf|html)$/i.exec(raw);
      if (!parts)
        throw new ProjectManagementInputError("Use /export PROJECT pdf or /export PROJECT html.");
      const project = projectFor(parts[1]);
      const format = parts[2].toLowerCase() as ExportFormat;
      const file = await projectManagementExport(db, project.id, format, "internal");
      if (file.bytes.byteLength < 48_000_000) return { file };
      const base = process.env.STUDIO_SITE_URL;
      if (!base || !base.startsWith("https://"))
        throw new ProjectManagementInputError("Private export links are not configured.");
      const url = new URL("/api/studio-export", base);
      const signed = signProjectManagementExport(project.id, format);
      url.search = new URLSearchParams({ project: project.id, format, ...signed }).toString();
      return { text: "Download within 15 minutes: " + url.toString() };
    }
    default:
      return { text: help };
  }
}

export async function receiveProjectManagementTelegram(
  db: ProjectManagementDb,
  update: {
    update_id?: number;
    message?: { text?: string; from?: { id: number }; chat?: { id: number; type: string } };
    callback_query?: {
      id?: string;
      from?: { id: number };
      data?: string;
      message?: { chat?: { id: number; type: string } };
    };
  },
) {
  const callback = update.callback_query;
  const message = update.message;
  const chat = callback ? callback.message?.chat : message?.chat;
  const sender = (callback ?? message)?.from?.id;
  if (
    !chat ||
    chat.type !== "private" ||
    !Number.isSafeInteger(sender) ||
    sender !== chat.id ||
    typeof update.update_id !== "number" ||
    !Number.isSafeInteger(update.update_id)
  )
    return;
  const code = /^\/start ([a-f0-9]{48})$/.exec(message?.text ?? "")?.[1];
  if (code) {
    const token = botToken();
    if (!token) return;
    const owner = result<{ id: number } | null>(
      await db
        .from("studio_settings")
        .update({
          telegram_owner_chat: String(sender),
          telegram_bot_id: token.split(":")[0],
          telegram_pair_hash: null,
          telegram_pair_until: null,
        })
        .eq("id", 1)
        .eq("telegram_pair_hash", createHash("sha256").update(code).digest("hex"))
        .gt("telegram_pair_until", new Date().toISOString())
        .select("id")
        .maybeSingle(),
    );
    if (owner)
      await sendTelegram(token, "sendMessage", {
        chat_id: chat.id,
        text: "Project Management connected. Use My tasks to see your work.",
        reply_markup: botKeyboard,
      });
    return;
  }
  let configured;
  try {
    configured = await telegram(db);
  } catch (error) {
    if (error instanceof ProjectManagementInputError) return;
    throw error;
  }
  if (configured.chat !== String(sender)) return;
  if (!(await takeRateLimit(db, "telegram-owner", 35))) return;
  const claim = await table(db, "telegram_updates").insert({ id: update.update_id });
  if (claim.error?.code === "23505") return;
  result(claim);
  const { token, chat: chatId } = configured;
  let response: Awaited<ReturnType<typeof telegramCommand>>;
  try {
    if (callback) {
      const [action, id, page = "0"] = (callback.data ?? "").split(":");
      if (action.startsWith("resource-")) {
        response = await resourceTelegramCallback(db, chatId, action, id, page);
      } else if (action === "pay" || action === "undo") {
        const confirmed = result<boolean>(
          await db.rpc("studio_confirm_payment", { command_id: uuid(id) }),
        );
        response = {
          text: confirmed
            ? action === "undo"
              ? "Transaction cancelled."
              : "Transaction recorded."
            : "Confirmation expired or was already used.",
        };
      } else if (action === "cancel") {
        result(await table(db, "telegram_pending").delete().eq("id", uuid(id)));
        response = { text: "Confirmation cancelled." };
      } else if (action === "projects") {
        response = await telegramCommand(db, "/projects " + id);
      } else if (action === "project") {
        response = await projectMenu(db, id, page);
      } else if (action === "notes") {
        const project = await getProject(db, uuid(id));
        const notes = (await projectManagementRows<Entry>(db, "entries", project.id)).filter(
          (e) => e.kind === "note",
        );
        const buttons = pageButtons(notes, page, "notes:" + project.id + ":", (note) => ({
          text: note.title.slice(0, 55),
          callback_data: "note:" + note.id,
        }));
        response = {
          text: project.name + " · " + (notes.length ? "Choose a note." : "No notes yet."),
          buttons: [...buttons, [projectButton(project.id), projectsButton]],
        };
      } else if (action === "note") {
        const note = result<Entry | null>(
          await table(db, "entries")
            .select("title,body,project_id")
            .eq("id", uuid(id))
            .eq("kind", "note")
            .maybeSingle(),
        );
        if (!note) throw new ProjectManagementInputError("This note was removed.");
        response = {
          text: note.body.startsWith(note.title)
            ? note.body
            : [note.title, note.body].filter(Boolean).join("\n"),
          buttons: [
            [
              { text: "Notes", callback_data: "notes:" + note.project_id + ":0" },
              projectButton(note.project_id),
            ],
          ],
        };
      } else if (action === "task") {
        const task = result<TaskRecord | null>(
          await table(db, "tasks").select().eq("id", uuid(id)).maybeSingle(),
        );
        if (!task) throw new ProjectManagementInputError("This task was removed.");
        const project = await getProject(db, task.project_id);
        response = {
          text: [
            project.name,
            task.name,
            task.status + " · " + task.priority + " priority",
            task.due_date && "Due " + task.due_date,
            task.note,
          ]
            .filter(Boolean)
            .join("\n"),
          buttons: [
            ...(openTask(task) ? [[completeButton(task.id)]] : []),
            [projectButton(project.id), projectsButton],
          ],
        };
      } else if (action === "tasks" || action === "complete") {
        response = await telegramCommand(db, "/" + action + " " + (id ?? "0"));
      } else if (action === "today") {
        response = await telegramCommand(db, "/today");
      } else if (["done", "snooze"].includes(action) && id) {
        const task = result<Pick<TaskRecord, "id" | "project_id" | "name"> | null>(
          await table(db, "tasks").select("id,project_id,name").eq("id", uuid(id)).maybeSingle(),
        );
        if (!task) throw new ProjectManagementInputError("Task was not found.");
        const data = { project_id: task.project_id, id: task.id };
        if (action === "done") {
          await taskMutation(db, { ...data, status: "completed" }, "status");
          response = {
            text: "Completed: " + task.name,
            buttons: [[projectButton(task.project_id), projectsButton]],
          };
        } else {
          const settings = await getSettings(db);
          const tomorrow = new Date(localDay(settings.timezone) + "T00:00:00Z");
          tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
          const due = tomorrow.toISOString().slice(0, 10);
          await taskMutation(db, { ...data, due_date: due }, "snooze");
          response = { text: "Moved to " + due + ": " + task.name };
        }
      } else return;
    } else if (typeof message?.text === "string") {
      response =
        (await resourceTelegramMessage(db, chatId, update.update_id, message.text)) ??
        (await telegramCommand(db, message.text));
    } else return;
  } catch (error) {
    response = {
      text:
        error instanceof ProjectManagementInputError
          ? error.message
          : "Project Management could not finish the request. Check its current state before retrying.",
    };
  }
  if (callback?.id) {
    await fetch("https://api.telegram.org/bot" + token + "/answerCallbackQuery", {
      method: "POST",
      body: JSON.stringify({ callback_query_id: callback.id }),
      headers: { "content-type": "application/json" },
      signal: AbortSignal.timeout(3500),
    }).catch(() => undefined);
  }
  if (response.file) {
    const form = new FormData();
    form.set("chat_id", chatId);
    form.set(
      "document",
      new Blob([new Uint8Array(response.file.bytes)], { type: response.file.type }),
      response.file.filename,
    );
    await sendTelegram(token, "sendDocument", form);
  } else {
    for (const text of response.messages ?? []) {
      await sendTelegram(token, "sendMessage", {
        chat_id: chatId,
        text,
        link_preview_options: { is_disabled: true },
      });
    }
    await sendTelegram(token, "sendMessage", {
      chat_id: chatId,
      text: response.text.slice(0, 3900),
      reply_markup: response.buttons ? { inline_keyboard: response.buttons } : botKeyboard,
      ...(response.resource ? { link_preview_options: { is_disabled: true } } : {}),
    });
  }
}

export async function sendProjectManagementDigest(db: ProjectManagementDb, test = false) {
  const { token, chat } = await telegram(db);
  const [projects, settings] = await Promise.all([
    projectManagementRows<Project>(db, "projects"),
    getSettings(db),
  ]);
  const today = localDay(settings.timezone);
  const state = await projectTasks(db);
  const activeIds = new Set(projects.filter(activeProject).map((project) => project.id));
  const open = state.tasks.filter((task) => activeIds.has(task.project_id) && openTask(task));
  const overdue = open.filter((task) => task.due_date && task.due_date < today);
  const due = open.filter((task) => task.due_date === today);
  const high = open.filter((task) => task.priority === "high");
  const upcoming = projects
    .filter((project) => activeProject(project) && project.deadline && project.deadline >= today)
    .sort((a, b) => a.deadline!.localeCompare(b.deadline!))
    .slice(0, 4);
  const lines = [
    test ? "Test briefing · " + today : "Project Management briefing · " + today,
    "Overdue (" +
      overdue.length +
      "): " +
      overdue
        .slice(0, 4)
        .map((task) => task.name)
        .join(" · "),
    "Today (" +
      due.length +
      "): " +
      due
        .slice(0, 4)
        .map((task) => task.name)
        .join(" · "),
    "High priority (" +
      high.length +
      "): " +
      high
        .slice(0, 3)
        .map((task) => task.name)
        .join(" · "),
    "Waiting on client: " +
      projects
        .filter((project) => project.status === "Waiting on client")
        .slice(0, 5)
        .map((project) => project.name)
        .join(" · "),
    "Deadlines: " + upcoming.map((project) => project.name + " " + project.deadline).join(" · "),
    ...projects
      .filter(activeProject)
      .slice(0, 5)
      .map((project) => project.name + " → " + (nextAction(project, state.tasks) || "—")),
    state.taskError || "/today for all due and overdue tasks",
  ];
  const lead = overdue[0] ?? due[0] ?? high[0];
  const buttons: { text: string; callback_data?: string; url?: string }[][] = [[taskListButton]];
  if (lead) {
    buttons.unshift([
      { text: "Complete: " + lead.name.slice(0, 25), callback_data: "done:" + lead.id },
      { text: "Snooze until tomorrow", callback_data: "snooze:" + lead.id },
    ]);
    const project = projects.find((item) => item.id === lead.project_id);
    if (project && process.env.STUDIO_SITE_URL?.startsWith("https://")) {
      buttons.push([
        {
          text: "Open project",
          url: new URL(
            "/vault/project-management/projects/" + project.id,
            process.env.STUDIO_SITE_URL,
          ).toString(),
        },
      ]);
    }
  }
  if (!test) {
    const claim = await table(db, "daily_digests").insert({ id: today, status: "sending" });
    if (claim.error?.code === "23505") {
      const retry = result<{ id: string } | null>(
        await table(db, "daily_digests")
          .update({ status: "sending" })
          .eq("id", today)
          .eq("status", "failed")
          .select("id")
          .maybeSingle(),
      );
      if (!retry) return { status: "already claimed" };
    } else result(claim);
  }
  try {
    await sendTelegram(token, "sendMessage", {
      chat_id: chat,
      text: lines.join("\n").slice(0, 3900),
      reply_markup: { inline_keyboard: buttons },
    });
  } catch (error) {
    const definitive =
      error instanceof Error && /^Telegram sendMessage failed \(4\d\d\)/.test(error.message);
    if (!test)
      result(
        await table(db, "daily_digests")
          .update({ status: definitive ? "failed" : "uncertain" })
          .eq("id", today),
      );
    throw new ProjectManagementInputError(
      definitive
        ? "Telegram rejected the briefing. Fix configuration, then retry."
        : "Telegram delivery is uncertain. Check the private chat before resetting the delivery record.",
    );
  }
  if (!test) result(await table(db, "daily_digests").update({ status: "sent" }).eq("id", today));
  return { status: "sent" };
}
