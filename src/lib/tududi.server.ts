import { openTask, type Task } from "./studio-model";
import { StudioInputError } from "./studio-validation";

export class TududiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

// Contract reviewed against Tududi v2.1.6 (9d48f26ca34f5b6905473f79670dbc6d6e01288b).
export async function tududi(
  path: string,
  method = "GET",
  body?: object,
  fetcher = fetch,
): Promise<unknown> {
  const origin = process.env.TUDUDI_URL;
  const token = process.env.TUDUDI_API_TOKEN;
  if (!origin || !token) throw new TududiError("Tududi is not configured.");
  const base = new URL(origin);
  if (
    base.protocol !== "https:" &&
    !(base.protocol === "http:" && ["localhost", "127.0.0.1"].includes(base.hostname))
  ) {
    throw new TududiError("Tududi requires an HTTPS URL.");
  }
  let response: Response;
  try {
    response = await fetcher(new URL("/api/v1" + path, base), {
      method,
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      headers: { authorization: "Bearer " + token, "content-type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new TududiError("Tududi is unavailable. Check the connection before retrying.");
  }
  if (!response.ok)
    throw new TududiError("Tududi request failed (" + response.status + ").", response.status);
  return response.json().catch(() => {
    throw new TududiError("Tududi returned an invalid response.");
  });
}

export function normalizeTask(value: unknown): Task {
  const task = value as Partial<Task> | null;
  if (
    !task ||
    typeof task.uid !== "string" ||
    typeof task.name !== "string" ||
    typeof task.status !== "number" ||
    !Number.isSafeInteger(task.project_id)
  ) {
    throw new TududiError("Tududi returned an unexpected task.");
  }
  return {
    uid: task.uid,
    name: task.name,
    status: task.status,
    project_id: task.project_id!,
    note: typeof task.note === "string" ? task.note : "",
    due_date: typeof task.due_date === "string" ? task.due_date.slice(0, 10) : null,
    priority: typeof task.priority === "number" ? task.priority : 0,
    is_blocked: task.is_blocked === true,
    subtasks: Array.isArray(task.subtasks) ? task.subtasks : [],
  };
}

export async function tududiTasks(projectIds: number[], view = "all") {
  if (!projectIds.length) return [];
  const ids = new Set(projectIds);
  const { tasks } = (await tududi("/tasks?type=" + encodeURIComponent(view))) as {
    tasks?: unknown[];
  };
  if (!Array.isArray(tasks)) throw new TududiError("Tududi returned an unexpected task list.");
  return tasks
    .filter(
      (task) =>
        task &&
        typeof task === "object" &&
        "project_id" in task &&
        ids.has(Number(task.project_id)),
    )
    .map(normalizeTask);
}

export async function completeTududiTask(task: Task) {
  if (task.status === 2) return task;
  if (!openTask(task)) throw new StudioInputError("This task is archived or cancelled.");
  return normalizeTask(
    await tududi("/task/" + encodeURIComponent(task.uid), "PATCH", { status: 2 }),
  );
}
