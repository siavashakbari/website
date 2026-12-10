import { requireVaultToken } from "./supabase-client";
import type { ProjectManagementData } from "./project-management-model";

export async function projectManagementRequest(
  query = "",
  data?: FormData | Record<string, unknown>,
  signal?: AbortSignal,
) {
  const token = await requireVaultToken();
  const body = data instanceof FormData ? data : data ? JSON.stringify(data) : undefined;
  const response = await fetch("/api/project-management" + query, {
    method: data ? "POST" : "GET",
    signal,
    cache: "no-store",
    headers: {
      authorization: "Bearer " + token,
      ...(typeof body === "string" ? { "content-type": "application/json" } : {}),
    },
    body,
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    throw new Error(detail?.error || "Project Management request failed. Try again.");
  }
  return response;
}

export async function getProjectManagement(
  section: string,
  project?: string,
  signal?: AbortSignal,
): Promise<ProjectManagementData> {
  const query = new URLSearchParams({ section });
  if (project) query.set("project", project);
  return (await projectManagementRequest("?" + query, undefined, signal)).json();
}

export async function projectManagementDownload(query: string, filename?: string) {
  const response = await projectManagementRequest("?" + query);
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download =
    filename ||
    response.headers.get("content-disposition")?.match(/filename="([^"]+)"/)?.[1] ||
    "project-management-download";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
