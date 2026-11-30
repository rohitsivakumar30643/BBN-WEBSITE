import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "success" | "warning" | "danger" | "info";
}

function Badge({ children, variant = "info" }: BadgeProps) {
  return (
    <span className={`bbn-badge bbn-badge-${variant}`}>
      {children}
    </span>
  );
}

export default Badge;