/**
 * Single highlighted insight / lesson callout.
 *
 * Use for important statements within a lessons list — not entire paragraphs.
 *
 * Connects to:
 * - WorkDetailPage lessons
 */
import type { ReactNode } from "react";

/** Props for HighlightedInsight. */
export interface HighlightedInsightProps {
  children: ReactNode;
  className?: string;
}

/** Blue-rail insight callout. */
export default function HighlightedInsight({
  children,
  className = "",
}: HighlightedInsightProps) {
  return <div className={`insight-callout ${className}`.trim()}>{children}</div>;
}
