import { studioDatabase } from "./database.server";
import { validateSnapshot, type ContentSnapshot } from "./published-store-core";
import { notifyIndexNow, preparePublishedSeo } from "./published-seo.server";

export interface BlobContentSnapshot {
  revision: number;
  content: ContentSnapshot;
}

export async function readPublishedContent(_fresh = false): Promise<BlobContentSnapshot> {
  const { data, error } = await studioDatabase()
    .from("studio_published_content")
    .select("revision,content")
    .eq("id", 1)
    .single();
  if (error || !data || !Number.isSafeInteger(data.revision))
    throw new Error("Missing published snapshot.");
  validateSnapshot(data.content);
  return { revision: data.revision, content: data.content };
}

export async function savePublishedContent(
  nextContent: ContentSnapshot,
  expectedRevision: number,
) {
  validateSnapshot(nextContent);
  const current = await readPublishedContent();
  const conflict = "Newer changes exist on the server. Reload before saving.";
  if (current.revision !== expectedRevision) throw new Error(conflict);
  const revision = expectedRevision + 1;
  const seo = preparePublishedSeo(current.content, nextContent, new Date().toISOString());
  const { data, error } = await studioDatabase()
    .from("studio_published_content")
    .update({ revision, content: seo.content })
    .eq("id", 1)
    .eq("revision", expectedRevision)
    .select("revision")
    .maybeSingle();
  if (error) throw new Error("Published content write failed.");
  if (!data) throw new Error(conflict);
  await notifyIndexNow(seo.paths);
  return revision;
}
