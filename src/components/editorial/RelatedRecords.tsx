/**
 * Related case studies, products, and projects for a detail page.
 *
 * Renders nothing when `links` is empty. Each link is a real in-site route
 * produced by `relatedRecordLinks`.
 *
 * Connects to:
 * - WorkDetailPage and ProductDetailPage.
 * - relatedRecordLinks in src/content/relatedRecords.ts.
 */
import { Link } from "react-router-dom";
import type { RelatedRecordLink } from "../../content";

/** Props for RelatedRecords. */
export interface RelatedRecordsProps {
  links: readonly RelatedRecordLink[];
}

/** Related-record link row. Hidden when there is nothing to show. */
export default function RelatedRecords({ links }: RelatedRecordsProps) {
  if (links.length === 0) return null;

  return (
    <section className="mb-10" aria-labelledby="related-records-label">
      <h2 id="related-records-label" className="label mb-3">
        Related
      </h2>
      <ul className="flex list-none flex-wrap gap-2 p-0">
        {links.map((link) => (
          <li key={link.href}>
            <Link to={link.href} className="btn-action">
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
