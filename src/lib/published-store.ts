import {
  commitSnapshot,
  PUBLIC_CONTENT_KEYS,
  validateSnapshot,
  type ContentSnapshot,
} from "./published-store-core";

async function requireVaultToken() {
  const auth = await import("./supabase-client");
  return auth.requireVaultToken();
}

const OUTBOX = "siavash_pending_public_content_v1";
export const CONTENT_STATUS_EVENT = "siavash_content_status";
let content: ContentSnapshot = {};
let revision = -1;
let generation = 0;
let dirty = false;
let saving = false;
let loading: Promise<void> | null = null;
let status = "Loading published content…";
const publicKeys = new Set<string>(PUBLIC_CONTENT_KEYS);

type PublishedSnapshot = { revision: number; content: ContentSnapshot };
declare global {
  var __getRequestPublishedSnapshot: (() => PublishedSnapshot | undefined) | undefined;
}

function requestSnapshot(): PublishedSnapshot | undefined {
  return typeof window === "undefined" ? globalThis.__getRequestPublishedSnapshot?.() : undefined;
}

export function getPublishedHydrationSnapshot(): PublishedSnapshot {
  return requestSnapshot() || { revision, content };
}

export function seedPublishedContent(snapshot: PublishedSnapshot) {
  if (typeof window === "undefined" || dirty || saving) return;
  if (snapshot.revision > revision) {
    validateSnapshot(snapshot.content);
    content = snapshot.content;
    revision = snapshot.revision;
  }
}

export function getContentStatus() {
  return status;
}
export function isContentReady() {
  return (requestSnapshot()?.revision ?? revision) >= 0;
}
function setStatus(message: string) {
  status = message;
  if (typeof window !== "undefined") window.dispatchEvent(new Event(CONTENT_STATUS_EVENT));
}
function announceContent() {
  window.dispatchEvent(new Event("storage"));
}

function warnIfUnsaved(event: BeforeUnloadEvent) {
  event.preventDefault();
  event.returnValue = "";
}

export function hasPendingRecovery() {
  return !dirty && typeof window !== "undefined" && Boolean(localStorage.getItem(OUTBOX));
}

// Synchronous readers use the current published snapshot in memory.
export const contentStorage = {
  getItem(key: string): string | null {
    return publicKeys.has(key) ? ((requestSnapshot()?.content ?? content)[key] ?? null) : null;
  },
  setItem(key: string, value: string) {
    if (typeof window === "undefined") return;
    if (!publicKeys.has(key)) throw new Error(`Unknown published collection: ${key}`);
    content[key] = value;
  },
  removeItem(key: string) {
    if (typeof window === "undefined") return;
    if (!publicKeys.has(key)) throw new Error(`Unknown published collection: ${key}`);
    delete content[key];
  },
};

export function getPublishedArray<T>(key: string): T[] {
  const raw = contentStorage.getItem(key);
  if (!raw) throw new Error(`Published content is missing ${key}.`);
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed))
    throw new Error(`Published content has an invalid ${key} collection.`);
  return parsed as T[];
}

export async function refreshPublishedContent(fresh = false): Promise<void> {
  if (dirty || saving) return;
  if (loading) return loading;
  const started = generation;
  loading = (async () => {
    try {
      const token = fresh ? await requireVaultToken().catch(() => null) : null;
      const response = await fetch(token ? "/api/content?fresh=1" : "/api/content", {
        cache: "no-store",
        headers: {
          ...(token ? { authorization: `Bearer ${token}` } : {}),
          ...(revision >= 0 ? { "if-none-match": `"revision-${revision}"` } : {}),
        },
      });
      if (dirty || generation !== started) return;
      if (response.status === 304) {
        setStatus(
          hasPendingRecovery()
            ? "Unsaved changes are waiting to be sent. Retry saving."
            : "Published content loaded",
        );
        return;
      }
      if (!response.ok) throw new Error(`Published content request failed (${response.status}).`);
      const data = (await response.json()) as PublishedSnapshot;
      validateSnapshot(data.content);
      if (dirty || generation !== started) return;
      if (data.revision > revision) {
        content = data.content;
        revision = data.revision;
        announceContent();
      }
      setStatus(
        localStorage.getItem(OUTBOX)
          ? "Unsaved changes are waiting to be sent. Retry saving."
          : "Published content loaded",
      );
    } catch (error) {
      setStatus(
        `Cannot load published content: ${error instanceof Error ? error.message : String((error as { message?: string })?.message || error)}`,
      );
    } finally {
      loading = null;
    }
  })();
  return loading;
}

/** Called only at mutation boundaries; getter self-healing never publishes. */
export function queueContentSave() {
  if (typeof window === "undefined") return;
  if (revision < 0) {
    setStatus("Not saved: load published content before editing.");
    return;
  }
  if (hasPendingRecovery()) {
    setStatus("Not saved: retry the pending save before editing.");
    return;
  }
  dirty = true;
  generation++;
  window.addEventListener("beforeunload", warnIfUnsaved);
  setStatus("Saving to server…");
  queueMicrotask(() => {
    void flushContentSave();
  });
}

export async function flushContentSave(): Promise<void> {
  if (!dirty || saving) return;
  saving = true;
  try {
    while (dirty) {
      const started = generation;
      const snapshot = { ...content };
      revision = await commitSnapshot(snapshot, revision, async (next, expected) => {
        const response = await fetch("/api/content", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            authorization: `Bearer ${await requireVaultToken()}`,
          },
          body: JSON.stringify({ expected_revision: expected, next_content: next }),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || `Save failed (${response.status}).`);
        return result.revision as number;
      });
      dirty = generation !== started;
    }
    localStorage.removeItem(OUTBOX);
    window.removeEventListener("beforeunload", warnIfUnsaved);
    setStatus("Saved to server");
  } catch (error) {
    setStatus(
      `Not saved: ${error instanceof Error ? error.message : String(error)} Keep this tab open to retry.`,
    );
  } finally {
    saving = false;
  }
}

/** Wait for the server acknowledgement before deleting an uploaded file. */
export async function waitForPublishedContentSave(): Promise<void> {
  await flushContentSave();
  if (saving) {
    await new Promise<void>((resolve, reject) => {
      const timeout = window.setTimeout(() => {
        window.removeEventListener(CONTENT_STATUS_EVENT, onStatus);
        reject(new Error("Timed out waiting for the server save."));
      }, 60000);
      const onStatus = () => {
        if (dirty && !status.startsWith("Not saved")) return;
        window.clearTimeout(timeout);
        window.removeEventListener(CONTENT_STATUS_EVENT, onStatus);
        resolve();
      };
      window.addEventListener(CONTENT_STATUS_EVENT, onStatus);
      queueMicrotask(onStatus);
    });
  }
  if (dirty || status !== "Saved to server") {
    throw new Error(status);
  }
}

/** Resume only the queued save, never historical localStorage collections. */
export async function retryContentSave() {
  if (saving) return;
  if (dirty) {
    await flushContentSave();
    return;
  }
  const raw = localStorage.getItem(OUTBOX);
  if (!raw) {
    await refreshPublishedContent(true);
    return;
  }
  try {
    await refreshPublishedContent(true);
    if (revision < 0) return;
    const pending = JSON.parse(raw);
    validateSnapshot(pending.content);
    if (pending.revision !== revision) {
      throw new Error(
        "Newer changes exist on the server. Your pending edits were kept; discard them to load the latest version, then reapply your changes.",
      );
    }
    content = pending.content;
    dirty = true;
    generation++;
    window.addEventListener("beforeunload", warnIfUnsaved);
    announceContent();
    await flushContentSave();
  } catch (error) {
    setStatus("Not saved: " + (error instanceof Error ? error.message : String(error)));
  }
}

export async function discardPendingContentSave() {
  if (saving) return;
  localStorage.removeItem(OUTBOX);
  dirty = false;
  generation++;
  window.removeEventListener("beforeunload", warnIfUnsaved);
  revision = -1;
  await refreshPublishedContent();
}

export function startPublishedContentSync() {
  let lastRefresh = Date.now();
  if (revision < 0) void refreshPublishedContent();
  const refresh = () => {
    if (document.visibilityState === "visible" && Date.now() - lastRefresh >= 60_000) {
      lastRefresh = Date.now();
      void refreshPublishedContent();
    }
  };
  const timer = window.setInterval(refresh, 60_000);
  window.addEventListener("focus", refresh);
  const reconnect = () => {
    if (dirty) void flushContentSave();
    else {
      lastRefresh = Date.now();
      void refreshPublishedContent();
    }
  };
  const storageChanged = (event: StorageEvent) => {
    if (event.key === OUTBOX && event.newValue === null) void refreshPublishedContent();
  };
  window.addEventListener("online", reconnect);
  window.addEventListener("storage", storageChanged);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", refresh);
    window.removeEventListener("online", reconnect);
    window.removeEventListener("storage", storageChanged);
    document.removeEventListener("visibilitychange", refresh);
  };
}
