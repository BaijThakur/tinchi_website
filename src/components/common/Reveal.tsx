import type { ReactNode } from "react";

/**
 * Fades content in as it scrolls into view using CSS scroll-driven animations.
 * Content stays fully visible in browsers without support, without JS, and with reduced motion.
 */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
