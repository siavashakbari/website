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
  const token = await requireVaultToken();
  const uploaded = await new Promise<{ pathname: string }>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/blob-upload?pathname=" + encodeURIComponent(pathname));
    xhr.setRequestHeader("Authorization", "Bearer " + token);
    xhr.setRequestHeader("Content-Type", contentType);
    xhr.responseType = "json";
    xhr.upload.onprogress = ({ loaded }) =>
      options.onProgress?.(Math.min(99, Math.round((100 * loaded) / blob.size)));
    xhr.onerror = xhr.onabort = () => reject(new Error("Media upload interrupted."));
    xhr.onload = () => {
      if (xhr.status === 200 && typeof xhr.response?.pathname === "string") resolve(xhr.response);
      else reject(new Error(xhr.response?.error || "Media upload failed."));
    };
    xhr.send(body);
  });
  options.onProgress?.(100);
  return {
    url: `/api/blob-media?pathname=${encodeURIComponent(uploaded.pathname)}`,
    path: uploaded.pathname,
    sizeBytes: blob.size,
  };
}
