/**
 * Labeled editorial block: accent-coded section heading + optional reading surface body.
 *
 * Keeps case-study sections coherent without forcing every child into its own card.
 *
 * Connects to:
 * - WorkDetailPage narrative sections
 */
import type { ReactNode } from "react";
import ReadingSurface, {
  type ReadingSurfaceVariant,
} from "./ReadingSurface";

const SURFACE_ACCENT: Record<ReadingSurfaceVariant, string> = {
  neutral: "var(--accent-primary)",
  green: "var(--stage-intel)",
  blue: "var(--stage-discovery)",
  rose: "var(--stage-outbound)",
  violet: "var(--stage-measure)",
  warm: "var(--stage-business)",
  amber: "var(--stage-business)",
  slate: "var(--accent-blue)",
};

/** Props for EditorialSection. */
export interface EditorialSectionProps {
  id?: string;
  label: string;
  children: ReactNode;
  /** When set, wrap children in a ReadingSurface of this variant. */
  surface?: ReadingSurfaceVariant;
  rail?: boolean;
  className?: string;
}

/** Case-study / editorial section with optional tinted surface. */
export default function EditorialSection({
  id,
  label,
  children,
  surface,
  rail = true,
  className = "",
}: EditorialSectionProps) {
  const dotColor = SURFACE_ACCENT[surface ?? "green"];
  return (
    <section
      id={id}
      className={`mb-10 ${className}`.trim()}
      aria-labelledby={id ? `${id}-label` : undefined}
    >
      <h2
        id={id ? `${id}-label` : undefined}
        className="label mb-3 inline-flex items-center gap-2"
        style={{ color: dotColor }}
      >
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: dotColor }}
          aria-hidden="true"
        />
        <span>{label}</span>
      </h2>
      {surface ? (
        <ReadingSurface variant={surface} rail={rail} flush>
          {children}
        </ReadingSurface>
      ) : (
        children
      )}
    </section>
  );
}
