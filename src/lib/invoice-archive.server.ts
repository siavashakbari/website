import { studioDatabase } from "./database.server";
import type { BankInfo, InvoiceData } from "@/types/invoice";

export interface PrivateVaultData {
  invoices: InvoiceData[];
  savedCards: BankInfo[];
  defaultPreset: InvoiceData | null;
}

export interface PrivateVaultSnapshot {
  revision: number;
  data: PrivateVaultData;
}

function validatePrivateData(value: unknown): asserts value is PrivateVaultData {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Invalid private Vault data.");
  const data = value as Partial<PrivateVaultData>;
  if (
    !Array.isArray(data.invoices) ||
    !Array.isArray(data.savedCards) ||
    (data.defaultPreset !== null &&
      (typeof data.defaultPreset !== "object" || Array.isArray(data.defaultPreset)))
  ) {
    throw new Error("Invalid private Vault collections.");
  }
}

export async function readInvoiceArchive(): Promise<PrivateVaultSnapshot | null> {
  const { data, error } = await studioDatabase()
    .from("studio_invoice_archive")
    .select("revision,data")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw new Error("Invoice archive database read failed.");
  if (!data) throw new Error("The verified PostgreSQL invoice archive is missing.");
  validatePrivateData(data.data);
  return { revision: data.revision, data: data.data };
}

export async function saveInvoiceArchive(data: PrivateVaultData, expectedRevision: number) {
  validatePrivateData(data);
  const archive = studioDatabase().from("studio_invoice_archive");
  const revision = expectedRevision + 1;
  const payload = { revision, data };
  const response = await archive
    .update(payload)
    .eq("id", 1)
    .eq("revision", expectedRevision)
    .select("revision")
    .maybeSingle();
  if (response.error?.code === "23505" || (!response.error && !response.data)) {
    throw new Error("Newer private Vault changes exist. Reload before saving.");
  }
  if (response.error) throw new Error("Invoice archive database write failed.");
  return revision;
}
