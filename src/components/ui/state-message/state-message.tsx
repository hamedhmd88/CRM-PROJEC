import type { HTMLAttributes } from "react";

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
