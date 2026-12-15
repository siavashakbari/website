import { useMemo, useState } from "react";
import { Check, Flag, GitBranch, ListChecks, Plus } from "lucide-react";
import {
  priorities,
  localDay,
  flowDetails,
  flowStatusColor,
  layoutFlow,
  projectFlowItems,
  type FlowRecord,
  type Priority,
  type Project,
  type ProjectManagementData,
  type ProjectFlowItem,
} from "@/lib/project-management-model";
import {
  Editor,
  Field,
  RemoveRecord,
  button,
  control,
  type Submit,
} from "./ProjectManagementFields";
import { FlowViewport } from "./FlowViewport";
import { FlowRecordInspector } from "./FlowRecord";

type Item = Omit<ProjectFlowItem, "record"> & { record?: FlowRecord };
const root = "";
const cardWidth = 210,
  cardHeight = 140,
  column = 258,
  row = 160;

export function ProjectFlow({
  data,
  project,
  submit,
  busy,
  download,
}: {
  data: ProjectManagementData;
  project: Project;
  submit: Submit;
  busy: boolean;
  download: (query: string, filename?: string) => Promise<void>;
}) {
  const [selection, setSelection] = useState(root);
  const [adding, setAdding] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [draftParent, setDraftParent] = useState(root);
  const [exportMode, setExportMode] = useState("client");
  const items = useMemo(() => projectFlowItems(project, data), [project, data]);
  const details = useMemo(
    () =>
      new Map(
        Array.from(items.values(), (item) => [item.id, flowDetails(item.record!, data.invoices)]),
      ),
    [items, data.invoices],
  );
  const today = localDay(data.settings.timezone);
  const upcoming = Array.from(items.values())
    .filter((item) => {
      const info = details.get(item.id)!;
      return info.upcoming && (item.type !== "milestone" || (info.due ?? "") >= today);
    })
    .sort(
      (a, b) =>
        (details.get(a.id)?.due ?? "9999").localeCompare(details.get(b.id)?.due ?? "9999") ||
        priorities.indexOf(b.priority) - priorities.indexOf(a.priority) ||
        a.label.localeCompare(b.label),
    )
    .slice(0, 3);
  const selected = items.get(selection);
  const parent = selected?.id ?? root;
  const draft: Item = {
    id: "draft",
    label: "New node",
    type: "Draft",
    parent: items.has(draftParent) ? draftParent : root,
    priority: "medium",
  };
  const visible = adding ? new Map([...items, [draft.id, draft] as const]) : items;
  const layout = layoutFlow(visible);
  const cards = layout.cards.map((card) => ({
    ...card,
    x: 16 + card.column * column,
    y: 16 + card.row * row,
  }));
  const positions = new Map(cards.map((card) => [card.id, card]));
  const descendants = new Set([parent]);
  for (const card of cards)
    if (descendants.has(visible.get(card.id)!.parent)) descendants.add(card.id);
  async function saveLink(parentId: string, priority = selected?.priority) {
    if (!selected || !priority) return false;
    return submit("flow-connect", {
      project_id: project.id,
      id: selected.id,
      parent_id: parentId,
      priority,
    });
  }
  async function select(id: string) {
    if (adding) {
      setDraftParent(id);
      return;
    }
    if (connecting && selected) {
      if (!descendants.has(id) && (await saveLink(id))) setConnecting(false);
      return;
    }
    setSelection(id);
    setAdding(false);
  }
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-white/10">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121212] p-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <GitBranch size={16} />
          Project flow
        </h2>
        <div className="flex flex-wrap items-start gap-2">
          <details>
            <summary className={button + " cursor-pointer"}>Export flow</summary>
            <div className="mt-2 space-y-2 rounded-lg border border-white/10 p-3">
              <label className="block space-y-1 text-xs">
                <span>Audience</span>
                <select
                  className={control}
                  value={exportMode}
                  onChange={(event) => setExportMode(event.target.value)}
                >
                  <option value="client">Client planner</option>
                  <option value="internal">Internal flow</option>
                </select>
              </label>
              <div className="flex gap-2">
                {["pdf", "html"].map((format) => (
                  <button
                    key={format}
                    type="button"
                    className={button}
                    onClick={() =>
                      void download(
                        new URLSearchParams({
                          export: "1",
                          view: "flow",
                          project: project.id,
                          format,
                          mode: exportMode,
                        }).toString(),
                      )
                    }
                  >
                    {format.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </details>
          <button
            className={button}
            disabled={busy || project.status === "Archived"}
            onClick={() => {
              setDraftParent(parent);
              setAdding(true);
              setConnecting(false);
            }}
          >
            <Plus size={15} />
            Add node
          </button>
        </div>
      </header>
      {(project.next_action || project.deadline || upcoming.length > 0) && (
        <div className="space-y-2 border-b border-white/10 px-4 py-3">
          {project.deadline && (
            <p className="text-xs text-neutral-400">Project deadline · {project.deadline}</p>
          )}
          {project.next_action && (
            <p className="whitespace-pre-wrap text-sm">
              <span className="text-neutral-400">Next action · </span>
              {project.next_action}
            </p>
          )}
          {upcoming.length > 0 && (
            <div className="flex flex-wrap items-center gap-2" aria-label="Due or next">
              <span className="text-xs text-neutral-400">Due or next</span>
              {upcoming.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={button + " min-w-0"}
                  onClick={() => {
                    setSelection(item.id);
                    setAdding(false);
                    setConnecting(false);
                  }}
                >
                  <span className="truncate">{item.label}</span>
                  <span className="shrink-0 text-xs text-neutral-400">
                    {details.get(item.id)?.due ?? details.get(item.id)?.status}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="grid min-w-0 xl:grid-cols-[minmax(0,1fr)_16rem]">
        <FlowViewport
          width={32 + (layout.columns - 1) * column + cardWidth}
          height={32 + layout.rows * row}
        >
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
            {cards.map((card) => {
              const linked = visible.get(card.id)!.parent;
              if (!linked) return null;
              const from = positions.get(linked);
              if (!from) return null;
              const x = from.x + cardWidth,
                y = from.y + cardHeight / 2,
                end = card.y + cardHeight / 2,
                mid = (x + card.x) / 2;
              return (
                <path
                  key={card.id}
                  d={`M${x} ${y} C${mid} ${y}, ${mid} ${end}, ${card.x} ${end}`}
                  fill="none"
                  stroke={card.id === parent ? "#2CE3C0" : "#575757"}
                  strokeDasharray={card.id === "draft" ? "4 3" : undefined}
                  strokeWidth={1.5}
                />
              );
            })}
          </svg>
          {!items.size && !adding && (
            <button
              className={button + " m-4"}
              disabled={busy || project.status === "Archived"}
              onClick={() => {
                setDraftParent(root);
                setAdding(true);
              }}
            >
              Add your first node
            </button>
          )}
          {cards.map((card) => {
            const item = visible.get(card.id);
            const info = details.get(card.id);
            return (
              <button
                key={card.id}
                type="button"
                disabled={busy || card.id === "draft" || (connecting && descendants.has(card.id))}
                aria-pressed={(adding ? draftParent : parent) === card.id}
                onClick={() => select(card.id)}
                className="vault-flow-node absolute flex flex-col justify-center rounded-lg border border-white/20 bg-[#171717] px-3 text-left hover:border-white/50 aria-pressed:border-[#2CE3C0] focus-visible:outline-[#2CE3C0]"
                style={{
                  left: card.x,
                  top: card.y,
                  width: cardWidth,
                  height: cardHeight,
                  boxShadow: "inset 4px 0 " + flowStatusColor(item?.record),
                }}
              >
                <span className="flex items-center gap-2 text-xs capitalize text-neutral-400">
                  {item?.type ?? "Project"}
                  {item && (
                    <>
                      <Flag size={11} />
                      {item.priority}
                    </>
                  )}
                  {item?.task?.status === "completed" && <Check size={14} aria-label="Completed" />}
                </span>
                <span className="mt-1 line-clamp-2 break-words text-sm font-medium">
                  {item?.label ?? project.name}
                </span>
                {info?.status && (
                  <span className="mt-1 truncate text-xs text-[#2CE3C0]">{info.status}</span>
                )}
                {info?.timing.filter(Boolean).map((time, index) => (
                  <span key={index} className="truncate text-xs text-neutral-400">
                    {time}
                  </span>
                ))}
                {info?.amount && (
                  <span className="truncate text-xs text-neutral-300">{info.amount}</span>
                )}
                {(item?.task?.note ||
                  (item?.record && "description" in item.record && item.record.description) ||
                  (item?.record && "issued" in item.record && item.record.details?.notes)) && (
                  <span className="line-clamp-2 break-words text-xs text-neutral-400">
                    {item.task?.note ||
                      (item.record && "description" in item.record
                        ? item.record.description
                        : item.record && "issued" in item.record
                          ? item.record.details?.notes
                          : "")}
                  </span>
                )}
                {item?.record &&
                  "body" in item.record &&
                  item.record.kind !== "reference" &&
                  item.record.body && (
                    <span className="line-clamp-2 break-words text-xs text-neutral-400">
                      {item.record.body}
                    </span>
                  )}
              </button>
            );
          })}
        </FlowViewport>
        <aside className="min-w-0 space-y-3 border-t border-white/10 p-4 xl:border-l xl:border-t-0">
          <h3 className="break-words font-medium">
            {adding ? "New node" : (selected?.label ?? project.name)}
          </h3>
          {adding ? (
            <>
              <label className="block text-sm">
                Connect to
                <select
                  className={control}
                  aria-label="Connect to"
                  value={draft.parent}
                  onChange={(e) => setDraftParent(e.target.value)}
                >
                  <option value="">No connection</option>
                  {Array.from(items.values()).map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.label}
                    </option>
                  ))}
                </select>
              </label>
              <Editor
                action="flow-create"
                busy={busy}
                submit={async (a, b) => {
                  const saved = await submit(a, b);
                  if (saved) setAdding(false);
                  return saved;
                }}
                label="Create node"
                hidden={{ project_id: project.id, parent_id: draft.parent }}
              >
                <Field
                  name="kind"
                  label="Type"
                  options={[
                    { value: "task", label: "Task" },
                    { value: "client_request", label: "Client request" },
                    { value: "note", label: "Note" },
                    { value: "milestone", label: "Milestone" },
                  ]}
                />
                <Field name="name" label="Name" required />
                <Field name="description" label="Description" multiline />
                <Field name="priority" label="Priority" options={priorities} value="medium" />
                <Field name="date" label="Date" type="date" />
              </Editor>
              <button type="button" className={button} onClick={() => setAdding(false)}>
                Cancel
              </button>
            </>
          ) : selected ? (
            <>
              {selected.record && (
                <FlowRecordInspector
                  key={JSON.stringify(selected.record)}
                  record={selected.record}
                  data={data}
                  submit={submit}
                  busy={busy}
                  download={download}
                />
              )}
              <p className="text-sm text-neutral-400">
                {selected.parent
                  ? "Connected to " + (items.get(selected.parent)?.label ?? "node")
                  : "No connection"}
              </p>
              {connecting ? (
                <>
                  <p role="status" className="text-sm">
                    Choose the node to connect this one to.
                  </p>
                  <button className={button} onClick={() => setConnecting(false)}>
                    Cancel
                  </button>
                </>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {items.size > descendants.size && (
                    <button className={button} disabled={busy} onClick={() => setConnecting(true)}>
                      Connect to…
                    </button>
                  )}
                  {selected.parent && (
                    <button className={button} disabled={busy} onClick={() => void saveLink(root)}>
                      Disconnect
                    </button>
                  )}
                </div>
              )}
              <label className="block text-sm">
                Priority
                <select
                  className={control}
                  aria-label="Priority"
                  value={selected.priority}
                  disabled={busy}
                  onChange={(e) => void saveLink(selected.parent, e.target.value as Priority)}
                >
                  {priorities.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex flex-wrap items-center gap-3">
                {["note", "milestone"].includes(selected.type) && (
                  <button
                    className="vault-secondary-button"
                    disabled={busy}
                    onClick={() =>
                      void submit("flow-convert", {
                        project_id: project.id,
                        id: selected.id.slice(6),
                      })
                    }
                  >
                    Convert to task
                  </button>
                )}
                <RemoveRecord
                  busy={busy}
                  submit={submit}
                  action={
                    selected.id.startsWith("invoice:")
                      ? "invoice-unlink"
                      : selected.id.split(":")[0] + "-remove"
                  }
                  id={selected.id.slice(selected.id.indexOf(":") + 1)}
                  projectId={project.id}
                  name={selected.label}
                  consequence={
                    selected.task && !selected.task.parent_id
                      ? "Its steps will also be deleted."
                      : ""
                  }
                />
                {selected.task && (
                  <button
                    className="vault-secondary-button"
                    disabled={busy}
                    onClick={() =>
                      void submit("task-status", {
                        id: selected.task!.id,
                        project_id: project.id,
                        status: selected.task!.status === "completed" ? "open" : "completed",
                      })
                    }
                  >
                    <ListChecks size={15} />
                    {selected.task.status === "completed" ? "Reopen" : "Mark complete"}
                  </button>
                )}
              </div>
            </>
          ) : (
            <p className="text-sm text-neutral-400">
              {items.size
                ? "Select a node to change its connection or priority."
                : "Add the first task, client request, note or milestone."}
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
