import type { ButtonHTMLAttributes, ReactNode } from "react";

export function IconButton({
  label,
  children,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      {...props}
      type="button"
      className={`icon-button ${props.className ?? ""}`}
      aria-label={label}
      title={props.title ?? label}
    >
      {children}
    </button>
  );
}
