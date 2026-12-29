import type { InputHTMLAttributes } from "react";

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
