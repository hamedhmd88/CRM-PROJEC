import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from "react";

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
export function Surface({
  material = "solid",
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  material?: "solid" | "elevated" | "frosted" | "premium" | "ambient";
}) {
  return (
    <div {...props} className={`surface surface--${material} ${className}`} />
  );
}
export function Badge({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "success" | "warning" | "error";
}) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
export function Field({
  id,
  label,
  error,
  help,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  help?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {help && <small id={`${id}-help`}>{help}</small>}
      {error && (
        <small className="field-error" id={`${id}-error`} role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
export function Input({
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`ui-input ${className}`} />;
}
export function StateMessage({
  title,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & { title: string }) {
  return (
    <div {...props} className="state-message">
      <strong>{title}</strong>
      {children && <div>{children}</div>}
    </div>
  );
}
