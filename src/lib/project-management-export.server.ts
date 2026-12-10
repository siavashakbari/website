import { createHmac, timingSafeEqual } from "node:crypto";
import { jsPDF } from "jspdf";
import { PEYDA_BASE64 } from "@/assets/fonts/peyda/peyda-base64";
import {
  activeProject,
  financeTotals,
  flowDetails,
  localDay,
  layoutFlow,
  flowStatusColor,
  projectFlowItems,
  taskStatusLabels,
  nextAction,
  openTask,
  type Project,
  type ProjectManagementData,
} from "./project-management-model";
import { readInvoiceArchive } from "./vercel-private-content.server";
import {
  getProject,
  readProjectManagementAsset,
  projectManagementData,
  projectManagementRows,
  type ProjectManagementDb,
} from "./project-management.server";
import { ProjectManagementInputError } from "./project-management-validation";

export const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!,
  );

type Section = { title: string; lines: string[] };
type Snapshot = { title: string; type: string; bytes: Uint8Array };
export type ExportFormat = "html" | "pdf";
export type ExportMode = "internal" | "client";

export function projectPlanner(project: Project, data: ProjectManagementData, mode: ExportMode) {
  const items = projectFlowItems(project, data);
  if (mode === "client") {
    for (const [id, item] of items) {
      if (!item.task && item.type !== "milestone") items.delete(id);
    }
  }
  const layout = layoutFlow(items);
  return {
    ...layout,
    cards: layout.cards.map((position) => {
      const item = items.get(position.id)!;
      const details = flowDetails(item.record, data.invoices);
      const description = details.facts.find(([label]) =>
        ["Description", "Details", "Notes"].includes(String(label)),
      )?.[1];
      return {
        ...position,
        parent: item.parent,
        title: item.label,
        color: flowStatusColor(item.record),
        meta: [
          item.type[0].toUpperCase() + item.type.slice(1),
          details.status,
          ...details.timing,
          mode === "internal" && details.amount,
        ]
          .filter(Boolean)
          .join(" | "),
        description: mode === "internal" && typeof description === "string" ? description : "",
      };
    }),
  };
}

type Diagram = ReturnType<typeof projectPlanner>;

function flowHtml(diagram: Diagram) {
  if (!diagram.cards.length)
    return "<section><h2>Project flow</h2><p>No items in this flow yet.</p></section>";
  const width = 216,
    height = 134,
    stepX = 268,
    stepY = 154,
    padding = 16;
  const cards = diagram.cards.map((card, index) => ({
    ...card,
    index,
    x: padding + card.column * stepX,
    y: padding + card.row * stepY,
  }));
  const positions = new Map(cards.map((card) => [card.id, card]));
  const canvasWidth = padding * 2 + (diagram.columns - 1) * stepX + width;
  const canvasHeight = padding * 2 + (diagram.rows - 1) * stepY + height;
  const paths = cards
    .map((card) => {
      const parent = positions.get(card.parent);
      if (!parent) return "";
      const x0 = parent.x + width,
        y0 = parent.y + height / 2,
        y1 = card.y + height / 2,
        mid = (x0 + card.x) / 2;
      return `<path d="M${x0} ${y0} C${mid} ${y0},${mid} ${y1},${card.x} ${y1}"/>`;
    })
    .join("");
  const nodes = cards
    .map((card) => {
      const parent = positions.get(card.parent);
      return `<article id="node-${card.index}" class="flow-node" style="left:${card.x}px;top:${card.y}px;width:${width}px;height:${height}px;border-left-color:${card.color}"><h3 dir="auto">${escapeHtml(card.title)}</h3><p dir="auto">${escapeHtml(card.meta)}</p>${card.description ? '<p dir="auto" class="node-description">' + escapeHtml(card.description) + "</p>" : ""}${parent ? '<a href="#node-' + parent.index + '">Connected to ' + escapeHtml(parent.title) + "</a>" : ""}</article>`;
    })
    .join("");
  return `<section class="flow"><h2>Project flow</h2><div class="flow-scroll" role="region" aria-label="Project flow diagram" tabindex="0"><div class="flow-canvas" style="width:${canvasWidth}px;height:${canvasHeight}px"><svg aria-hidden="true" width="${canvasWidth}" height="${canvasHeight}" fill="none" stroke="#648681" stroke-width="1.5">${paths}</svg>${nodes}</div></div></section>`;
}

function flowPdf(doc: jsPDF, diagram: Diagram, name: string, title: string, timestamp: string) {
  const columnsPerPage = 3,
    rowsPerPage = 4;
  const width = 79,
    height = 34,
    stepX = 92,
    stepY = 39;
  const tileKey = (column: number, row: number) =>
    Math.floor(row / rowsPerPage) * Math.ceil(diagram.columns / columnsPerPage) +
    Math.floor(column / columnsPerPage);
  const groups = new Map<number, Diagram["cards"]>();
  for (const card of diagram.cards) {
    const key = tileKey(card.column, card.row);
    const group = groups.get(key) ?? [];
    group.push(card);
    groups.set(key, group);
  }
  const sections = [...groups.keys()].sort((a, b) => a - b);
  if (!sections.length) sections.push(0);
  const pages = new Map(sections.map((key, index) => [key, index + 1]));
  const cards = new Map(
    diagram.cards.map((card) => [
      card.id,
      {
        ...card,
        x: 17 + (card.column % columnsPerPage) * stepX,
        y: 38 + (card.row % rowsPerPage) * stepY,
        page: pages.get(tileKey(card.column, card.row))!,
      },
    ]),
  );
  const destinations = new Map<string, Set<number>>();
  for (const card of cards.values()) {
    const parent = cards.get(card.parent);
    if (!parent || parent.page === card.page) continue;
    const targets = destinations.get(parent.id) ?? new Set<number>();
    targets.add(card.page);
    destinations.set(parent.id, targets);
  }
  function text(
    value: string,
    x: number,
    y: number,
    size: number,
    maxWidth: number,
    lines: number,
  ) {
    doc.setFontSize(size);
    const wrapped: string[] = doc.splitTextToSize(value, maxWidth);
    const display = wrapped.slice(0, lines);
    if (wrapped.length > lines) {
      let last = display[lines - 1];
      while (last && doc.getTextWidth(last + "...") > maxWidth) last = last.slice(0, -1);
      display[lines - 1] = last + "...";
    }
    doc.text(display, x, y);
  }
  sections.forEach((key, index) => {
    if (index > 0) doc.addPage("a4", "landscape");
    text(name, 17, 17, 19, 260, 1);
    text(title + " | " + timestamp, 17, 25, 11, 260, 1);
    const group = groups.get(key) ?? [];
    if (!group.length) text("No items in this flow yet.", 17, 45, 11, 260, 1);
    doc.setDrawColor("#648681");
    doc.setLineWidth(0.45);
    for (const item of group) {
      const card = cards.get(item.id)!;
      const parent = cards.get(card.parent);
      if (parent?.page !== card.page) continue;
      const x = parent.x + width,
        y = parent.y + height / 2,
        mid = (x + card.x) / 2,
        end = card.y + height / 2;
      doc.lines(
        [
          [mid - x, 0],
          [0, end - y],
          [card.x - mid, 0],
        ],
        x,
        y,
      );
    }
    for (const item of group) {
      const card = cards.get(item.id)!;
      doc.setFillColor("#f4f7f6");
      doc.setDrawColor("#bccac7");
      doc.roundedRect(card.x, card.y, width, height, 2, 2, "FD");
      doc.setFillColor(card.color);
      doc.rect(card.x, card.y + 1, 1.3, height - 2, "F");
      text(card.title, card.x + 4, card.y + 6, 10, width - 8, 2);
      text(card.meta, card.x + 4, card.y + 15, 8, width - 8, 2);
      if (card.description) text(card.description, card.x + 4, card.y + 23, 8, width - 8, 2);
      const parent = cards.get(card.parent);
      const links: string[] = [];
      if (parent && parent.page !== card.page)
        links.push("From p. " + parent.page + ": " + parent.title);
      const targets = destinations.get(card.id);
      if (targets) links.push("To p. " + [...targets].sort((a, b) => a - b).join(", "));
      if (links.length) text(links.join(" | "), card.x + 4, card.y + 31, 8, width - 8, 1);
    }
  });
}

async function flowReport(db: ProjectManagementDb, id: string, mode: ExportMode) {
  const [project, data] = await Promise.all([
    getProject(db, id),
    projectManagementData(db, "projects", id),
  ]);
  if (data.taskError || (mode === "internal" && data.invoiceError)) {
    throw new ProjectManagementInputError(
      "Some flow records could not be loaded. Try exporting again.",
    );
  }
  const sections = [
    {
      title: "Project overview",
      lines: [
        data.clients.find((client) => client.id === project.client_id)?.name,
        project.status,
        project.start_date && "Start: " + project.start_date,
        project.deadline && "Deadline: " + project.deadline,
        project.brief && "Brief: " + project.brief,
        project.deliverables && "Deliverables: " + project.deliverables,
      ].filter((value): value is string => Boolean(value)),
    },
  ];
  return {
    project,
    sections,
    images: [],
    timestamp: localDay(data.settings.timezone),
    diagram: projectPlanner(project, data, mode),
  };
}

async function projectReport(db: ProjectManagementDb, id: string, mode: ExportMode) {
  const project = await getProject(db, id);
  const data = await projectManagementData(db, "projects", id);
  const sections: Section[] = [
    {
      title: "Project",
      lines: [
        "ID: " + project.id,
        "Client: " + (data.clients.find((client) => client.id === project.client_id)?.name ?? ""),
        "Discipline: " + project.project_type,
        project.status + " · " + project.priority,
        "Start: " + project.start_date,
        "Deadline: " + (project.deadline ?? "None"),
        "Brief: " + project.brief,
        "Scope: " + project.scope,
        "Deliverables: " + project.deliverables,
      ],
    },
    {
      title: "Timeline",
      lines: data.entries
        .filter((entry) => entry.kind === "milestone")
        .map((entry) =>
          [entry.date, entry.title, mode === "internal" ? entry.body : ""]
            .filter(Boolean)
            .join(" · "),
        ),
    },
  ];
  const board = data.entries
    .filter((entry) => entry.kind === "board")
    .sort((a, b) => a.position - b.position);
  const images: Snapshot[] = [];
  if (mode === "internal") {
    const tasks = data.tasks;
    const today = new Date().toISOString();
    sections.push(
      {
        title: "Tasks",
        lines: data.taskError
          ? [data.taskError]
          : [
              tasks.filter(openTask).length +
                " open · " +
                tasks.filter((task) => task.status === "completed").length +
                " complete",
              ...(activeProject(project) ? ["Next: " + nextAction(project, tasks)] : []),
              ...tasks.flatMap((task) => [
                [taskStatusLabels[task.status], task.name, task.due_date, task.note]
                  .filter(Boolean)
                  .join(" · "),
                ...task.subtasks.map(
                  (item) => "  " + taskStatusLabels[item.status] + " · " + item.name,
                ),
              ]),
            ],
      },
      {
        title: "Files, notes and references",
        lines: data.entries
          .filter((entry) => ["file", "note", "reference"].includes(entry.kind))
          .map((entry) => [entry.title, entry.body].filter(Boolean).join(" · ")),
      },
      {
        title: "Time",
        lines: data.entries
          .filter((entry) => entry.kind === "time")
          .map((entry) =>
            [entry.date, entry.title, entry.minutes + " min", entry.body]
              .filter(Boolean)
              .join(" · "),
          ),
      },
      {
        title: "Finance",
        lines: [
          "Contract: " + project.contract_amount + " " + project.currency,
          ...(project.expected_payment_date
            ? ["Expected payment: " + project.expected_payment_date]
            : []),
          ...financeTotals(data.transactions).map(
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
          ...data.transactions.map((item) =>
            [item.date, item.kind, item.amount + " " + item.currency, item.status, item.description]
              .filter(Boolean)
              .join(" · "),
          ),
        ],
      },
      {
        title: "Invoices",
        lines: data.invoiceError
          ? [data.invoiceError]
          : data.invoices
              .filter((item) => item.project_id === id)
              .map((item) =>
                [
                  item.number,
                  item.issued,
                  item.due_date,
                  item.status,
                  item.currency,
                  "Total " + item.total,
                  "Paid " + item.paid,
                  "Outstanding " + item.outstanding,
                ]
                  .filter(Boolean)
                  .join(" · "),
              ),
      },
      { title: "Moodboard", lines: [] },
    );
    const imageNotes = sections.at(-1)!.lines;
    let remaining = 8_000_000;
    for (const image of board) {
      if (remaining < 1 || images.length >= 16) {
        imageNotes.push(image.title + " · excluded from contact sheet due to export size.");
        continue;
      }
      try {
        const stream = await readProjectManagementAsset(image);
        const bytes = stream && new Uint8Array(await new Response(stream).arrayBuffer());
        if (!bytes || bytes.byteLength > remaining) {
          imageNotes.push(image.title + " · image unavailable or exceeds export size.");
          continue;
        }
        images.push({ title: image.title, type: image.asset_type!, bytes });
        remaining -= bytes.byteLength;
      } catch {
        imageNotes.push(image.title + " · image unavailable.");
      }
    }
    return { project, sections, images, timestamp: today };
  }
  return { project, sections, images, timestamp: new Date().toISOString() };
}

export async function projectManagementExport(
  db: ProjectManagementDb,
  id: string,
  format: ExportFormat,
  mode: ExportMode,
  view: "report" | "flow" = "report",
) {
  const planner = view === "flow" ? await flowReport(db, id, mode) : undefined;
  const report = planner ?? (await projectReport(db, id, mode));
  const { project, sections, images, timestamp } = report;
  const diagram = planner?.diagram;
  const title = diagram
    ? mode === "internal"
      ? "Internal project flow"
      : "Client project planner"
    : mode === "internal"
      ? "Internal archive"
      : "Client report";
  const filename = diagram
    ? "project-flow-" + project.id + "." + format
    : "project-management-" + project.id + "." + format;
  if (format === "html") {
    const markup = sections
      .map(
        ({ title, lines }) =>
          "<section><h2>" +
          escapeHtml(title) +
          "</h2><ul>" +
          (lines.length ? lines : ["—"])
            .map((line) => "<li>" + escapeHtml(line) + "</li>")
            .join("") +
          "</ul></section>",
      )
      .join("");
    const contactSheet = images.length
      ? '<div class="board">' +
        images
          .map(
            (image) =>
              '<figure><img alt="" src="data:' +
              image.type +
              ";base64," +
              Buffer.from(image.bytes).toString("base64") +
              '"><figcaption>' +
              escapeHtml(image.title) +
              "</figcaption></figure>",
          )
          .join("") +
        "</div>"
      : "";
    const flow = diagram ? flowHtml(diagram) : "";
    return {
      filename,
      type: "text/html; charset=utf-8",
      bytes: Buffer.from(
        '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' +
          escapeHtml(project.name) +
          "</title><style>body{font:1rem/1.65 system-ui;max-width:72ch;margin:auto;padding:clamp(1rem,5vw,2rem);color:#171717}h1,h2,h3{line-height:1.2}li{white-space:pre-wrap;overflow-wrap:anywhere}.board{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:1rem}figure{margin:0;break-inside:avoid}img{width:100%;height:160px;object-fit:contain}.flow{max-width:100%}.flow-scroll{overflow:auto;border:1px solid #ccd9d6;border-radius:10px;background:#eef3f1}.flow-canvas{position:relative}.flow-canvas svg{position:absolute;inset:0}.flow-node{position:absolute;box-sizing:border-box;overflow:auto;background:white;border:1px solid #c8d6d3;border-left:4px solid;border-radius:8px;padding:8px 10px;overflow-wrap:anywhere;line-height:1.35}.flow-node h3,.flow-node p{margin:0 0 .25rem}.flow-node h3{font-size:.95rem}.flow-node p,.flow-node a{font-size:.75rem;color:#36544e}.node-description{white-space:pre-wrap}@media print{body{padding:0}h2{break-after:avoid}}</style><main><header><p>" +
          title +
          " · " +
          escapeHtml(timestamp) +
          '</p><h1 dir="auto">' +
          escapeHtml(project.name) +
          "</h1></header>" +
          markup +
          flow +
          contactSheet +
          "</main></html>",
      ),
    };
  }
  const doc = new jsPDF({ compress: true, orientation: diagram ? "landscape" : "portrait" });
  doc.addFileToVFS("Peyda.ttf", PEYDA_BASE64);
  doc.addFont("Peyda.ttf", "Peyda", "normal");
  doc.setFont("Peyda");
  doc.setProperties({ title: project.name, subject: title });
  if (diagram) {
    flowPdf(doc, diagram, project.name, title, timestamp);
    doc.addPage("a4", "portrait");
  }
  let y = 20;
  const page = (space: number) => {
    if (y + space > 278) {
      doc.addPage();
      y = 20;
    }
  };
  const text = (value: string, size: number, lineHeight: number, indent = 0) => {
    doc.setFontSize(size);
    const lines: string[] = doc.splitTextToSize(value, 176 - indent);
    for (const line of lines) {
      page(lineHeight);
      doc.text(line, 17 + indent, y);
      y += lineHeight;
    }
  };
  text(project.name, 23, 11);
  text(title + " · " + timestamp, 10, 8);
  for (const section of sections) {
    page(14);
    y += 3;
    text(section.title, 15, 8);
    for (const line of section.lines) text(line, 10, 5);
  }
  for (const image of images) {
    page(67);
    try {
      const dimensions = doc.getImageProperties(image.bytes);
      const scale = Math.min(176 / dimensions.width, 55 / dimensions.height);
      doc.addImage(
        image.bytes,
        image.type.split("/")[1],
        17,
        y,
        dimensions.width * scale,
        dimensions.height * scale,
      );
      y += dimensions.height * scale + 5;
    } catch {
      text("Image unavailable in PDF", 10, 5);
    }
    text(image.title, 10, 7);
  }
  const pages = doc.getNumberOfPages();
  for (let pageNumber = 1; pageNumber <= pages; pageNumber++) {
    doc.setPage(pageNumber);
    doc.setFontSize(9);
    doc.text(
      pageNumber + " / " + pages,
      doc.internal.pageSize.getWidth() - 17,
      doc.internal.pageSize.getHeight() - 8,
      { align: "right" },
    );
  }
  return { filename, type: "application/pdf", bytes: Buffer.from(doc.output("arraybuffer")) };
}

export function csv(rows: string[][]) {
  return rows
    .map((row) =>
      row
        .map((value) => {
          const safe = /^[=+@\t\r]|^-(?!\d+(\.\d+)?$)/.test(value) ? "'" + value : value;
          return '"' + safe.replaceAll('"', '""') + '"';
        })
        .join(","),
    )
    .join("\r\n");
}

export async function projectManagementBackup(db: ProjectManagementDb) {
  const names = [
    "clients",
    "projects",
    "tasks",
    "templates",
    "entries",
    "transactions",
    "invoice_links",
    "flow_nodes",
    "inbox",
    "activity",
    "daily_digests",
    "telegram_updates",
  ] as const;
  const [rows, settings, invoiceArchive] = await Promise.all([
    Promise.all(names.map((name) => projectManagementRows(db, name))),
    db.from("studio_settings").select("id,timezone,reminder_hour,created_at").eq("id", 1).single(),
    readInvoiceArchive(),
  ]);
  if (settings.error) throw new Error("Project Management settings backup failed.");
  return {
    version: 1,
    created: new Date().toISOString(),
    settings: settings.data,
    invoiceArchive,
    tables: Object.fromEntries(names.map((name, index) => [name, rows[index]])),
  };
}

function exportSignature(project: string, format: ExportFormat, expires: number) {
  const secret = process.env.STUDIO_EXPORT_SECRET;
  if (!secret || secret.length < 32)
    throw new ProjectManagementInputError("Signed export delivery is not configured.");
  return createHmac("sha256", secret).update([project, format, expires].join(":")).digest("hex");
}

export function signProjectManagementExport(project: string, format: ExportFormat) {
  const expires = Math.floor(Date.now() / 1000) + 900;
  return { expires: String(expires), signature: exportSignature(project, format, expires) };
}

export function permitsProjectManagementExport(
  project: string,
  format: ExportFormat,
  expires: number,
  signature: string,
) {
  const now = Math.floor(Date.now() / 1000);
  if (
    !/^[a-f0-9]{64}$/.test(signature) ||
    !Number.isSafeInteger(expires) ||
    expires <= now ||
    expires > now + 900
  )
    return false;
  return timingSafeEqual(
    Buffer.from(signature, "hex"),
    Buffer.from(exportSignature(project, format, expires), "hex"),
  );
}
