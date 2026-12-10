import {
  resourceDescription,
  resourceName,
  resourceTags,
  searchResources,
} from "./resources.server";
import { result, type ProjectManagementDb } from "./project-management.server";
import { field, uuid } from "./project-management-validation";
import { resourceLimits } from "./resources";

export const addResourceButton = "Add a thing I want to remember";
export const searchResourcesButton = "Search all the things I want to remember";

type Session = {
  id: string;
  stage: "name" | "description" | "tags" | "preview" | "search" | "results";
  name: string;
  url: string | null;
  description: string;
  tags: string[];
  query: string;
  last_update: number;
};

const table = (db: ProjectManagementDb) => db.from("vault_resource_telegram_sessions");
const expires = () => new Date(Date.now() + 30 * 60 * 1000).toISOString();
const cancel = (session: Session) => ({
  text: "Cancel",
  callback_data: "resource-cancel:" + session.id,
});
const pageSize = 4;

async function resultsPage(db: ProjectManagementDb, session: Session, page: number) {
  const { items, more } = await searchResources(db, session.query, page * pageSize, pageSize);
  const groups = items.map((item) =>
    [
      item.name === item.url ? "" : item.name.slice(0, 180),
      item.url,
      item.description.slice(0, 180),
      item.tags.length && item.tags.join(", ").slice(0, 180),
    ]
      .filter(Boolean)
      .join("\n"),
  );
  const messages: string[] = [];
  let text = items.length ? "Resources matching “" + session.query + "”" : "No resources found.";
  for (const group of groups) {
    if (text.length + group.length + 2 > 3900) {
      messages.push(text);
      text = group;
    } else text += "\n\n" + group;
  }
  const nav = [];
  if (page > 0)
    nav.push({ text: "Previous", callback_data: "resource-page:" + session.id + ":" + (page - 1) });
  if (more)
    nav.push({ text: "Next", callback_data: "resource-page:" + session.id + ":" + (page + 1) });
  return { text, messages, buttons: nav.length ? [nav] : undefined, resource: true };
}

export async function resourceTelegramMessage(
  db: ProjectManagementDb,
  chat: string,
  update: number,
  message: string,
) {
  const input = message.trim();
  if (input === addResourceButton || input === searchResourcesButton) {
    const stage = input === addResourceButton ? "name" : "search";
    const started = result<boolean>(
      await db.rpc("vault_start_resource_prompt", {
        chat,
        next_stage: stage,
        update_number: update,
      }),
    );
    if (!started) return { text: "Use the latest prompt to continue.", resource: true };
    return {
      text:
        stage === "name"
          ? "Send the link, website address, or name."
          : "Send what you want to search for.",
      resource: true,
    };
  }
  if (/^\/(?:cancel|start)(?:@\w+)?$/i.test(input)) {
    result(await table(db).delete().eq("chat_id", chat).lt("last_update", update));
    if (input.toLowerCase().startsWith("/cancel")) return { text: "Cancelled.", resource: true };
    return;
  }
  if (input.startsWith("/") || ["Projects", "My tasks", "Complete a task"].includes(input)) return;

  const session = result<Session | null>(
    await table(db)
      .select()
      .eq("chat_id", chat)
      .gt("expires_at", new Date().toISOString())
      .maybeSingle(),
  );
  if (!session || session.stage === "results") return;
  if (session.last_update >= update)
    return { text: "Use the latest prompt to continue.", resource: true };

  const advance = async (values: Partial<Session>) =>
    result<{ id: string } | null>(
      await table(db)
        .update({ ...values, last_update: update, expires_at: expires() })
        .eq("chat_id", chat)
        .eq("id", session.id)
        .eq("last_update", session.last_update)
        .select("id")
        .maybeSingle(),
    );
  const moved = { text: "Use the latest prompt to continue.", resource: true };

  switch (session.stage) {
    case "name":
      if (!(await advance({ ...resourceName(input), stage: "description" }))) return moved;
      return { text: "Send the description. Send a dash (– or -) to skip.", resource: true };
    case "description": {
      const description = /^[-–]$/.test(input) ? "" : resourceDescription(input);
      if (!(await advance({ description, stage: "tags" }))) return moved;
      return {
        text: "Send the tags separated by commas. Send a dash (– or -) to skip.",
        resource: true,
      };
    }
    case "tags": {
      const tags = /^[-–]$/.test(input) ? [] : resourceTags(input);
      if (!(await advance({ tags, stage: "preview" }))) return moved;
      const preview = ["Resource preview", session.name, session.description, tags.join(", ")]
        .filter(Boolean)
        .join("\n\n");
      const chunks = preview.match(/[\s\S]{1,1900}/gu) ?? [];
      return {
        messages: chunks.slice(0, -1),
        text: chunks.at(-1) ?? "Resource preview",
        buttons: [
          [
            { text: "Accept", callback_data: "resource-save:" + session.id },
            { text: "Decline", callback_data: "resource-cancel:" + session.id },
          ],
        ],
        resource: true,
      };
    }
    case "preview":
      return {
        text: "Tap Accept or Decline on the preview.",
        buttons: [[cancel(session)]],
        resource: true,
      };
    case "search": {
      const query = field(input, "the search", resourceLimits.search, true);
      if (!(await advance({ query, stage: "results" }))) return moved;
      return resultsPage(db, { ...session, query }, 0);
    }
  }
}

export async function resourceTelegramCallback(
  db: ProjectManagementDb,
  chat: string,
  action: string,
  id: string,
  page: string,
) {
  const draftId = uuid(id);
  const expired = { text: "This resource prompt has expired or was already used.", resource: true };
  if (action === "resource-save") {
    const saved = result<boolean>(
      await db.rpc("vault_confirm_resource", { chat, draft_id: draftId }),
    );
    return saved ? { text: "Saved to Resources.", resource: true } : expired;
  }
  const matching = () =>
    table(db)
      .select()
      .eq("chat_id", chat)
      .eq("id", draftId)
      .gt("expires_at", new Date().toISOString());
  if (action === "resource-cancel") {
    const removed = result<{ id: string } | null>(
      await table(db)
        .delete()
        .eq("chat_id", chat)
        .eq("id", draftId)
        .gt("expires_at", new Date().toISOString())
        .select("id")
        .maybeSingle(),
    );
    return removed ? { text: "Resource discarded.", resource: true } : expired;
  }
  if (action === "resource-page" && /^\d{1,8}$/.test(page)) {
    const session = result<Session | null>(await matching().eq("stage", "results").maybeSingle());
    if (session) return resultsPage(db, session, Number(page));
  }
  return expired;
}
