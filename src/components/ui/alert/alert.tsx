import type { ReactNode } from "react";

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
