/**
 * Light entrance motion for visual blocks. Disabled under prefers-reduced-motion.
 *
 * Wrap diagrams, slots, or logo rows. Animation is CSS-only (`.motion-reveal`).
 *
 * Connects to:
 * - DesignSystemPage; any page that needs a soft reveal without a motion library
 */
import type { ReactNode } from "react";

/** Props for MotionReveal. */
export interface MotionRevealProps {
  children: ReactNode;
  /** Delay in ms before the reveal starts. */
  delayMs?: number;
  className?: string;
}

/** Soft fade/slide-in wrapper. */
export default function MotionReveal({
  children,
  delayMs = 0,
  className = "",
}: MotionRevealProps) {
  return (
    <div
      className={`motion-reveal ${className}`.trim()}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
