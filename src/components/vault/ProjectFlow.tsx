import { useMemo, useState } from "react";
import { Check, Flag, GitBranch, ListChecks, Plus } from "lucide-react";
import {
  priorities,
  type Priority,
  type Project,
  type StudioData,
  type TaskRecord,
} from "@/lib/studio-model";
import { Editor, Field, RemoveRecord, button, type Submit } from "./StudioFields";

type Item = {
  id: string;
  label: string;
  type: string;
  parent: string;
  priority: Priority;
  task?: TaskRecord;
};
const root = "";
const cardWidth = 210,
  cardHeight = 76,
  column = 258,
  row = 96;

function projectItems(project: Project, data: StudioData) {
  const items = new Map<string, Item>();
  const metadata = new Map(data.flow.map((node) => [node.id, node]));
  function add(id: string, label: string, type: string, task?: TaskRecord) {
    const node = metadata.get(id);
    items.set(id, {
      id,
      label,
      type,
      parent: node ? (node.parent_id ?? root) : task?.parent_id ? "task:" + task.parent_id : root,
      priority: task?.priority ?? node?.priority ?? "medium",
      task,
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
  for (const e of data.entries) add("entry:" + e.id, e.title, e.kind);
  for (const t of data.transactions)
    add("transaction:" + t.id, t.description || t.amount + " " + t.currency, t.kind);
  for (const i of data.invoices)
    if (i.project_id === project.id)
      add("invoice:" + i.id, "#" + i.number + " · " + i.client, "Invoice");
  return items;
}

export function ProjectFlow({
  data,
  project,
  submit,
  busy,
}: {
  data: StudioData;
  project: Project;
  submit: Submit;
  busy: boolean;
}) {
  const [selection, setSelection] = useState(root);
  const [adding, setAdding] = useState(false);
  const items = useMemo(() => projectItems(project, data), [project, data]);
  const selected = items.get(selection);
  const parent = selected?.id ?? root;
  const children = new Map<string, Item[]>();
  for (const item of items.values()) {
    const key = items.has(item.parent) ? item.parent : root;
    const group = children.get(key) ?? [];
    group.push(item);
    children.set(key, group);
  }
  for (const group of children.values())
    group.sort(
      (a, b) =>
        priorities.indexOf(b.priority) - priorities.indexOf(a.priority) ||
        a.label.localeCompare(b.label),
    );
  const cards = [{ id: root, x: 16, y: 16 }];
  const counts = [1];
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const depth = (card.x - 16) / column + 1;
    for (const child of children.get(card.id) ?? []) {
      const index = counts[depth] ?? 0;
      cards.push({ id: child.id, x: 16 + depth * column, y: 16 + index * row });
      counts[depth] = index + 1;
    }
  }
  const positions = new Map(cards.map((card) => [card.id, card]));
  const descendants = new Set([parent]);
  for (const card of cards.slice(1))
    if (descendants.has(items.get(card.id)!.parent)) descendants.add(card.id);
  function select(id: string) {
    setSelection(id);
    setAdding(false);
  }
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-white/10">
      <header className="flex items-center justify-between gap-3 border-b border-white/10 p-4">
        <h2 className="flex items-center gap-2 font-semibold">
          <GitBranch size={16} />
          Project flow
        </h2>
        <button
          className={button}
          disabled={busy || project.status === "Archived"}
          onClick={() => setAdding(true)}
        >
          <Plus size={15} />
          Add node
        </button>
      </header>
      <div className="grid min-w-0 xl:grid-cols-[minmax(0,1fr)_16rem]">
        <div
          role="region"
          aria-label="Project flow diagram"
          tabIndex={0}
          className="max-h-[65vh] min-h-56 overflow-auto bg-[#101010]"
          style={{
            backgroundImage: "radial-gradient(#303030 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          <div
            className="relative"
            style={{
              width: 32 + (counts.length - 1) * column + cardWidth,
              height: 32 + Math.max(...counts) * row,
            }}
          >
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
              {cards.slice(1).map((card) => {
                const from = positions.get(items.get(card.id)!.parent) ?? cards[0];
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
                    strokeWidth={1.5}
                  />
                );
              })}
            </svg>
            {cards.map((card) => {
              const item = items.get(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  aria-pressed={parent === card.id}
                  onClick={() => select(card.id)}
                  className="absolute flex flex-col justify-center rounded-lg border border-white/20 bg-[#171717] px-3 text-left hover:border-white/50 aria-pressed:border-[#2CE3C0] focus-visible:outline-[#2CE3C0]"
                  style={{ left: card.x, top: card.y, width: cardWidth, height: cardHeight }}
                >
                  <span className="flex items-center gap-2 text-xs capitalize text-neutral-400">
                    {item?.type ?? "Project"}
                    {item && (
                      <>
                        <Flag size={11} />
                        {item.priority}
                      </>
                    )}
                    {item?.task?.status === "completed" && (
                      <Check size={14} aria-label="Completed" />
                    )}
                  </span>
                  <span className="mt-1 line-clamp-2 text-sm font-medium">
                    {item?.label ?? project.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <aside className="min-w-0 space-y-3 border-t border-white/10 p-4 xl:border-l xl:border-t-0">
          <h3 className="break-words font-medium">
            {adding ? "New node" : (selected?.label ?? project.name)}
          </h3>
          {adding ? (
            <>
              <p className="text-sm text-neutral-400">
                Connected to {selected?.label ?? project.name}
              </p>
              <Editor
                action="flow-create"
                busy={busy}
                submit={async (a, b) => {
                  const saved = await submit(a, b);
                  if (saved) setAdding(false);
                  return saved;
                }}
                label="Create node"
                hidden={{ project_id: project.id, parent_id: parent }}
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
                <Field name="priority" label="Priority" options={priorities} value="medium" />
                <Field name="date" label="Date" type="date" />
              </Editor>
              <button type="button" className={button} onClick={() => setAdding(false)}>
                Cancel
              </button>
            </>
          ) : selected ? (
            <>
              <Editor
                key={[selected.id, selected.parent, selected.priority].join("|")}
                action="flow-connect"
                submit={submit}
                busy={busy}
                hidden={{ id: selected.id, project_id: project.id }}
                label="Save connection"
              >
                <Field
                  name="parent_id"
                  label="Connected to"
                  value={selected.parent}
                  options={[
                    { value: root, label: project.name },
                    ...Array.from(items.values())
                      .filter((item) => !descendants.has(item.id))
                      .map((item) => ({ value: item.id, label: item.type + " · " + item.label })),
                  ]}
                />
                <Field
                  name="priority"
                  label="Priority"
                  options={priorities}
                  value={selected.priority}
                />
              </Editor>
              {["note", "milestone"].includes(selected.type) && (
                <button
                  className={button}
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
                  selected.task && !selected.task.parent_id ? "Its steps will also be deleted." : ""
                }
              />
              {selected.task && (
                <button
                  className={button}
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
