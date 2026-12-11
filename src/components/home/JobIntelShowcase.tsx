/**
 * Showcase for the RevenueRoles GTM job intelligence table.
 *
 * The interactive table, filters, exports, and database live at revenueroles.in.
 * This component shows verified UI captures and deep links. It does not re-host
 * the private job dataset or invent a second backend in this portfolio repo.
 *
 * Connects to:
 * - homeGtm.jobIntel in src/content/homeGtm.ts
 * - public/images/ssdd/* captures
 * - HomePage section #job-intelligence
 */
import { Link } from "react-router-dom";
import { homeGtm } from "../../content";

/** RevenueRoles job-table showcase with live product links. */
export default function JobIntelShowcase() {
  const { title, summary, liveUrl, githubUrl, productHref, screenshots, note } =
    homeGtm.jobIntel;

  return (
    <section
      id="job-intelligence"
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby="job-intelligence-heading"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
        <div>
          <p className="font-mono text-xs text-ink-faint">Product intelligence</p>
          <h2
            id="job-intelligence-heading"
            className="mt-2 font-display text-3xl text-ink md:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">{summary}</p>
          <p className="mt-4 max-w-measure text-sm text-ink-faint leading-relaxed">{note}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Open live table
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              GitHub
            </a>
            <Link to={productHref} className="btn-ghost">
              Product page
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {screenshots.map((shot) => (
            <figure
              key={shot.src}
              className="overflow-hidden border border-rule bg-paper-elevated shadow-sm"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                className="h-auto w-full"
                loading="lazy"
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
