import type { ButtonHTMLAttributes } from "react";
import { Trash2 } from "lucide-react";

type Props = Pick<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "disabled" | "title"> & {
  label: string;
  children?: string;
};

export function VaultDeleteButton({ label, children, title = label, ...props }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={title}
      className={children ? "vault-delete-button vault-delete-label" : "vault-delete-button"}
      {...props}
    >
      <Trash2 size={16} aria-hidden="true" />
      {children}
    </button>
  );
}
