/**
 * Showcase for the RevenueRoles GTM job intelligence table.
 *
 * The interactive table, filters, exports, and database live at revenueroles.in.
 * This section plays the two recorded walkthroughs and shows the working sheet,
 * the repository capture, and the live table. It does not re-host the private dataset.
 *
 * Connects to:
 * - homeGtm.jobIntel in src/content/homeGtm.ts
 * - public/images/ssdd/* captures
 * - MediaFigure / MediaFrame
 * - HomePage section #job-intelligence
 */
import { Link } from "react-router-dom";
import { homeGtm } from "../../content";
import LoomWalkthrough from "../editorial/LoomWalkthrough";
import MediaFigure from "../editorial/MediaFigure";

/** RevenueRoles job-table showcase on the shared pastel stage surface. */
export default function JobIntelShowcase() {
  const { title, summary, liveUrl, githubUrl, productHref, screenshots, note, walkthroughs } =
    homeGtm.jobIntel;

  return (
    <section
      id="job-intelligence"
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby="job-intelligence-heading"
    >
      <div className="gtm-stage gtm-stage--intel border p-5 md:p-6">
        <div className="max-w-measure">
          <p className="font-mono text-xs text-ink-faint">Product intelligence</p>
          <h2
            id="job-intelligence-heading"
            className="mt-2 font-display text-3xl text-ink md:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-4 text-ink-muted leading-relaxed">{summary}</p>
          <p className="mt-4 text-sm text-ink-faint leading-relaxed">{note}</p>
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

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {walkthroughs.map((item) => (
            <div key={item.loomId}>
              <LoomWalkthrough loomId={item.loomId} className="mb-3" />
              <Link to={item.href} className="link-accent text-sm">
                {item.linkLabel}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {screenshots.map((shot) => (
            <MediaFigure
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              badge="Capture"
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
