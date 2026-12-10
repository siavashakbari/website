import { resourceLimits, type Resource } from "./resources";
import { result, type ProjectManagementDb } from "./project-management.server";
import { field, ProjectManagementInputError, uuid } from "./project-management-validation";

export function resourceName(value: unknown): Pick<Resource, "name" | "url"> {
  const name = field(value, "the link or name", resourceLimits.name, true);
  const looksLikeDomain = /^(?:[\p{L}\p{N}-]+\.)+[\p{L}]{2,}(?::\d+)?(?:[/?#]\S*)?$/u.test(name);
  if (!/^https?:\/\//i.test(name) && !looksLikeDomain) return { name, url: null };
  try {
    const url = new URL(looksLikeDomain ? "https://" + name : name);
    if (!url.username && !url.password && url.href.length <= resourceLimits.name) {
      return { name, url: url.href };
    }
  } catch {
    // Report invalid URLs through the same validation message.
  }
  throw new ProjectManagementInputError("Enter a valid website address.");
}

export function resourceDescription(value: unknown) {
  return field(value, "the description", resourceLimits.description);
}

export function resourceTags(value: unknown) {
  const raw = field(value, "the tags", resourceLimits.tags);
  const unique = new Map<string, string>();
  for (const tag of raw
    .split(/[,،]/u)
    .map((tag) => tag.trim())
    .filter(Boolean)) {
    if (!unique.has(tag.toLowerCase())) unique.set(tag.toLowerCase(), tag);
  }
  const tags = [...unique.values()];
  if (tags.length > 24 || tags.some((tag) => tag.length > 40))
    throw new ProjectManagementInputError("Use up to 24 tags, with 40 characters per tag.");
  return tags;
}

export async function searchResources(
  db: ProjectManagementDb,
  query: unknown,
  offset: number,
  limit: number,
) {
  const search = field(query, "the search", resourceLimits.search);
  const rows = result<Resource[]>(
    await db.rpc("vault_search_resources", {
      search_query: search,
      page_start: offset,
      page_size: limit + 1,
    }),
  );
  return { items: rows.slice(0, limit), more: rows.length > limit };
}

export async function saveResource(
  db: ProjectManagementDb,
  data: Record<string, unknown>,
  id?: string,
) {
  const values = {
    ...resourceName(data.name),
    description: resourceDescription(data.description),
    tags: resourceTags(data.tags),
  };
  const resources = db.from("vault_resources");
  const query = id ? resources.update(values).eq("id", uuid(id)) : resources.insert(values);
  return result<Resource | null>(await query.select().maybeSingle());
}

export async function deleteResource(db: ProjectManagementDb, id: string) {
  result(await db.from("vault_resources").delete().eq("id", uuid(id)));
}
