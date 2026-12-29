import type { HTMLAttributes } from "react";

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
