import { requireVaultToken } from "./supabase-client";
import type { StudioData } from "./studio-model";

export async function studioRequest(
  query = "",
  data?: FormData | Record<string, unknown>,
  signal?: AbortSignal,
) {
  const token = await requireVaultToken();
  const body = data instanceof FormData ? data : data ? JSON.stringify(data) : undefined;
  const response = await fetch("/api/studio" + query, {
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
    throw new Error(detail?.error || "Studio request failed. Try again.");
  }
  return response;
}

export async function getStudio(
  section: string,
  project?: string,
  signal?: AbortSignal,
): Promise<StudioData> {
  const query = new URLSearchParams({ section });
  if (project) query.set("project", project);
  return (await studioRequest("?" + query, undefined, signal)).json();
}

export async function studioDownload(query: string, filename?: string) {
  const response = await studioRequest("?" + query);
  const url = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download =
    filename ||
    response.headers.get("content-disposition")?.match(/filename="([^"]+)"/)?.[1] ||
    "studio-download";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
