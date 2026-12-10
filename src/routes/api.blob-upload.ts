import { createFileRoute } from "@tanstack/react-router";
import { issueSignedToken } from "@vercel/blob";
import {
  handleUpload,
  handleUploadPresigned,
  type HandleUploadBody,
  type HandleUploadPresignedBody,
} from "@vercel/blob/client";
import { requireVaultAdmin } from "@/lib/vault-auth.server";
import { blobCredentials } from "@/lib/blob-credentials.server";

export const Route = createFileRoute("/api/blob-upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          await requireVaultAdmin(request);
        } catch {
          return Response.json({ error: "Vault sign-in required." }, { status: 401 });
        }
        try {
          const body = (await request.json()) as HandleUploadBody | HandleUploadPresignedBody;
          if (
            body.type !== "blob.generate-client-token" &&
            body.type !== "blob.generate-presigned-url"
          )
            return Response.json({ error: "Invalid upload request." }, { status: 400 });
          const { pathname } = body.payload;
          if (
            typeof pathname !== "string" ||
            !/^(?:blog-)?(?:images|videos)\/[a-zA-Z0-9._-]+$/.test(pathname)
          ) {
            return Response.json({ error: "Invalid media path." }, { status: 400 });
          }
          const video = /^(?:blog-)?videos\//.test(pathname);
          const allowedContentTypes = video
            ? ["video/mp4", "video/webm", "video/quicktime"]
            : ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
          const maximumSizeInBytes = (video ? 500 : 30) * 1024 * 1024;
          const constraints = {
            allowedContentTypes,
            maximumSizeInBytes,
            addRandomSuffix: false,
            allowOverwrite: false,
          };
          const validUntil = Date.now() + (video ? 90 : 15) * 60 * 1000;
          const result =
            body.type === "blob.generate-client-token"
              ? await handleUpload({
                  request,
                  body,
                  token: process.env.VAULT_MEDIA_UPLOAD_TOKEN,
                  onBeforeGenerateToken: async () => ({ ...constraints, validUntil }),
                })
              : await handleUploadPresigned({
                  request,
                  body,
                  getSignedToken: async () => {
                    const token = await issueSignedToken({
                      ...blobCredentials(request),
                      pathname,
                      operations: ["put"],
                      allowedContentTypes,
                      maximumSizeInBytes,
                      validUntil,
                    });
                    return {
                      token,
                      urlOptions: constraints,
                    };
                  },
                });
          return Response.json(result, { headers: { "cache-control": "no-store" } });
        } catch (error) {
          console.error(
            "Could not authorize media upload:",
            error instanceof Error ? error.message : "Unknown error",
          );
          return Response.json(
            { error: "Could not authorize the storage upload." },
            { status: 503 },
          );
        }
      },
    },
  },
});
