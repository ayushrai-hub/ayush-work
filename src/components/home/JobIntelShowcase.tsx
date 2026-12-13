/**
 * Showcase for the RevenueRoles GTM job intelligence table.
 *
 * The interactive table, filters, exports, and database live at revenueroles.in.
 * This component shows verified UI captures in MediaFrame (via MediaFigure) and
 * deep links. The copy and captures sit on the same `.gtm-stage` surface as the
 * RevenueRoles and GTM-Strato showcase cards (`gtm-stage--intel`). It does not
 * re-host the private job dataset.
 *
 * Connects to:
 * - homeGtm.jobIntel in src/content/homeGtm.ts
 * - public/images/ssdd/* captures
 * - MediaFigure / MediaFrame
 * - HomePage section #job-intelligence
 */
import { Link } from "react-router-dom";
import { homeGtm } from "../../content";
import MediaFigure from "../editorial/MediaFigure";

/** RevenueRoles job-table showcase on the shared pastel stage surface. */
export default function JobIntelShowcase() {
  const { title, summary, liveUrl, githubUrl, productHref, screenshots, note } =
    homeGtm.jobIntel;

  return (
    <section
      id="job-intelligence"
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby="job-intelligence-heading"
    >
      <div className="gtm-stage gtm-stage--intel grid gap-10 border p-5 md:p-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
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
          <div className="mt-8 flex flex-wrap gap-2">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary btn-projects"
            >
              Open live table ↗
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action btn-github"
            >
              GitHub ↗
            </a>
            <Link to={productHref} className="btn-secondary btn-ai">
              Product page
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {screenshots.map((shot) => (
            <MediaFigure
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              badge="Live capture"
              aspectClassName="aspect-[16/10]"
              width={1280}
              height={800}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
