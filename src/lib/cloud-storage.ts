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
  const maximumMb = kind === "videos" ? 500 : 30;
  if (blob.size > maximumMb * 1024 * 1024)
    throw new Error("This file exceeds the " + maximumMb + " MB upload limit.");
  const pathname = `${options.blog ? "blog-" : ""}${kind}/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
  const body = blob.type === contentType ? blob : blob.slice(0, blob.size, contentType);
  let progress = 0;
  const uploadOptions = {
    access: "private" as const,
    contentType,
    // Below 100 MB, transfer the file directly without a multipart session.
    multipart: blob.size > 100_000_000,
    handleUploadUrl: "/api/blob-upload",
    onUploadProgress: ({ percentage }: { percentage: number }) => {
      progress = Math.max(progress, Math.min(99, Math.round(percentage)));
      options.onProgress?.(progress);
    },
  };
  const send = async () =>
    uploadPresigned(pathname, body, {
      ...uploadOptions,
      headers: { authorization: "Bearer " + (await requireVaultToken()) },
    });
  let uploaded;
  try {
    uploaded = await send();
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (!/access denied|token.*expired|failed to retrieve the presigned url/i.test(message))
      throw error;
    uploaded = await send();
  }
  options.onProgress?.(100);
  return {
    url: `/api/blob-media?pathname=${encodeURIComponent(uploaded.pathname)}`,
    path: uploaded.pathname,
    sizeBytes: blob.size,
  };
}
