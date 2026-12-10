import { projectManagementDb, takeRateLimit } from "./project-management.server";

export async function readPublicForm(request: Request, limit: number): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) return text + decoder.decode();
      bytes += chunk.value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function limitTelegramForm(form: "contact" | "brand-discovery") {
  const allowed = await takeRateLimit(projectManagementDb(), "public-form-" + form, 12);
  return allowed
    ? null
    : Response.json(
        { success: false, error: "Too many submissions. Please try again in a minute." },
        { status: 429, headers: { "retry-after": "60" } },
      );
}
