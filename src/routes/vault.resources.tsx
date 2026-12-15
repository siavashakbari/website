import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Pencil, Plus, Search, X } from "lucide-react";
import {
  button,
  control,
  primary,
  RemoveRecord,
  projectManagementLink,
} from "@/components/vault/ProjectManagementFields";
import { resourceLimits, type Resource } from "@/lib/resources";
import { requireVaultToken } from "@/lib/supabase-client";

export const Route = createFileRoute("/vault/resources")({
  component: Resources,
  head: () => ({ meta: [{ title: "Resources | Vault" }] }),
});

const pageSize = 24;
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "Asia/Tehran" });
type SearchResults = { items: Resource[]; more: boolean };
type Change = { id?: string; data?: Record<string, FormDataEntryValue> };

async function request<T>(query: URLSearchParams, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("authorization", "Bearer " + (await requireVaultToken()));
  const response = await fetch("/api/resources?" + query, { ...init, headers });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Resources are unavailable.");
  return data;
}

function Resources() {
  const cache = useQueryClient();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({ query: "", page: 0 });
  const [editing, setEditing] = useState<Resource | "new" | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(
      () =>
        setFilter((previous) =>
          previous.query === search.trim() ? previous : { query: search.trim(), page: 0 },
        ),
      200,
    );
    return () => window.clearTimeout(timer);
  }, [search]);

  const { data, isPending, error } = useQuery({
    queryKey: ["vault-resources", filter.query, filter.page],
    queryFn: ({ signal }) =>
      request<SearchResults>(
        new URLSearchParams({ q: filter.query, offset: String(filter.page * pageSize) }),
        { signal },
      ),
    refetchInterval: 15000,
  });
  const change = useMutation({
    mutationFn: ({ id, data }: Change) =>
      request<Resource | { deleted: boolean }>(new URLSearchParams(id ? { id } : {}), {
        method: !data ? "DELETE" : id ? "PATCH" : "POST",
        headers: data ? { "content-type": "application/json" } : undefined,
        body: data ? JSON.stringify(data) : undefined,
      }),
    onSuccess: async (_saved, { id, data: values }) => {
      setNotice(values ? "Resource saved." : "Resource deleted.");
      if (values || (typeof editing === "object" && editing?.id === id)) setEditing(null);
      if ((!id || (!values && data?.items.length === 1)) && filter.page > 0) {
        setFilter((previous) => ({ ...previous, page: values ? 0 : previous.page - 1 }));
      }
      await cache.invalidateQueries({ queryKey: ["vault-resources"] });
    },
  });
  const showEditor = (item: Resource | "new" | null) => {
    change.reset();
    setNotice("");
    setEditing(item);
  };
  const edit = editing === "new" ? null : editing;

  return (
    <section className="space-y-6" aria-labelledby="resources-heading">
      <header className="vault-page-header">
        <h1 id="resources-heading" className="vault-page-title">
          Resources
        </h1>
        <button
          type="button"
          className="vault-primary-button"
          disabled={change.isPending || editing === "new"}
          onClick={() => showEditor("new")}
        >
          <Plus size={16} aria-hidden="true" /> Add resource
        </button>
      </header>

      <label className="relative block max-w-xl">
        <span className="sr-only">Search resources</span>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
          aria-hidden="true"
        />
        <input
          type="search"
          className={control + " pl-9"}
          value={search}
          maxLength={resourceLimits.search}
          placeholder="Search resources by name, description, or tag"
          onChange={(event) => setSearch(event.currentTarget.value)}
        />
      </label>

      {editing && (
        <form
          key={edit?.id ?? "new"}
          className="max-w-3xl space-y-4 rounded-xl border border-white/10 bg-[#121212] p-4 sm:p-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (!change.isPending)
              change.mutate({
                id: edit?.id,
                data: Object.fromEntries(new FormData(event.currentTarget)),
              });
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-medium">{edit ? "Edit resource" : "New resource"}</h2>
            <button
              type="button"
              aria-label="Close editor"
              className="vault-icon-button"
              disabled={change.isPending}
              onClick={() => showEditor(null)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <label className="block space-y-1 text-sm text-neutral-300">
            <span>Link, website address, or name</span>
            <input
              name="name"
              autoFocus
              required
              className={control}
              maxLength={resourceLimits.name}
              defaultValue={edit?.name}
            />
          </label>
          <label className="block space-y-1 text-sm text-neutral-300">
            <span>Description</span>
            <textarea
              name="description"
              rows={6}
              className={control}
              maxLength={resourceLimits.description}
              defaultValue={edit?.description}
            />
          </label>
          <label className="block space-y-1 text-sm text-neutral-300">
            <span>Tags (separated by commas)</span>
            <input
              name="tags"
              className={control}
              maxLength={resourceLimits.tags}
              defaultValue={edit?.tags.join(", ")}
            />
          </label>
          <button type="submit" className={primary} disabled={change.isPending}>
            {change.isPending ? "Saving…" : "Save resource"}
          </button>
        </form>
      )}

      {notice && (
        <p role="status" className="text-sm text-[#2CE3C0]">
          {notice}
        </p>
      )}
      {(change.error || error) && (
        <p role="alert" className="text-sm text-red-300">
          {(change.error || error)?.message}
        </p>
      )}
      {isPending && (
        <p role="status" className="text-sm text-neutral-400">
          Loading resources…
        </p>
      )}
      {data?.items.length === 0 && (
        <p className="text-sm text-neutral-400">
          {filter.query ? "No resources match your search." : "No resources saved yet."}
        </p>
      )}
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {data?.items.map((item) => (
          <article
            key={item.id}
            className="min-w-0 space-y-3 rounded-xl border border-white/10 bg-[#121212] p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <h2 className="text-lg font-semibold leading-snug [overflow-wrap:anywhere]">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={projectManagementLink}
                    >
                      {item.name} <ExternalLink size={13} className="inline" aria-hidden="true" />
                    </a>
                  ) : (
                    item.name
                  )}
                </h2>
                <time
                  dateTime={item.created_at}
                  className="block text-xs tabular-nums text-neutral-400"
                >
                  {dateFormat.format(new Date(item.created_at))}
                </time>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  aria-label={"Edit " + item.name}
                  title="Edit resource"
                  className="vault-icon-button"
                  disabled={change.isPending}
                  onClick={() => {
                    showEditor(item);
                  }}
                >
                  <Pencil size={15} aria-hidden="true" />
                </button>
                <RemoveRecord
                  action="resource-delete"
                  id={item.id}
                  name={item.name}
                  busy={change.isPending}
                  submit={async () => {
                    setNotice("");
                    try {
                      await change.mutateAsync({ id: item.id });
                      return true;
                    } catch {
                      return false;
                    }
                  }}
                />
              </div>
            </div>
            {item.description && (
              <div className="whitespace-pre-wrap text-sm text-neutral-300 [overflow-wrap:anywhere]">
                {item.description}
              </div>
            )}
            {item.tags.length > 0 && (
              <ul aria-label="Tags" className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <li key={tag}>
                    <button
                      type="button"
                      className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-[#2CE3C0] hover:bg-white/10"
                      onClick={() => setSearch(tag)}
                    >
                      {tag}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
      {(filter.page > 0 || data?.more) && (
        <nav aria-label="Resource results" className="flex items-center gap-2">
          <button
            type="button"
            className={button}
            disabled={filter.page === 0}
            onClick={() => setFilter({ ...filter, page: filter.page - 1 })}
          >
            Previous
          </button>
          <span className="px-2 text-sm text-neutral-400">Page {filter.page + 1}</span>
          <button
            type="button"
            className={button}
            disabled={!data?.more}
            onClick={() => setFilter({ ...filter, page: filter.page + 1 })}
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}
