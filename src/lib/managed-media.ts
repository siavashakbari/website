/** Only files created by Vault uploads may be physically removed. */
const uploadName =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}-[a-zA-Z0-9._-]+$/i;

export type ManagedMedia = { storage: "blob"; path: string };

export function managedMediaPath(source?: string): string | undefined {
  const query = source?.match(/^(?:https?:\/\/[^/]+)?\/api\/blob-media\?([^#]*)/i)?.[1];
  return query ? new URLSearchParams(query).get("pathname") || undefined : undefined;
}

export function echoPrimePoster(source: string): string | undefined {
  const path = managedMediaPath(source) ?? source;
  const clip = /(?:^|[/-])video-echo-prime-(0[123])\.mp4(?:[?#]|$)/i.exec(path)?.[1];
  if (clip) return `/video-echo-prime${clip === "01" ? "" : "-" + clip}-poster.webp`;
}

export function extFromMediaSrc(source?: string): string {
  const clean = (managedMediaPath(source) || source || "").split(/[?#]/)[0].toLowerCase();
  if (clean.endsWith(".png") || clean.startsWith("data:image/png")) return ".PNG";
  if (clean.endsWith(".webp") || clean.startsWith("data:image/webp")) return ".WEBP";
  if (clean.endsWith(".gif") || clean.startsWith("data:image/gif")) return ".GIF";
  if (clean.endsWith(".mp4") || clean.startsWith("data:video/mp4")) return ".MP4";
  if (clean.endsWith(".webm") || clean.startsWith("data:video/webm")) return ".WEBM";
  if (clean.endsWith(".mov") || clean.startsWith("data:video/quicktime")) return ".MOV";
  return ".JPG";
}

export function managedMediaFromUrl(source: string): ManagedMedia | null {
  if (!source) return null;
  try {
    const url = new URL(source, "https://local.invalid");
    if (url.origin === "https://local.invalid" && url.pathname === "/api/blob-media") {
      const path = url.searchParams.get("pathname") || "";
      const name = /^(?:blog-)?(?:images|videos)\/([^/]+)$/.exec(path)?.[1] ?? "";
      return uploadName.test(name) ? { storage: "blob", path } : null;
    }
    return null;
  } catch {
    return null;
  }
}
