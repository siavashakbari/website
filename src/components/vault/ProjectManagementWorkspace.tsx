import { Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  getProjectManagement,
  projectManagementDownload,
  projectManagementRequest,
} from "@/lib/project-management-client";
import {
  activeProject,
  financeTotals,
  localDay,
  nextAction,
  openTask,
  priorities,
  projectStatuses,
  projectManagementSections,
  taskStatusLabels,
  utcReminderSchedule,
  type Entry,
  type Project,
  type ProjectManagementData,
  type TaskRecord,
} from "@/lib/project-management-model";
import { ProjectFlow } from "./ProjectFlow";
import { TransactionEdit } from "./FlowRecord";
import {
  RemoveRecord,
  Editor,
  Field,
  button,
  projectManagementLink,
  type Submit,
} from "./ProjectManagementFields";

const projectOptions = (projects: Project[]) => [
  { value: "", label: "Choose a project" },
  ...projects.map((project) => ({ value: project.id, label: project.name })),
];

const panel = "min-w-0 space-y-4 rounded-xl border border-white/10 bg-[#121212] p-4 sm:p-5";
const muted = "text-sm text-neutral-400";
const titleClass = "text-lg font-semibold leading-snug tracking-tight [overflow-wrap:anywhere]";
const emptyOption = { value: "", label: "None" };
const todayLabel = (data: ProjectManagementData) => localDay(data.settings.timezone);
const errorText = (error: unknown) =>
  error instanceof Error ? error.message : "Project Management request failed.";

function ProjectLink({ project }: { project: Project }) {
  return (
    <Link
      className={projectManagementLink}
      to="/vault/project-management/projects/$projectId"
      params={{ projectId: project.id }}
    >
      {project.name}
    </Link>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={panel}>
      <h2 className={titleClass}>{title}</h2>
      {children}
    </section>
  );
}

type ViewProps = { data: ProjectManagementData; submit: Submit; busy: boolean };
type Download = (query: string, filename?: string) => Promise<void>;

export function ProjectManagementWorkspace({
  section,
  projectId,
}: {
  section: string;
  projectId?: string;
}) {
  const navigate = useNavigate();
  const [newClientId, setNewClientId] = useState("");
  const [data, setData] = useState<ProjectManagementData | null>(null);
  const [telegramUrl, setTelegramUrl] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const refresh = useRef<AbortController>(null);
  const load = useCallback(
    async (showError = true) => {
      refresh.current?.abort();
      const controller = new AbortController();
      refresh.current = controller;
      try {
        const snapshot = await getProjectManagement(section, projectId, controller.signal);
        if (!controller.signal.aborted) setData(snapshot);
        return true;
      } catch (error) {
        if (!controller.signal.aborted && showError) setError(errorText(error));
        return false;
      }
    },
    [section, projectId],
  );

  useEffect(() => {
    const onFocus = () => {
      if (!inFlight.current) void load(false);
    };
    void load();
    const timer = projectId
      ? window.setInterval(() => {
          if (!document.hidden) onFocus();
        }, 20000)
      : undefined;
    window.addEventListener("focus", onFocus);
    return () => {
      refresh.current?.abort();
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [load, projectId]);

  const submit: Submit = async (action, body) => {
    if (inFlight.current) return false;
    inFlight.current = true;
    setBusy(true);
    setStatus("");
    setError("");
    try {
      const request = body instanceof FormData ? body : { ...body, action };
      const result = await (await projectManagementRequest("", request)).json();
      if (action === "project" && !(body instanceof FormData) && !body.id && result?.id) {
        void navigate({
          to: "/vault/project-management/projects/$projectId",
          params: { projectId: result.id },
        });
        return true;
      }
      if (action === "project-remove" && projectId) {
        void navigate({
          to: "/vault/project-management/$section",
          params: { section: "projects" },
        });
        return true;
      }
      if (action === "client" && !(body instanceof FormData) && !body.id && result?.id)
        setNewClientId(result.id);
      if (result?.telegramDelivered === false)
        setStatus(
          (result.kind === "note" ? "Note saved. " : "Task saved. ") +
            (result.telegramMessage || "Telegram delivery could not be confirmed."),
        );
      else if (result?.telegramDelivered === true)
        setStatus(
          result.kind === "note"
            ? "Note saved and sent to Telegram."
            : "Task saved and sent to Telegram.",
        );
      else if (result?.status === "already claimed")
        setStatus("Today’s briefing already has a delivery record.");
      else if (action === "telegram-connect") {
        setTelegramUrl(result.url);
        setStatus("Open Telegram and press Start within 10 minutes to connect your private chat.");
      } else if (action.endsWith("-remove")) setStatus("Deleted.");
      else if (action.startsWith("digest-")) setStatus("Briefing sent.");
      else setStatus("Saved.");
      await load();
      return true;
    } catch (error) {
      setError(errorText(error));
      return false;
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  const download: Download = async (query, filename) => {
    setError("");
    try {
      await projectManagementDownload(query, filename);
    } catch (error) {
      setError(errorText(error));
    }
  };

  const project = data?.projects.find((item) => item.id === projectId);
  const props = data ? { data, submit, busy } : null;
  const heading =
    project?.name ??
    projectManagementSections.find(([key]) => key === section)?.[1] ??
    "Project Management";
  return (
    <div className="space-y-6">
      <div className="vault-page-header">
        <h1 className="vault-page-title">{heading}</h1>
        <button
          type="button"
          className={button}
          disabled={busy}
          onClick={() => {
            setError("");
            void load();
          }}
        >
          Refresh
        </button>
      </div>
      {telegramUrl && section === "settings" && (
        <a className={projectManagementLink} href={telegramUrl} target="_blank" rel="noreferrer">
          Open my bot in Telegram
        </a>
      )}
      {status && (
        <p role="status" className="text-sm text-[#2CE3C0]">
          {status}
        </p>
      )}
      {error && (
        <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </p>
      )}
      {!data && !error && (
        <p role="status" className={muted}>
          Loading Project Management…
        </p>
      )}
      {props &&
        (projectId ? (
          project ? (
            <ProjectDetail {...props} project={project} download={download} />
          ) : (
            <p>Project was not found.</p>
          )
        ) : (
          <>
            {section === "overview" && <Overview {...props} />}
            {section === "projects" && <Projects {...props} download={download} />}
            {section === "tasks" && <Tasks {...props} />}
            {section === "finance" && <Finance {...props} download={download} />}
            {section === "clients" && <Clients {...props} newClientId={newClientId} />}
            {section === "inbox" && <Inbox {...props} />}
            {section === "settings" && <SettingsView {...props} download={download} />}
          </>
        ))}
    </div>
  );
}

function Overview(props: ViewProps) {
  const { data, submit, busy } = props;
  const day = todayLabel(data);
  const activeIds = new Set(data.projects.filter(activeProject).map((project) => project.id));
  const tasks = data.tasks.filter((task) => activeIds.has(task.project_id) && openTask(task));
  const active = data.projects.filter(activeProject);
  const due = tasks.filter((task) => task.due_date && task.due_date <= day);
  const deadlines = active
    .filter((project) => project.deadline && project.deadline >= day)
    .sort((a, b) => a.deadline!.localeCompare(b.deadline!));
  const outstanding = data.invoices.filter(
    (invoice) => invoice.status !== "Cancelled" && invoice.outstanding !== "0.00",
  );
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Section title="Quick capture">
        <Editor
          action="inbox"
          label="Send to Inbox"
          submit={submit}
          busy={busy}
          reset
          fields={[{ name: "body", label: "Note", multiline: true, required: true }]}
        />
      </Section>
      <Section title="Today and overdue">
        {data.taskError ? (
          <p className={muted}>{data.taskError}</p>
        ) : due.length ? (
          <ul className="space-y-2">
            {due.slice(0, 10).map((task) => (
              <li key={task.id} className="text-sm">
                {task.name} <span className={muted}>· {task.due_date}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={muted}>No tasks due.</p>
        )}
        <Link
          className={projectManagementLink}
          to="/vault/project-management/$section"
          params={{ section: "tasks" }}
        >
          Open Tasks
        </Link>
        <details>
          <summary className="cursor-pointer text-sm">Quick task</summary>
          <div className="pt-3">
            <TaskEditor {...props} />
          </div>
        </details>
      </Section>
      <Section title="Active projects">
        {active.length ? (
          <ul className="space-y-3">
            {active.map((project) => (
              <li key={project.id}>
                <ProjectLink project={project} /> <span className={muted}>· {project.status}</span>
                <p className={muted}>{nextAction(project, tasks) || "No next action set."}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className={muted}>No active projects.</p>
        )}
      </Section>
      <Section title="Upcoming deadlines and payments">
        {deadlines.length ? (
          <ul className="space-y-2">
            {deadlines.slice(0, 6).map((project) => (
              <li key={project.id}>
                <ProjectLink project={project} />{" "}
                <span className={muted}>· {project.deadline}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={muted}>No upcoming deadlines.</p>
        )}
        {data.invoiceError && <p className={muted}>{data.invoiceError}</p>}
        <ul className="space-y-2">
          {outstanding.slice(0, 6).map((invoice) => (
            <li key={invoice.id} className="text-sm">
              #{invoice.number} · {invoice.client} · {invoice.outstanding} {invoice.currency}
              {invoice.due_date && " · " + invoice.due_date}
            </li>
          ))}
        </ul>
        <ul className="space-y-2">
          {data.transactions
            .filter((item) => item.kind === "income" && item.status === "Expected")
            .slice(0, 6)
            .map((item) => (
              <li key={item.id} className="text-sm">
                {item.amount} {item.currency} expected · {item.expected_date || item.date}
              </li>
            ))}
        </ul>
      </Section>
    </div>
  );
}

function TaskEditor({
  data,
  submit,
  busy,
  project,
  task,
  clientRequest = false,
}: ViewProps & {
  project?: Project;
  task?: ProjectManagementData["tasks"][number];
  clientRequest?: boolean;
}) {
  const eligible = data.projects.filter((item) => item.status !== "Archived");
  if (data.taskError)
    return <p className={muted}>Tasks will be editable when the database is available.</p>;
  if (!project && !eligible.length)
    return <p className={muted}>Create a Project Management project to start adding tasks.</p>;
  if (project?.status === "Archived" && !task)
    return <p className={muted}>Reopen this project to add tasks.</p>;
  return (
    <Editor
      action={task ? "task-edit" : "task-create"}
      submit={submit}
      busy={busy}
      label={task ? "Save changes" : clientRequest ? "Add request" : "Add task"}
      reset={!task}
      hidden={{
        ...(project ? { project_id: project.id } : {}),
        ...(task ? { id: task.id } : {}),
        ...(clientRequest && !task ? { kind: "client_request", status: "waiting" } : {}),
      }}
    >
      {!project && (
        <Field name="project_id" label="Project" options={projectOptions(eligible)} required />
      )}
      <Field
        name="name"
        label={clientRequest ? "What do you need from the client?" : "Task"}
        value={task?.name}
        required
      />
      <Field name="note" label="Description" value={task?.note} multiline />
      <div className="grid grid-cols-2 gap-3">
        <Field name="due_date" label="Due date" value={task?.due_date} type="date" />
        <Field
          name="priority"
          label="Priority"
          value={task?.priority ?? "medium"}
          options={priorities}
        />
      </div>
      {!task && !clientRequest && (
        <>
          <Field
            name="status"
            label="Status"
            value="open"
            options={[
              { value: "open", label: "Open" },
              { value: "waiting", label: "Waiting" },
            ]}
          />
          <Field name="subtasks" label="Steps (one per line)" multiline />
        </>
      )}
    </Editor>
  );
}

function SubtaskCheckbox({
  task,
  busy,
  submit,
}: {
  task: TaskRecord;
  busy: boolean;
  submit: Submit;
}) {
  const [pending, setPending] = useState<boolean | null>(null);
  const checked = pending ?? !openTask(task);

  async function toggle(complete: boolean) {
    setPending(complete);
    try {
      await submit("task-status", {
        id: task.id,
        project_id: task.project_id,
        status: complete ? "completed" : "open",
      });
    } finally {
      setPending(null);
    }
  }

  return (
    <label className="inline-flex min-h-10 cursor-pointer items-center gap-2">
      <input
        type="checkbox"
        className="size-4 accent-[#2CE3C0]"
        checked={checked}
        disabled={busy || pending !== null}
        onChange={(event) => void toggle(event.target.checked)}
      />
      <span className={checked ? "line-through text-neutral-400" : ""}>{task.name}</span>
    </label>
  );
}

function Tasks({
  data,
  submit,
  busy,
  project,
  clientRequests = false,
}: ViewProps & { project?: Project; clientRequests?: boolean }) {
  const [view, setView] = useState("Open");
  const [target, setTarget] = useState(project?.id ?? "");
  const projectId = project?.id ?? target;
  const today = todayLabel(data);
  const archivedIds = new Set(
    data.projects.filter((item) => item.status === "Archived").map((item) => item.id),
  );
  const relevant = data.tasks.filter((task) =>
    projectId ? task.project_id === projectId : !archivedIds.has(task.project_id),
  );
  relevant.sort(
    (a, b) =>
      priorities.indexOf(b.priority) - priorities.indexOf(a.priority) ||
      (a.due_date ?? "9999").localeCompare(b.due_date ?? "9999"),
  );
  const tasks = relevant.filter((task) => {
    if (project && (task.kind === "client_request") !== clientRequests) return false;
    if (view === "Completed") return task.status === "completed";
    if (!openTask(task)) return false;
    if (view === "Waiting") return task.status === "waiting";
    if (view === "Today") return task.due_date === today;
    if (view === "Overdue") return task.due_date && task.due_date < today;
    if (view === "Upcoming") return task.due_date && task.due_date > today;
    return true;
  });
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <Section title={clientRequests ? "Client requests" : "Tasks"}>
        {data.taskError && <p className={muted}>{data.taskError}</p>}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Task views">
          {(project
            ? ["Open", "Completed"]
            : ["Today", "Upcoming", "Overdue", "Waiting", "Open", "Completed"]
          ).map((name) => (
            <button
              type="button"
              key={name}
              className={button + " aria-pressed:border-[#2CE3C0] aria-pressed:text-[#2CE3C0]"}
              aria-pressed={view === name}
              onClick={() => setView(name)}
            >
              {clientRequests && name === "Completed" ? "Received" : name}
            </button>
          ))}
        </div>
        {!project && (
          <label className="block text-sm">
            Project filter{" "}
            <select
              className="ml-2 rounded bg-[#151515] p-2"
              value={target}
              onChange={(event) => setTarget(event.target.value)}
            >
              <option value="">All projects</option>
              {data.projects.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {tasks.length ? (
          <ul className="divide-y divide-white/10">
            {tasks.map((task) => {
              const owner = data.projects.find((item) => item.id === task.project_id);
              return (
                <li key={task.id} className="space-y-2 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium">{task.name}</p>
                      <p className={muted}>
                        {[
                          !project && owner?.name,
                          task.due_date,
                          taskStatusLabels[task.status],
                          task.priority,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {!clientRequests && openTask(task) && (
                        <button
                          type="button"
                          className={button}
                          disabled={busy}
                          onClick={() =>
                            void submit("task-status", {
                              id: task.id,
                              project_id: task.project_id,
                              status: task.status === "waiting" ? "open" : "waiting",
                            })
                          }
                        >
                          {task.status === "waiting" ? "Resume" : "Set waiting"}
                        </button>
                      )}
                      <button
                        type="button"
                        className={button}
                        disabled={busy}
                        onClick={() =>
                          void submit("task-status", {
                            id: task.id,
                            project_id: task.project_id,
                            status: openTask(task)
                              ? "completed"
                              : clientRequests
                                ? "waiting"
                                : "open",
                          })
                        }
                      >
                        {openTask(task)
                          ? clientRequests
                            ? "Mark received"
                            : "Complete"
                          : "Reopen"}
                      </button>
                    </div>
                  </div>
                  {task.note && <p className={muted}>{task.note}</p>}
                  {task.subtasks.length > 0 && (
                    <ul className="space-y-1 pl-2 text-sm">
                      {task.subtasks.map((item) => (
                        <li key={item.id}>
                          <SubtaskCheckbox task={item} busy={busy} submit={submit} />
                          <RemoveRecord
                            busy={busy}
                            submit={submit}
                            action="task-remove"
                            id={item.id}
                            projectId={item.project_id}
                            name={item.name}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                  {owner && (
                    <details>
                      <summary className="cursor-pointer text-sm">
                        Edit {clientRequests ? "request" : "task"}
                      </summary>
                      <div className="pt-3">
                        <TaskEditor
                          key={JSON.stringify(task)}
                          data={data}
                          submit={submit}
                          busy={busy}
                          project={owner}
                          clientRequest={task.kind === "client_request"}
                          task={task}
                        />
                        <RemoveRecord
                          busy={busy}
                          submit={submit}
                          action="task-remove"
                          id={task.id}
                          projectId={task.project_id}
                          name={task.name}
                          consequence="Its steps will also be deleted."
                        />
                      </div>
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className={muted}>
            {clientRequests ? "No requests in this view." : "No tasks in this view."}
          </p>
        )}
      </Section>
      <Section title={clientRequests ? "New request" : "New task"}>
        <TaskEditor
          data={data}
          submit={submit}
          busy={busy}
          project={project}
          clientRequest={clientRequests}
        />
      </Section>
    </div>
  );
}

function ProjectEditor({
  data,
  submit,
  busy,
  project,
  clientId,
}: ViewProps & { project?: Project; clientId?: string }) {
  const [template, setTemplate] = useState("");
  const initial = data.templates.find((item) => item.id === template);
  const fields = data.clients.map((client) => ({ value: client.id, label: client.name }));
  return (
    <Editor
      action="project"
      submit={submit}
      busy={busy}
      label={project ? "Save project" : "Create project"}
      hidden={project ? { id: project.id } : clientId ? { client_id: clientId } : undefined}
      reset={!project}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field name="name" label="Project name" value={project?.name} required />
        {!clientId && (
          <Field
            name="client_id"
            label="Client"
            value={project?.client_id}
            required
            options={[{ value: "", label: "Choose a client" }, ...fields]}
          />
        )}
        <Field name="project_type" label="Discipline" value={project?.project_type} required />
        <Field
          name="start_date"
          label="Start date"
          value={project?.start_date ?? todayLabel(data)}
          required
          type="date"
        />
        <Field name="deadline" label="Deadline" value={project?.deadline} type="date" />
        <Field
          name="status"
          label="Status"
          value={project?.status ?? "Planned"}
          options={projectStatuses}
        />
        <Field
          name="priority"
          label="Priority"
          value={project?.priority ?? "medium"}
          options={priorities}
        />
        <Field name="next_action" label="Pinned next action" value={project?.next_action} />
      </div>
      <Field name="brief" label="Brief" value={project?.brief} multiline />
      {!project && (
        <label className="block space-y-1 text-xs text-neutral-300">
          Project template
          <select
            className="ml-3 rounded bg-[#151515] p-2 text-sm"
            value={template}
            onChange={(event) => setTemplate(event.target.value)}
          >
            <option value="">No template</option>
            {data.templates.map((item) => (
              <option value={item.id} key={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <details open={initial ? true : undefined} className="space-y-3">
        <summary className="cursor-pointer text-sm">Scope, deliverables and contract</summary>
        <Field
          key={template}
          name="deliverables"
          label="Deliverables"
          value={project?.deliverables ?? initial?.workflow}
          multiline
        />
        <Field name="scope" label="Scope" value={project?.scope} multiline />
        <div className="grid gap-3 sm:grid-cols-3">
          <Field
            name="contract_amount"
            label="Contract amount"
            value={project?.contract_amount ?? "0"}
          />
          <Field name="currency" label="Currency" value={project?.currency ?? "TOMAN"} required />
          <Field
            name="expected_payment_date"
            label="Expected payment"
            type="date"
            value={project?.expected_payment_date}
          />
        </div>
      </details>
    </Editor>
  );
}

function Exports({ project, download }: { project: Project; download: Download }) {
  const [mode, setMode] = useState("client");
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="text-sm">
        Export mode{" "}
        <select
          className="ml-2 rounded bg-[#151515] p-2"
          value={mode}
          onChange={(event) => setMode(event.target.value)}
        >
          <option value="client">Client-safe</option>
          <option value="internal">Internal archive</option>
        </select>
      </label>
      {["html", "pdf"].map((format) => (
        <button
          type="button"
          className={button}
          key={format}
          onClick={() =>
            void download(
              new URLSearchParams({ export: "1", project: project.id, format, mode }).toString(),
            )
          }
        >
          {format.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Projects(props: ViewProps & { download: Download }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <Section title="All projects">
        {props.data.projects.length ? (
          <ul className="divide-y divide-white/10">
            {props.data.projects.map((project) => (
              <li key={project.id} className="space-y-2 py-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <ProjectLink project={project} />{" "}
                    <span className={muted}>
                      · {project.status}
                      {project.deadline ? " · " + project.deadline : ""}
                    </span>
                  </div>
                  <RemoveRecord
                    {...props}
                    action="project-remove"
                    id={project.id}
                    name={project.name}
                    consequence="Its tasks, requests, files, payments and invoice links will be removed."
                  />
                </div>
                <details>
                  <summary className="cursor-pointer text-sm">Export</summary>
                  <div className="pt-2">
                    <Exports project={project} download={props.download} />
                  </div>
                </details>
              </li>
            ))}
          </ul>
        ) : (
          <p className={muted}>No Project Management projects yet.</p>
        )}
      </Section>
      <Section title="New project">
        {props.data.clients.length ? (
          <ProjectEditor {...props} />
        ) : (
          <>
            <p className={muted}>Add your first client to create a project.</p>
            <ClientEditor {...props} />
          </>
        )}
      </Section>
    </div>
  );
}

function ProjectDetail(props: ViewProps & { project: Project; download: Download }) {
  const { project, data, submit, busy } = props;
  const [tab, setTab] = useState("Flow");
  const client = data.clients.find((item) => item.id === project.client_id);
  return (
    <div className="space-y-4">
      <p className={muted}>
        <Link
          to="/vault/project-management/$section"
          params={{ section: "clients" }}
          hash={client?.id}
          className={projectManagementLink}
        >
          {client?.name ?? "Clients"}
        </Link>
        {" / "}
        {project.status}
        {project.deadline && " / Due " + project.deadline}
      </p>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[10rem_minmax(0,1fr)]">
        <nav
          className="flex gap-1 overflow-x-auto border-b border-white/10 pb-2 lg:flex-col lg:border-b-0 lg:border-r lg:pr-3"
          aria-label="Project sections"
        >
          {[
            "Flow",
            "Tasks",
            "Client requests",
            "Timeline",
            "Invoices & payments",
            "Files & Notes",
            "Moodboard",
            "Details",
          ].map((name) => (
            <button
              type="button"
              key={name}
              className="shrink-0 rounded-lg px-3 py-2.5 text-left text-sm text-neutral-400 hover:bg-white/5 aria-pressed:bg-[#2CE3C0]/10 aria-pressed:text-[#2CE3C0]"
              aria-pressed={tab === name}
              onClick={() => setTab(name)}
            >
              {name}
            </button>
          ))}
        </nav>
        <div className="min-w-0">
          {tab === "Flow" && <ProjectFlow {...props} />}
          {tab === "Details" && (
            <Section title="Project overview">
              <p className={muted}>
                {[
                  client?.name,
                  project.project_type,
                  project.status,
                  project.start_date,
                  project.deadline,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {project.brief && <p className="whitespace-pre-wrap">{project.brief}</p>}
              {project.deliverables && (
                <p className="whitespace-pre-wrap text-sm">{project.deliverables}</p>
              )}
              <p>Next action · {nextAction(project, data.tasks) || "None set"}</p>
              <Exports project={project} download={props.download} />
              <details>
                <summary className="cursor-pointer text-sm">Edit project</summary>
                <div className="pt-3">
                  <ProjectEditor key={JSON.stringify(project)} {...props} />
                </div>
              </details>
              <div className="flex flex-wrap items-center gap-3">
                <RemoveRecord
                  {...props}
                  action="project-remove"
                  id={project.id}
                  name={project.name}
                  consequence="Its tasks, requests, files, payments and invoice links will be removed. Invoice documents stay in the generator."
                />
                {project.status !== "Archived" && (
                  <button
                    type="button"
                    disabled={busy}
                    className="vault-secondary-button"
                    onClick={() => {
                      if (window.confirm("Archive " + project.name + "?"))
                        void submit("project-archive", { id: project.id });
                    }}
                  >
                    Archive project
                  </button>
                )}
              </div>
            </Section>
          )}
          {tab === "Tasks" && <Tasks key="tasks" {...props} />}
          {tab === "Client requests" && <Tasks key="client-requests" {...props} clientRequests />}
          {tab === "Moodboard" && <ProjectEntries {...props} mode="board" />}
          {tab === "Files & Notes" && <ProjectEntries {...props} mode="files" />}
          {tab === "Timeline" && (
            <>
              <ProjectEntries {...props} key="timeline" mode="timeline" />
              <Section title="Recent activity">
                {data.activity.length ? (
                  <ul className="space-y-2">
                    {data.activity.map((item) => (
                      <li className={muted} key={item.id}>
                        {item.created_at.slice(0, 10)} ·{" "}
                        {item.action
                          .replace(/^studio_/, "")
                          .replace(":", " · ")
                          .replaceAll("_", " ")}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={muted}>No recorded activity.</p>
                )}
              </Section>
            </>
          )}
          {tab === "Invoices & payments" && <Finance {...props} />}
        </div>
      </div>
    </div>
  );
}

function BoardImage({ item }: { item: Entry }) {
  const [image, setImage] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    let url = "";
    void projectManagementRequest("?asset=" + item.id, undefined, controller.signal)
      .then((response) => response.blob())
      .then((blob) => {
        if (controller.signal.aborted) return;
        url = URL.createObjectURL(blob);
        setImage(url);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [item.id]);
  return image ? (
    <a href={image} target="_blank" rel="noreferrer" aria-label={"Open image: " + item.title}>
      <img
        src={image}
        alt={item.title}
        className="h-48 w-full rounded-lg bg-[#151515] object-contain"
      />
    </a>
  ) : (
    <p className={muted}>{failed ? "Image unavailable." : "Loading image…"}</p>
  );
}

function ProjectEntries({
  data,
  project,
  submit,
  busy,
  mode,
  download,
}: ViewProps & {
  project: Project;
  mode: "board" | "files" | "timeline";
  download: Download;
}) {
  const [kind, setKind] = useState(mode === "timeline" ? "milestone" : "note");
  const isBoard = mode === "board";
  const items = data.entries
    .filter((item) =>
      (isBoard
        ? ["board"]
        : mode === "files"
          ? ["note", "reference", "file"]
          : ["milestone", "time"]
      ).includes(item.kind),
    )
    .sort((a, b) =>
      isBoard
        ? a.position - b.position
        : mode === "timeline"
          ? (a.date ?? "9999").localeCompare(b.date ?? "9999")
          : 0,
    );
  return (
    <div className="space-y-4">
      <Section title={isBoard ? "Moodboard" : mode === "files" ? "Files & Notes" : "Timeline"}>
        {!items.length && (
          <p className={muted}>{isBoard ? "Add the first reference image." : "No entries yet."}</p>
        )}
        {mode === "timeline" && (
          <p className={muted}>
            Time logged · {items.reduce((sum, item) => sum + (item.minutes ?? 0), 0)} minutes
          </p>
        )}
        <ul className={isBoard ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3"}>
          {items.map((item) => (
            <li key={item.id} className="space-y-2 rounded-lg border border-white/10 p-3">
              {isBoard && <BoardImage item={item} />}
              <p className="break-words font-medium">{item.title}</p>
              {item.date && (
                <p className={muted}>
                  {item.date}
                  {item.minutes ? " · " + item.minutes + " min" : ""}
                </p>
              )}
              {item.kind === "reference" ? (
                <a
                  href={item.body}
                  target="_blank"
                  rel="noreferrer"
                  className={projectManagementLink}
                >
                  Open reference
                </a>
              ) : (
                item.body && (
                  <p className="whitespace-pre-wrap break-words text-sm text-neutral-300">
                    {item.body}
                  </p>
                )
              )}
              {item.kind === "file" && (
                <button
                  type="button"
                  className={button}
                  onClick={() => void download("asset=" + item.id, item.title)}
                >
                  Download
                </button>
              )}
              {isBoard && (
                <details>
                  <summary className="cursor-pointer text-sm">Edit image</summary>
                  <div className="space-y-2 pt-2">
                    <Editor
                      action="board-caption"
                      submit={submit}
                      busy={busy}
                      hidden={{ id: item.id }}
                      fields={[
                        { name: "title", label: "Caption", value: item.title, required: true },
                      ]}
                    />
                    <Editor
                      action="board-order"
                      submit={submit}
                      busy={busy}
                      hidden={{ id: item.id }}
                      fields={[
                        {
                          name: "position",
                          label: "Position",
                          value: item.position,
                          type: "number",
                          required: true,
                        },
                      ]}
                      label="Save order"
                    />
                  </div>
                </details>
              )}
              <RemoveRecord
                busy={busy}
                submit={submit}
                action="entry-remove"
                id={item.id}
                name={item.title}
              />
            </li>
          ))}
        </ul>
      </Section>
      {(isBoard || mode === "files") && (
        <Section title={isBoard ? "Upload reference image" : "Upload file"}>
          <Editor
            action="asset"
            upload
            submit={submit}
            busy={busy}
            reset
            label="Upload"
            hidden={{ project_id: project.id, kind: isBoard ? "board" : "file" }}
            fields={[
              { name: "title", label: isBoard ? "Caption" : "Display name" },
              {
                name: "file",
                label: "File (up to 3 MB)",
                type: "file",
                required: true,
                accept: isBoard ? "image/png,image/jpeg,image/webp" : undefined,
              },
            ]}
          />
        </Section>
      )}
      {!isBoard && (
        <Section title="New entry">
          <label className="block text-sm">
            Type{" "}
            <select
              className="ml-2 rounded bg-[#151515] p-2"
              value={kind}
              onChange={(event) => setKind(event.target.value)}
            >
              {mode === "files" ? (
                <>
                  <option value="note">Note</option>
                  <option value="reference">Reference link</option>
                </>
              ) : (
                <>
                  <option value="milestone">Milestone</option>
                  <option value="time">Time log</option>
                </>
              )}
            </select>
          </label>
          <Editor
            key={kind}
            action="entry"
            submit={submit}
            busy={busy}
            reset
            hidden={{ project_id: project.id, kind }}
          >
            <Field name="title" label="Title" required />
            <Field
              name="body"
              label={kind === "reference" ? "Link" : "Details"}
              type={kind === "reference" ? "url" : undefined}
              multiline={kind !== "reference"}
              required={kind === "reference"}
            />
            {mode === "timeline" && (
              <Field name="date" label="Date" type="date" value={todayLabel(data)} required />
            )}
            {kind === "time" && <Field name="minutes" label="Minutes" type="number" required />}
          </Editor>
        </Section>
      )}
    </div>
  );
}

function ClientEditor({
  submit,
  busy,
  client,
}: ViewProps & { client?: ProjectManagementData["clients"][number] }) {
  return (
    <Editor
      action="client"
      submit={submit}
      busy={busy}
      hidden={client ? { id: client.id } : undefined}
      label={client ? "Save client" : "Add client"}
      reset={!client}
      fields={[
        { name: "name", label: "Client name", value: client?.name, required: true },
        { name: "email", label: "Email", type: "email", value: client?.email },
        { name: "notes", label: "Notes", multiline: true, value: client?.notes },
      ]}
    />
  );
}

function Clients({ newClientId, ...props }: ViewProps & { newClientId: string }) {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="space-y-4">
        {!props.data.clients.length && (
          <p className={muted}>Add a client to start their first project.</p>
        )}
        {props.data.clients.map((client) => {
          const projects = props.data.projects.filter((project) => project.client_id === client.id);
          return (
            <section
              id={client.id}
              key={client.id}
              className={panel}
              aria-labelledby={"client-" + client.id}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 id={"client-" + client.id} className={titleClass}>
                    {client.name}
                  </h2>
                  {client.email && <p className={muted}>{client.email}</p>}
                </div>
                <RemoveRecord
                  {...props}
                  action="client-remove"
                  id={client.id}
                  name={client.name}
                  consequence={
                    projects.length
                      ? "This also deletes all " +
                        projects.length +
                        " linked projects and their records."
                      : ""
                  }
                />
              </div>
              {projects.length > 0 && (
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {projects.map((project) => (
                    <li key={project.id} className="flex flex-wrap justify-between gap-2 py-2.5">
                      <ProjectLink project={project} />
                      <span className={muted}>
                        {project.status}
                        {project.deadline && " · " + project.deadline}
                      </span>
                      <RemoveRecord
                        {...props}
                        action="project-remove"
                        id={project.id}
                        name={project.name}
                        consequence="Its tasks, requests, files, payments and invoice links will be removed."
                      />
                    </li>
                  ))}
                </ul>
              )}
              <details open={client.id === newClientId ? true : undefined}>
                <summary className="cursor-pointer text-sm font-medium text-[#2CE3C0]">
                  New project
                </summary>
                <div className="pt-3">
                  <ProjectEditor {...props} clientId={client.id} />
                </div>
              </details>
              <details>
                <summary className="cursor-pointer text-sm text-neutral-300">
                  Edit client profile
                </summary>
                <div className="pt-3">
                  <ClientEditor {...props} client={client} />
                </div>
              </details>
            </section>
          );
        })}
      </div>
      <Section title="New client">
        <ClientEditor {...props} />
      </Section>
    </div>
  );
}

function Inbox({ data, submit, busy }: ViewProps) {
  return (
    <div className="space-y-4">
      <Section title="Quick capture">
        <Editor
          action="inbox"
          submit={submit}
          busy={busy}
          reset
          fields={[{ name: "body", label: "Note", multiline: true, required: true }]}
          label="Capture"
        />
      </Section>
      <Section title="Unsorted">
        {data.inbox
          .filter((item) => !item.processed_at)
          .map((item) => (
            <article key={item.id} className="space-y-3 border-t border-white/10 pt-3">
              <p className="whitespace-pre-wrap">{item.body}</p>
              <details>
                <summary className="cursor-pointer text-sm">Move to project note</summary>
                <div className="pt-3">
                  <Editor
                    action="inbox-convert"
                    submit={submit}
                    busy={busy}
                    label="Create note"
                    hidden={{ id: item.id, kind: "note" }}
                    fields={[
                      {
                        name: "project_id",
                        label: "Project",
                        options: projectOptions(data.projects),
                        required: true,
                      },
                    ]}
                  />
                </div>
              </details>
              <details>
                <summary className="cursor-pointer text-sm">Convert to task or reminder</summary>
                <div className="pt-3">
                  <Editor
                    action="inbox-convert"
                    submit={submit}
                    busy={busy}
                    label="Create task"
                    hidden={{ id: item.id, kind: "task" }}
                    fields={[
                      {
                        name: "project_id",
                        label: "Project",
                        options: projectOptions(
                          data.projects.filter((project) => project.status !== "Archived"),
                        ),
                        required: true,
                      },
                      { name: "name", label: "Task title", required: true },
                      { name: "due_date", label: "Due date", type: "date" },
                    ]}
                  />
                </div>
              </details>
              <button
                className={button}
                type="button"
                disabled={busy}
                onClick={() => void submit("inbox-done", { id: item.id })}
              >
                Mark processed
              </button>
              <RemoveRecord
                busy={busy}
                submit={submit}
                action="inbox-remove"
                id={item.id}
                name="capture"
              />
            </article>
          ))}
        {!data.inbox.some((item) => !item.processed_at) && <p className={muted}>Inbox is empty.</p>}
      </Section>
    </div>
  );
}

function Finance({
  data,
  submit,
  busy,
  project,
  download,
}: ViewProps & { project?: Project; download: Download }) {
  const [filter, setFilter] = useState("");
  const today = todayLabel(data);
  const [month, setMonth] = useState(today.slice(0, 7));
  const target = project?.id || filter;
  const records = data.transactions.filter((item) => !target || item.project_id === target);
  const invoices = data.invoices.filter((item) => !target || item.project_id === target);
  const unlinkedInvoices = data.invoices.filter((item) => !item.project_id);
  const csvProject = project ? "&project=" + encodeURIComponent(project.id) : "";
  const allowedInvoices = data.invoices.filter(
    (item) =>
      item.project_id && item.status !== "Cancelled" && (!target || item.project_id === target),
  );
  const unpaid = invoices.filter(
    (item) => item.status !== "Cancelled" && item.outstanding !== "0.00",
  );
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Link to="/vault/project-management/finance/invoices" className={button}>
          Invoice generator
        </Link>
        <button
          type="button"
          className={button}
          onClick={() => void download("csv=invoices" + csvProject)}
        >
          Invoices CSV
        </button>
        <button
          type="button"
          className={button}
          onClick={() => void download("csv=transactions" + csvProject)}
        >
          Transactions CSV
        </button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Section title={project ? "Project finance" : "Finance overview"}>
          {!project && (
            <label className="block text-sm">
              Project filter{" "}
              <select
                className="ml-2 rounded bg-[#151515] p-2"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="">All projects</option>
                {data.projects.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="block text-sm">
            Summary month{" "}
            <input
              className="ml-2 rounded bg-[#151515] p-2"
              type="month"
              value={month}
              onChange={(event) => setMonth(event.target.value)}
            />
          </label>
          {project && (
            <p className={muted}>
              Contract · {project.contract_amount} {project.currency}
              {project.expected_payment_date && " · expected " + project.expected_payment_date}
            </p>
          )}
          <ul className="space-y-1 text-sm">
            {financeTotals(records.filter((item) => item.date.startsWith(month))).map((row) => (
              <li key={row.currency}>
                {row.currency} · Received {row.income} · Expenses {row.expense} · Net {row.net} ·
                Expected {row.expected}
              </li>
            ))}
          </ul>
          <p className={muted}>
            {unpaid.length} outstanding invoice{unpaid.length === 1 ? "" : "s"}
          </p>
          {data.invoiceError && <p className={muted}>{data.invoiceError}</p>}
        </Section>
        <Section title="Record a transaction">
          <Editor
            action="transaction"
            submit={submit}
            busy={busy}
            label="Save transaction"
            reset
            hidden={project ? { project_id: project.id } : undefined}
          >
            {!project && (
              <Field
                name="project_id"
                label="Project"
                options={projectOptions(data.projects)}
                required
              />
            )}
            <div className="grid grid-cols-2 gap-3">
              <Field name="kind" label="Type" value="income" options={["income", "expense"]} />
              <Field
                name="status"
                label="Status"
                value="Recorded"
                options={["Recorded", "Expected", "Cancelled"]}
              />
              <Field name="amount" label="Amount" required />
              <Field
                name="currency"
                label="Currency"
                value={project?.currency ?? "TOMAN"}
                required
              />
              <Field name="date" label="Date" value={today} type="date" required />
              <Field name="expected_date" label="Expected date" type="date" />
            </div>
            <Field name="category" label="Category" placeholder="Production, equipment, travel…" />
            <Field name="description" label="Description" multiline />
            <Field
              name="invoice_id"
              label="Linked invoice"
              options={[
                emptyOption,
                ...allowedInvoices.map((invoice) => ({
                  value: invoice.id,
                  label: "#" + invoice.number + " · " + invoice.client,
                })),
              ]}
            />
          </Editor>
        </Section>
        <Section title="Invoices">
          {project && unlinkedInvoices.length > 0 && (
            <details>
              <summary className="cursor-pointer text-sm text-[#2CE3C0]">
                Link an existing invoice
              </summary>
              <div className="pt-3">
                <Editor
                  action="invoice-attach"
                  submit={submit}
                  busy={busy}
                  reset
                  label="Link invoice"
                  hidden={{ project_id: project.id, status: "Draft" }}
                  fields={[
                    {
                      name: "invoice_id",
                      label: "Invoice",
                      required: true,
                      options: [
                        { value: "", label: "Choose an invoice" },
                        ...unlinkedInvoices.map((item) => ({
                          value: item.id,
                          label:
                            "#" +
                            item.number +
                            " ? " +
                            item.client +
                            " ? " +
                            item.total +
                            " " +
                            item.currency,
                        })),
                      ],
                    },
                  ]}
                />
              </div>
            </details>
          )}
          {invoices.length ? (
            <ul className="space-y-3">
              {invoices.map((item) => (
                <li key={item.id} className="border-b border-white/10 pb-3">
                  <p>
                    #{item.number} · {item.client} · {item.status}
                  </p>
                  <p className={muted}>
                    {item.currency} · Total {item.total} · Paid {item.paid} · Outstanding{" "}
                    {item.outstanding}
                  </p>
                  <details className="mt-2">
                    <summary className="cursor-pointer text-sm">Project and payment status</summary>
                    {item.project_id && (
                      <RemoveRecord
                        busy={busy}
                        submit={submit}
                        action="invoice-unlink"
                        id={item.id}
                        projectId={item.project_id}
                        name={"invoice #" + item.number}
                      />
                    )}
                    <div className="pt-2">
                      <Editor
                        action={project ? "invoice-update" : "invoice-link"}
                        submit={submit}
                        busy={busy}
                        hidden={{
                          invoice_id: item.id,
                          ...(project ? { project_id: project.id } : {}),
                        }}
                        fields={[
                          ...(!project
                            ? [
                                {
                                  name: "project_id",
                                  label: "Project",
                                  options: projectOptions(data.projects),
                                  value: item.project_id,
                                  required: true,
                                },
                              ]
                            : []),
                          {
                            name: "status",
                            label: "State",
                            options: ["Draft", "Sent", "Cancelled"],
                            value: item.recorded_status,
                          },
                          {
                            name: "due_date",
                            label: "Due date",
                            value: item.due_date,
                            type: "date",
                          },
                        ]}
                      />
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          ) : (
            <p className={muted}>No matching invoices.</p>
          )}
        </Section>
        <Section title="Transactions">
          {records.length ? (
            <ul className="space-y-3">
              {records.map((item) => (
                <li key={item.id}>
                  <p className="text-sm">
                    {item.date} · {item.kind} · {item.amount} {item.currency} · {item.status}
                  </p>
                  <p className={muted}>
                    {[
                      data.projects.find((project) => project.id === item.project_id)?.name,
                      item.category,
                      item.description,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <details className="mt-2">
                    <summary className="cursor-pointer text-sm">Manage transaction</summary>
                    <RemoveRecord
                      busy={busy}
                      submit={submit}
                      action="transaction-remove"
                      id={item.id}
                      projectId={item.project_id}
                      name={item.amount + " " + item.currency + " transaction"}
                    />
                    <div className="pt-2">
                      <TransactionEdit
                        key={JSON.stringify(item)}
                        record={item}
                        data={data}
                        submit={submit}
                        busy={busy}
                      />
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          ) : (
            <p className={muted}>No matching transactions.</p>
          )}
        </Section>
      </div>
    </div>
  );
}

function SettingsView({ data, submit, busy, download }: ViewProps & { download: Download }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Section title="Telegram">
        <button
          type="button"
          className={button}
          disabled={busy}
          onClick={() => void submit("telegram-connect", {})}
        >
          Connect private Telegram chat
        </button>
        <Editor
          action="settings"
          submit={submit}
          busy={busy}
          fields={[
            {
              name: "timezone",
              label: "IANA timezone",
              value: data.settings.timezone,
              required: true,
            },
            {
              name: "reminder_hour",
              label: "Local reminder hour (0–23)",
              type: "number",
              value: data.settings.reminder_hour,
              required: true,
            },
          ]}
        />
        <p className={muted}>
          Vercel Cron expression for the saved time:{" "}
          <code>{utcReminderSchedule(data.settings)}</code>. Schedule changes require a deployment.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={button}
            disabled={busy}
            onClick={() => void submit("digest-test", {})}
          >
            Send test
          </button>
          <button
            type="button"
            className={button}
            disabled={busy}
            onClick={() => void submit("digest-retry", {})}
          >
            Send or retry today
          </button>
        </div>
        <ul className="space-y-1 text-sm text-neutral-400">
          {data.digests.slice(0, 7).map((record) => (
            <li key={record.id}>
              {record.id} · {record.status}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Backups">
        <p className={muted}>
          The backup contains private records and invoice data. Store it securely. Download private
          files separately.
        </p>
        <button type="button" className={button} onClick={() => void download("backup=1")}>
          Download Project Management backup
        </button>
      </Section>
      <Section title="Project templates">
        {data.templates.map((template) => (
          <details key={template.id} className="border-b border-white/10 pb-3">
            <summary className="cursor-pointer">{template.name}</summary>
            <div className="pt-3">
              <RemoveRecord
                busy={busy}
                submit={submit}
                action="template-remove"
                id={template.id}
                name={template.name}
              />
              <Editor
                action="template"
                submit={submit}
                busy={busy}
                hidden={{ id: template.id }}
                fields={[
                  { name: "name", label: "Name", value: template.name, required: true },
                  {
                    name: "workflow",
                    label: "Workflow",
                    value: template.workflow,
                    multiline: true,
                    required: true,
                  },
                ]}
              />
            </div>
          </details>
        ))}
        <Editor
          action="template"
          submit={submit}
          busy={busy}
          label="Add template"
          reset
          fields={[
            { name: "name", label: "New template name", required: true },
            { name: "workflow", label: "Workflow", multiline: true, required: true },
          ]}
        />
      </Section>
    </div>
  );
}
