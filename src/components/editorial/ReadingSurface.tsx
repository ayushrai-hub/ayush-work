/**
 * Layer-2 reading surface: muted tint behind prose so text does not sit on dots.
 *
 * Variants map to design tokens (`--surface-*`). Prefer grouping related
 * paragraphs in one surface rather than boxing every sentence.
 *
 * Connects to:
 * - WorkDetailPage case-study sections; future editorial pages
 */
import type { ReactNode } from "react";

/** Supported tint variants. */
export type ReadingSurfaceVariant =
  | "neutral"
  | "warm"
  | "green"
  | "blue"
  | "rose"
  | "violet"
  | "slate"
  | "amber";

/**
 * Static class map so Tailwind content scan keeps every tint rule.
 * Dynamic `reading-surface--${variant}` strings are purged from @layer CSS.
 */
const VARIANT_CLASS: Record<ReadingSurfaceVariant, string> = {
  neutral: "reading-surface--neutral",
  warm: "reading-surface--warm",
  green: "reading-surface--green",
  blue: "reading-surface--blue",
  rose: "reading-surface--rose",
  violet: "reading-surface--violet",
  slate: "reading-surface--slate",
  amber: "reading-surface--amber",
};

/** Props for ReadingSurface. */
export interface ReadingSurfaceProps {
  children: ReactNode;
  variant?: ReadingSurfaceVariant;
  /** Left accent rail for hierarchy without a full card chrome. */
  rail?: boolean;
  /** Drop max-width constraint (full column). */
  flush?: boolean;
  className?: string;
  as?: "div" | "section" | "aside";
}

/** Tinted reading surface for long-form or technical prose. */
export default function ReadingSurface({
  children,
  variant = "neutral",
  rail = false,
  flush = false,
  className = "",
  as: Tag = "div",
}: ReadingSurfaceProps) {
  const classes = [
    "reading-surface",
    VARIANT_CLASS[variant],
    rail ? "reading-surface--rail" : "",
    flush ? "reading-surface--flush" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <Tag className={classes}>{children}</Tag>;
}
