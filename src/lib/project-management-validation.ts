import { priorities, projectStatuses } from "./project-management-model";

export class ProjectManagementInputError extends Error {}

export function field(value: unknown, label: string, limit = 160, required = false) {
  if (value == null && !required) return "";
  if (typeof value !== "string" || value.trim().length > limit || (required && !value.trim())) {
    throw new ProjectManagementInputError("Check " + label + ".");
  }
  return value.trim();
}

export function choice<const T extends readonly string[]>(
  value: unknown,
  choices: T,
  label: string,
): T[number] {
  if (typeof value === "string" && choices.includes(value)) return value;
  throw new ProjectManagementInputError("Choose a valid " + label + ".");
}

export function uuid(value: unknown) {
  const id = field(value, "record ID", 36, true);
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id))
    throw new ProjectManagementInputError("Invalid record ID.");
  return id;
}

export function date(value: unknown, required = false) {
  if (!value && !required) return null;
  const day = field(value, "date", 10, true);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(day) ||
    day.startsWith("0000") ||
    !Number.isFinite(Date.parse(day)) ||
    new Date(day).toISOString().slice(0, 10) !== day
  ) {
    throw new ProjectManagementInputError("Enter a valid date.");
  }
  return day;
}

export function amount(value: unknown, positive = false) {
  const raw = field(value, "amount", 19, true);
  if (!/^\d{1,16}(\.\d{1,2})?$/.test(raw) || (positive && !/[1-9]/.test(raw))) {
    throw new ProjectManagementInputError(
      "Enter an amount with up to 16 whole digits and two decimal places.",
    );
  }
  return raw;
}

export function currency(value: unknown) {
  const code = field(value, "currency", 5, true).toUpperCase();
  if (!/^([A-Z]{3}|TOMAN)$/.test(code))
    throw new ProjectManagementInputError("Enter a currency code, such as IRR, TOMAN, USD or EUR.");
  return code;
}

export function projectFields(data: Record<string, unknown>) {
  const start = date(data.start_date, true)!;
  const deadline = date(data.deadline);
  if (deadline && deadline < start)
    throw new ProjectManagementInputError("Deadline must follow the start date.");
  return {
    name: field(data.name, "project name", 160, true),
    client_id: uuid(data.client_id),
    project_type: field(data.project_type, "discipline", 160, true),
    brief: field(data.brief, "brief", 12000),
    scope: field(data.scope, "scope", 12000),
    deliverables: field(data.deliverables, "deliverables", 12000),
    next_action: field(data.next_action, "next action"),
    priority: choice(data.priority, priorities, "priority"),
    status: choice(data.status, projectStatuses, "project status"),
    start_date: start,
    deadline,
    expected_payment_date: date(data.expected_payment_date),
    contract_amount: amount(data.contract_amount || "0"),
    currency: currency(data.currency),
  };
}

export function transactionFields(data: Record<string, unknown>) {
  const kind = choice(data.kind, ["income", "expense"], "type");
  const invoice = field(data.invoice_id, "invoice", 128);
  if (invoice && kind !== "income")
    throw new ProjectManagementInputError("Select an income transaction to link a payment.");
  return {
    project_id: uuid(data.project_id),
    invoice_id: invoice || null,
    kind,
    amount: amount(data.amount, true),
    currency: currency(data.currency),
    date: date(data.date, true)!,
    expected_date: date(data.expected_date),
    status: choice(data.status, ["Recorded", "Expected", "Cancelled"], "status"),
    category: field(data.category, "category"),
    description: field(data.description, "description", 4000),
  };
}

export function webLink(value: unknown) {
  const link = field(value, "reference URL", 2000, true);
  try {
    if (["https:", "http:"].includes(new URL(link).protocol)) return link;
  } catch {
    /* handled below */
  }
  throw new ProjectManagementInputError("Enter an HTTP or HTTPS reference URL.");
}
