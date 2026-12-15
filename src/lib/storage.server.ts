import { DeleteObjectCommand, GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { Readable } from "node:stream";

const client = new S3Client({
  region: "ir-northwest1",
  endpoint: "https://s3.ir-northwest1.arvanstorage.ir",
  forcePathStyle: true,
  requestChecksumCalculation: "WHEN_REQUIRED",
  responseChecksumValidation: "WHEN_REQUIRED",
});
const Bucket = "siavash-studio";

export async function readObject(Key: string, Range?: string, abortSignal?: AbortSignal) {
  try {
    const data = await client.send(new GetObjectCommand({ Bucket, Key, Range }), { abortSignal });
    if (!data.Body) return null;
    return {
      body: data.Body.transformToWebStream(),
      type: data.ContentType ?? "application/octet-stream",
      etag: data.ETag ?? "",
      length: data.ContentLength,
      range: data.ContentRange,
    };
  } catch (error) {
    if (error instanceof Error && error.name === "NoSuchKey") return null;
    throw error;
  }
}

export async function writeObject(Key: string, Body: Uint8Array | Readable, ContentType: string) {
  await new Upload({
    client,
    params: { Bucket, Key, Body, ContentType },
    queueSize: 2,
    partSize: 8 * 1024 * 1024,
  }).done();
}

export async function deleteObjects(paths: string | string[]) {
  for (const Key of [paths].flat()) {
    await client.send(new DeleteObjectCommand({ Bucket, Key }));
  }
}

export async function uploadMedia(request: Request) {
  const path = new URL(request.url).searchParams.get("pathname") ?? "";
  const match = /^((?:blog-)?(images|videos))\/[0-9a-f-]{36}-([a-zA-Z0-9._-]{1,120})$/.exec(path);
  const type = request.headers.get("content-type")?.split(";")[0] ?? "";
  const video = match?.[2] === "videos";
  const allowed = video ? /^video\/(mp4|webm|quicktime)$/ : /^image\/(jpeg|png|webp|gif|avif)$/;
  const limit = (video ? 500 : 30) * 1024 * 1024;
  const length = Number(request.headers.get("content-length"));
  if (
    !match ||
    !allowed.test(type) ||
    !request.body ||
    !Number.isSafeInteger(length) ||
    length < 1 ||
    length > limit
  )
    return Response.json({ error: "Invalid media upload." }, { status: 400 });
  const pathname = match[1] + "/" + crypto.randomUUID() + "-" + match[3];
  const body = request.body;
  async function* chunks() {
    let bytes = 0;
    const reader = body.getReader();
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > length) throw new Error("Upload too large.");
        yield Buffer.from(value);
      }
      if (bytes !== length) throw new Error("Incomplete upload.");
    } finally {
      reader.releaseLock();
    }
  }
  await writeObject(pathname, Readable.from(chunks(), { objectMode: false }), type);
  return Response.json({ pathname }, { headers: { "cache-control": "no-store" } });
}
