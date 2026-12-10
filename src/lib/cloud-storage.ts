import { uploadPresigned } from "@vercel/blob/client";
import { requireVaultToken } from "./supabase-client";

function sanitizeFileName(name: string): string {
  return (
    name
      .trim()
      .replace(/[^a-zA-Z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 120) || "upload"
  );
}

export interface CloudUploadResult {
  url: string;
  path: string;
  sizeBytes: number;
}

export async function publishInlineMedia(src: string, name: string): Promise<string> {
  if (!src.startsWith("data:")) return src;
  const blob = await (await fetch(src)).blob();
  return (await uploadToCloudStorage(blob, name)).url;
}

export async function uploadToCloudStorage(
  blob: Blob,
  fileName: string,
  options: { contentType?: string; onProgress?: (percent: number) => void; blog?: boolean } = {},
): Promise<CloudUploadResult> {
  const extension = fileName.toLowerCase().split(".").pop();
  const inferredVideo =
    extension === "mov"
      ? "video/quicktime"
      : extension === "mp4" || extension === "webm"
        ? `video/${extension}`
        : undefined;
  const contentType = (
    options.contentType ||
    blob.type ||
    inferredVideo ||
    "application/octet-stream"
  )
    .split(";", 1)[0]
    .trim()
    .toLowerCase();
  const kind = contentType.startsWith("video/") ? "videos" : "images";
  const pathname = `${options.blog ? "blog-" : ""}${kind}/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
  const body = blob.type === contentType ? blob : blob.slice(0, blob.size, contentType);
  const uploaded = await uploadPresigned(pathname, body, {
    access: "private",
    contentType,
    multipart: blob.size > 8 * 1024 * 1024,
    handleUploadUrl: "/api/blob-upload",
    headers: { authorization: `Bearer ${await requireVaultToken()}` },
    onUploadProgress: ({ percentage }) => options.onProgress?.(Math.round(percentage)),
  });
  options.onProgress?.(100);
  return {
    url: `/api/blob-media?pathname=${encodeURIComponent(uploaded.pathname)}`,
    path: uploaded.pathname,
    sizeBytes: blob.size,
  };
}
