import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from "react";

/** Native controls retain platform keyboard and form behavior. Labels are supplied by Field. */
export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea {...props} className={`ui-input ${props.className ?? ""}`} />
  );
}
export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`ui-input ${props.className ?? ""}`} />;
}
export function Checkbox(
  props: Omit<InputHTMLAttributes<HTMLInputElement>, "type">,
) {
  return (
    <input
      {...props}
      type="checkbox"
      className={`ui-check ${props.className ?? ""}`}
    />
  );
}
export function Switch(
  props: Omit<InputHTMLAttributes<HTMLInputElement>, "type">,
) {
  return (
    <input
      {...props}
      type="checkbox"
      role="switch"
      className={`ui-check ${props.className ?? ""}`}
    />
  );
}
export function Progress({ value, label }: { value?: number; label: string }) {
  return (
    <progress
      className="ui-progress"
      max={100}
      value={value}
      aria-label={label}
    />
  );
}
export function Alert({
  children,
  urgent = false,
}: {
  children: ReactNode;
  urgent?: boolean;
}) {
  return (
    <div className="notice" role={urgent ? "alert" : "status"}>
      {children}
    </div>
  );
}
