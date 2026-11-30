import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`bbn-card ${className}`}>
      {children}
    </div>
  );
}

export default Card;