/**
 * Standard page header: optional eyebrow label, the page's <h1>, optional dek, and optional updated date.
 *
 * Stateless. `label` renders above the title, `dek` is the one-paragraph intro below it on a
 * subtle reading surface so it is not raw on the dotted canvas, and `updated` (ISO date) renders
 * an UpdatedMeta stamp. Pages that use it get their <h1> from here.
 *
 * Connects to:
 * - Rendered at the top of most pages in src/pages (Work, Products, About, Contact, Developers,
 *   DomainPage, the detail pages, and others; HomePage, ElsewherePage, and NotFoundPage do not use it)
 * - editorial/UpdatedMeta, ReadingSurface
 */
import ReadingSurface, { type ReadingSurfaceVariant } from "./ReadingSurface";
import UpdatedMeta from "./UpdatedMeta";

/** Props for PageHeader. */
interface PageHeaderProps {
  label?: string;
  title: string;
  dek?: string;
  /** ISO date YYYY-MM-DD when this page's info was last revised */
  updated?: string;
  /** Surface color tone for the intro dek band (defaults to soft green so pages are never flat grey). */
  tone?: ReadingSurfaceVariant;
}

/** Page title block; optional parts are omitted when their props are absent. */
export default function PageHeader({
  label,
  title,
  dek,
  updated,
  tone = "green",
}: PageHeaderProps) {
  return (
    <header className="mb-10 md:mb-12 max-w-measure">
      {label && (
        <p className="label mb-3 inline-flex items-center gap-2 text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>{label}</span>
        </p>
      )}
      <h1 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-tight text-ink">
        {title}
      </h1>
      {dek && (
        <ReadingSurface variant={tone} rail flush className="mt-4">
          <p className="text-lg text-ink-muted leading-relaxed">{dek}</p>
        </ReadingSurface>
      )}
      {updated && <UpdatedMeta date={updated} className="mt-4" />}
    </header>
  );
}
