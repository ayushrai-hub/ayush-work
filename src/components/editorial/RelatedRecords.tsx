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

const BUTTON_TONES = ["btn-projects", "btn-architecture", "btn-gtm", "btn-ai"] as const;

/** Props for RelatedRecords. */
export interface RelatedRecordsProps {
  links: readonly RelatedRecordLink[];
}

/** Related-record link row. Hidden when there is nothing to show. */
export default function RelatedRecords({ links }: RelatedRecordsProps) {
  if (links.length === 0) return null;

  return (
    <section className="mb-10" aria-labelledby="related-records-label">
      <h2
        id="related-records-label"
        className="label mb-3 inline-flex items-center gap-2 text-accent"
      >
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span>Related</span>
      </h2>
      <ul className="flex list-none flex-wrap gap-2 p-0">
        {links.map((link, index) => (
          <li key={link.href}>
            <Link
              to={link.href}
              className={`btn-action ${BUTTON_TONES[index % BUTTON_TONES.length]}`}
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
