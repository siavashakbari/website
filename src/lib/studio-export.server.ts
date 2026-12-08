import { createHmac, timingSafeEqual } from "node:crypto";
import { jsPDF } from "jspdf";
import { PEYDA_BASE64 } from "@/assets/fonts/peyda/peyda-base64";
import { activeProject, financeTotals, nextAction, openTask } from "./studio-model";
import { readInvoiceArchive } from "./vercel-private-content.server";
import {
  getProject,
  readStudioAsset,
  studioData,
  studioRows,
  type StudioDb,
} from "./studio.server";
import { StudioInputError } from "./studio-validation";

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

async function projectReport(db: StudioDb, id: string, mode: ExportMode) {
  const project = await getProject(db, id);
  const data = await studioData(db, "projects", id);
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
                tasks.filter((task) => task.status === 2).length +
                " complete",
              ...(activeProject(project) ? ["Next: " + nextAction(project, tasks)] : []),
              ...tasks.flatMap((task) => [
                [
                  task.status === 2 ? "Done" : openTask(task) ? "Open" : "Closed",
                  task.name,
                  task.due_date,
                  task.note,
                ]
                  .filter(Boolean)
                  .join(" · "),
                ...(task.subtasks ?? [])
                  .filter((item) => typeof item.name === "string")
                  .map((item) => "  " + (item.status === 2 ? "Done" : "Open") + " · " + item.name),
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
        const stream = await readStudioAsset(image);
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

export async function studioExport(
  db: StudioDb,
  id: string,
  format: ExportFormat,
  mode: ExportMode,
) {
  const { project, sections, images, timestamp } = await projectReport(db, id, mode);
  const title = mode === "internal" ? "Internal archive" : "Client report";
  const filename = "studio-" + project.id + "." + format;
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
    return {
      filename,
      type: "text/html; charset=utf-8",
      bytes: Buffer.from(
        '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>' +
          escapeHtml(project.name) +
          "</title><style>body{font:1rem/1.65 system-ui;max-width:72ch;margin:auto;padding:2rem;color:#171717}h1,h2{line-height:1.2}li{white-space:pre-wrap;overflow-wrap:anywhere}.board{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:1rem}figure{margin:0;break-inside:avoid}img{width:100%;height:160px;object-fit:contain}@media print{body{padding:0}h2{break-after:avoid}}</style><main><header><p>" +
          title +
          " · " +
          escapeHtml(timestamp) +
          '</p><h1 dir="auto">' +
          escapeHtml(project.name) +
          "</h1></header>" +
          markup +
          contactSheet +
          "</main></html>",
      ),
    };
  }
  const doc = new jsPDF({ compress: true });
  doc.addFileToVFS("Peyda.ttf", PEYDA_BASE64);
  doc.addFont("Peyda.ttf", "Peyda", "normal");
  doc.setFont("Peyda");
  doc.setProperties({ title: project.name, subject: title });
  let y = 20;
  const page = (space: number) => {
    if (y + space > 278) {
      doc.addPage();
      y = 20;
    }
  };
  const text = (value: string, size: number, lineHeight: number) => {
    doc.setFontSize(size);
    const lines: string[] = doc.splitTextToSize(value, 176);
    for (const line of lines) {
      page(lineHeight);
      doc.text(line, 17, y);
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
    doc.text(pageNumber + " / " + pages, 193, 289, { align: "right" });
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

export async function studioBackup(db: StudioDb) {
  const names = [
    "clients",
    "projects",
    "templates",
    "entries",
    "transactions",
    "invoice_links",
    "inbox",
    "activity",
    "daily_digests",
    "telegram_updates",
  ] as const;
  const [rows, settings, invoiceArchive] = await Promise.all([
    Promise.all(names.map((name) => studioRows(db, name))),
    db.from("studio_settings").select().eq("id", 1).single(),
    readInvoiceArchive(),
  ]);
  if (settings.error) throw new Error("Studio settings backup failed.");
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
    throw new StudioInputError("Signed export delivery is not configured.");
  return createHmac("sha256", secret).update([project, format, expires].join(":")).digest("hex");
}

export function signStudioExport(project: string, format: ExportFormat) {
  const expires = Math.floor(Date.now() / 1000) + 900;
  return { expires: String(expires), signature: exportSignature(project, format, expires) };
}

export function permitsStudioExport(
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
