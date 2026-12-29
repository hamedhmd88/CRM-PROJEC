import type { ButtonHTMLAttributes } from "react";

export function Button({
  variant = "primary",
  className = "",
  pending,
  disabled,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet" | "danger";
  pending?: boolean;
}) {
  return (
    <button
      {...props}
      className={`ui-button ui-button--${variant} ${className}`}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
    >
      {pending && <span className="spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
