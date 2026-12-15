import { PostgrestClient } from "@supabase/postgrest-js";

export function studioDatabase() {
  const token = process.env.STUDIO_DB_TOKEN;
  if (!token) throw new Error("Missing local database credentials.");
  return new PostgrestClient("http://127.0.0.1:3310", {
    headers: { Authorization: "Bearer " + token },
  });
}
