import { useId, type FormEvent, type ReactNode } from "react";
import { Trash2 } from "lucide-react";

export const control =
  "block min-h-10 w-full rounded-lg border border-white/15 bg-[#101010] px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2CE3C0]";
export const button =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-white hover:bg-white/10 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2CE3C0]";
export const primary = button + " border-transparent !bg-[#2CE3C0] !text-black hover:brightness-90";
export const projectManagementLink =
  "text-[#2CE3C0] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2";
export const trashButton =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/25 hover:text-red-200 focus-visible:outline focus-visible:outline-red-400 disabled:opacity-50";

type Option = string | { value: string; label: string };
type FieldProps = {
  name: string;
  label: string;
  value?: string | number | null;
  options?: readonly Option[];
  multiline?: boolean;
  type?: string;
  required?: boolean;
  placeholder?: string;
  accept?: string;
};

export function Field({
  name,
  label,
  value,
  options,
  multiline,
  type = "text",
  required,
  placeholder,
  accept,
}: FieldProps) {
  const id = useId();
  const props = { id, name, required, className: control, defaultValue: value ?? "" };
  return (
    <div className="min-w-0 space-y-1.5">
      <label className="block text-xs font-medium text-neutral-300" htmlFor={id}>
        {label}
      </label>
      {options ? (
        <select {...props}>
          {options.map((item) => {
            const option = typeof item === "string" ? { value: item, label: item } : item;
            return (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            );
          })}
        </select>
      ) : multiline ? (
        <textarea {...props} rows={3} placeholder={placeholder} />
      ) : (
        <input {...props} type={type} placeholder={placeholder} accept={accept} />
      )}
    </div>
  );
}

export type Submit = (action: string, data: FormData | Record<string, unknown>) => Promise<boolean>;

export function RemoveRecord({
  action,
  id,
  projectId,
  name,
  consequence = "",
  busy,
  submit,
}: {
  action: string;
  id: string;
  projectId?: string;
  name: string;
  consequence?: string;
  busy: boolean;
  submit: Submit;
}) {
  const unlink = action === "invoice-unlink";
  const label = (unlink ? "Unlink " : "Delete ") + name;
  return (
    <button
      type="button"
      disabled={busy}
      className={trashButton}
      aria-label={label}
      title={label}
      onClick={() => {
        if (
          window.confirm((unlink ? "Unlink " : "Permanently delete ") + name + "? " + consequence)
        )
          void submit(action, { id, project_id: projectId });
      }}
    >
      <Trash2 size={16} aria-hidden="true" />
    </button>
  );
}

export function Editor({
  action,
  fields,
  hidden,
  label = "Save",
  busy,
  submit,
  children,
  reset = false,
  upload = false,
}: {
  action: string;
  fields?: FieldProps[];
  hidden?: Record<string, string>;
  label?: string;
  busy: boolean;
  submit: Submit;
  children?: ReactNode;
  reset?: boolean;
  upload?: boolean;
}) {
  async function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const saved = await submit(action, upload ? data : Object.fromEntries(data));
    if (saved && reset) form.reset();
  }
  return (
    <form onSubmit={(event) => void handle(event)} className="space-y-3">
      {Object.entries(hidden ?? {}).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      {fields?.map((field) => (
        <Field key={field.name} {...field} />
      ))}
      {children}
      <button className={primary} disabled={busy}>
        {label}
      </button>
    </form>
  );
}
