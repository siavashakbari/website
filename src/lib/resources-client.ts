import { queryOptions } from "@tanstack/react-query";
import { requireVaultToken } from "./supabase-client";
import type { Resource } from "./resources";

type SearchResults = { items: Resource[]; more: boolean };
const pageSize = 24;

export async function requestResource<T>(
  query: URLSearchParams,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("authorization", "Bearer " + (await requireVaultToken()));
  const response = await fetch("/api/resources?" + query, { ...init, headers });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Resources are unavailable.");
  return data;
}

export function resourcesQuery(query = "", page = 0) {
  return queryOptions({
    queryKey: ["vault-resources", query, page],
    queryFn: ({ signal }) =>
      requestResource<SearchResults>(
        new URLSearchParams({ q: query, offset: String(page * pageSize) }),
        { signal },
      ),
    staleTime: 5000,
  });
}
