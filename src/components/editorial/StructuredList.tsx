/**
 * Numbered technical breakdown list (Execution / Thinking principles).
 *
 * Preserves original wording; only presentation changes.
 *
 * Connects to:
 * - WorkDetailPage thinking/execution when ordered points are detected
 */
/* eslint-disable react-refresh/only-export-components -- co-exports pure paragraph parsing helpers beside the component */
/** Props for StructuredList. */
export interface StructuredListProps {
  items: string[];
  className?: string;
  /** Accessible name for the list. */
  "aria-label"?: string;
}

/** Numbered step surfaces for technical breakdowns. */
export default function StructuredList({
  items,
  className = "",
  "aria-label": ariaLabel,
}: StructuredListProps) {
  if (items.length === 0) return null;

  return (
    <ol className={`structured-steps ${className}`.trim()} aria-label={ariaLabel}>
      {items.map((item, index) => (
        <li key={`${index}-${item.slice(0, 32)}`}>{item}</li>
      ))}
    </ol>
  );
}

/**
 * Split prose that enumerates "first,", "second,", "third," (and optional
 * further ordinals) into ordered points. Returns null when the pattern is absent
 * so callers can fall back to a plain paragraph.
 */
export function splitOrdinalPoints(body: string): string[] | null {
  const lower = body.toLowerCase();
  if (!lower.includes("first,") || !lower.includes("second,")) return null;

  const markers = [
    "first,",
    "second,",
    "third,",
    "fourth,",
    "fifth,",
  ] as const;
  const indexes: Array<{ marker: string; at: number }> = [];
  for (const marker of markers) {
    const at = lower.indexOf(marker);
    if (at >= 0) indexes.push({ marker, at });
  }
  if (indexes.length < 2) return null;
  indexes.sort((a, b) => a.at - b.at);

  const points: string[] = [];
  for (let i = 0; i < indexes.length; i += 1) {
    const start = indexes[i].at + indexes[i].marker.length;
    const end = i + 1 < indexes.length ? indexes[i + 1].at : body.length;
    const chunk = body.slice(start, end).replace(/^[;\s]+|[;\s]+$/g, "").trim();
    if (chunk) points.push(chunk.replace(/\s+/g, " "));
  }
  return points.length >= 2 ? points : null;
}

/**
 * Split a long execution paragraph into sentence-sized steps when there are
 * enough sentences. Returns null for short bodies so the plain surface is used.
 */
export function splitExecutionSteps(body: string): string[] | null {
  const sentences = body
    .split(/(?<=\.)\s+(?=[A-Z`])/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (sentences.length < 3) return null;
  return sentences;
}
