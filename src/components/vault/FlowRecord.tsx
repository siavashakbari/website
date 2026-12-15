import { Link } from "@tanstack/react-router";
import {
  priorities,
  taskStatusLabels,
  flowDetails,
  type FlowRecord,
  type ProjectManagementData,
  type Transaction,
} from "@/lib/project-management-model";
import {
  Editor,
  Field,
  button,
  projectManagementLink,
  type Submit,
} from "./ProjectManagementFields";

type EditProps = { data: ProjectManagementData; submit: Submit; busy: boolean };

export function TransactionEdit({
  record,
  data,
  submit,
  busy,
}: EditProps & { record: Transaction }) {
  const invoiceOptions = data.invoices.filter(
    (invoice) =>
      invoice.project_id === record.project_id &&
      (invoice.status !== "Cancelled" || invoice.id === record.invoice_id),
  );
  return (
    <Editor
      action="transaction-edit"
      submit={submit}
      busy={busy}
      label="Save transaction"
      hidden={{ id: record.id, project_id: record.project_id }}
    >
      <Field name="kind" label="Type" value={record.kind} options={["income", "expense"]} />
      <Field name="amount" label="Amount" value={record.amount} required />
      <Field name="currency" label="Currency" value={record.currency} required />
      <Field name="date" label="Date" type="date" value={record.date} required />
      <Field name="expected_date" label="Expected date" type="date" value={record.expected_date} />
      <Field
        name="status"
        label="Status"
        value={record.status}
        options={["Recorded", "Expected", "Cancelled"]}
      />
      <Field name="category" label="Category" value={record.category} />
      <Field name="description" label="Description" multiline value={record.description} />
      <Field
        name="invoice_id"
        label="Linked invoice"
        value={record.invoice_id}
        options={[
          { value: "", label: "None" },
          ...invoiceOptions.map((invoice) => ({ value: invoice.id, label: "#" + invoice.number })),
          ...(record.invoice_id &&
          !invoiceOptions.some((invoice) => invoice.id === record.invoice_id)
            ? [{ value: record.invoice_id, label: "Current invoice (unavailable)" }]
            : []),
        ]}
      />
    </Editor>
  );
}

export function FlowRecordInspector({
  record,
  data,
  submit,
  busy,
  download,
}: EditProps & {
  record: FlowRecord;
  download: (query: string, filename?: string) => Promise<void>;
}) {
  const { facts } = flowDetails(record, data.invoices);
  const rows = facts.filter(([, value]) => value != null && value !== "");
  return (
    <div className="space-y-3">
      {rows.length > 0 && (
        <dl className="space-y-2 text-sm">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-neutral-400">{label}</dt>
              <dd className="whitespace-pre-wrap break-words">
                {label === "Details" && "body" in record && record.kind === "reference" ? (
                  <a
                    className={projectManagementLink}
                    href={record.body}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open reference
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {"issued" in record && record.details?.items.length ? (
        <details className="text-sm">
          <summary className="cursor-pointer">Line items ({record.details.items.length})</summary>
          <ul className="mt-2 space-y-2">
            {record.details.items.map((item, index) => (
              <li key={index}>
                <p className="break-words">{item.description}</p>
                {item.subDescription && (
                  <p className="break-words text-neutral-400">{item.subDescription}</p>
                )}
                <p className="text-neutral-400">
                  {item.quantity} × {item.rate} {record.currency}
                </p>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
      {"asset_path" in record && record.asset_path && (
        <button
          type="button"
          className={button}
          onClick={() => void download("asset=" + record.id, record.title)}
        >
          Download file
        </button>
      )}
      <details className="rounded-lg border border-white/10 p-3">
        <summary className="cursor-pointer text-sm font-medium">
          {"issued" in record ? "Edit invoice details" : "Edit details"}
        </summary>
        <div className="mt-3 space-y-3">
          {"issued" in record ? (
            <>
              <Link
                className={projectManagementLink}
                to="/vault/project-management/finance/invoices"
                search={{ invoice: record.id, project: record.project_id ?? undefined }}
              >
                Edit invoice document
              </Link>
              <Editor
                action="invoice-update"
                submit={submit}
                busy={busy}
                label="Save invoice details"
                hidden={{ invoice_id: record.id, project_id: record.project_id! }}
              >
                <Field
                  name="status"
                  label="Billing status"
                  value={record.recorded_status}
                  options={["Draft", "Sent", "Paid", "Cancelled"]}
                />
                <Field name="due_date" label="Due date" type="date" value={record.due_date} />
              </Editor>
            </>
          ) : "amount" in record ? (
            <TransactionEdit record={record} data={data} submit={submit} busy={busy} />
          ) : "note" in record ? (
            <Editor
              action="task-edit"
              submit={submit}
              busy={busy}
              label="Save task"
              hidden={{ id: record.id, project_id: record.project_id }}
            >
              <Field name="name" label="Name" value={record.name} required />
              <Field name="note" label="Description" value={record.note} multiline />
              <Field name="due_date" label="Due date" type="date" value={record.due_date} />
              <Field
                name="status"
                label="Status"
                value={record.status}
                options={Object.entries(taskStatusLabels).map(([value, label]) => ({
                  value,
                  label,
                }))}
              />
              <Field
                name="priority"
                label="Priority"
                value={record.priority}
                options={priorities}
              />
            </Editor>
          ) : (
            <Editor
              action="entry-edit"
              submit={submit}
              busy={busy}
              label="Save details"
              hidden={{ id: record.id, project_id: record.project_id }}
            >
              <Field name="title" label="Title" value={record.title} required />
              <Field
                name="body"
                label={record.kind === "reference" ? "URL" : "Details"}
                value={record.body}
                multiline={record.kind !== "reference"}
                type={record.kind === "reference" ? "url" : "text"}
                required={record.kind === "reference"}
              />
              <Field
                name="date"
                label="Date"
                type="date"
                value={record.date}
                required={record.kind === "time"}
              />
              {record.kind === "time" && (
                <Field
                  name="minutes"
                  label="Minutes"
                  type="number"
                  value={record.minutes}
                  required
                />
              )}
            </Editor>
          )}
        </div>
      </details>
    </div>
  );
}
