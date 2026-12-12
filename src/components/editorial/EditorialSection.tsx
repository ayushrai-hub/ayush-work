/**
 * Labeled editorial block: section heading + optional reading surface body.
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
  return (
    <section id={id} className={`mb-10 ${className}`.trim()} aria-labelledby={id ? `${id}-label` : undefined}>
      <h2 id={id ? `${id}-label` : undefined} className="label mb-3">
        {label}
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
