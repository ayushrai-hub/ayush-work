/**
 * `/principles`: numbered working principles, each with a statement and an "In practice" note.
 *
 * Static render of `principles`; no state. Numbers come from list order; each item has an
 * `id` anchor (`#<slug>`).
 *
 * Connects to:
 * - Routed in src/App.tsx as `principles`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 *   HomePage quotes `principles[0]` and links here.
 * - Content from src/content (`principles`); components PageSEO, PageHeader.
 * - Markdown twin `/principles.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import HighlightedInsight from "../../components/editorial/HighlightedInsight";
import { principles } from "../../content";

/** Principles page component. Lazy-loaded by the `principles` route in src/App.tsx. */
export default function PrinciplesPage() {
  return (
    <>
      <PageSEO
        title="Principles"
        description="Working principles for how Ayush builds and writes about work."
        path="/principles"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Principles"
          title="How I try to work"
          dek="Statements with practice notes, not posters."
          tone="warm"
        />
        <ol className="max-w-measure space-y-10">
          {principles.map((p, i) => (
            <li id={p.slug} key={p.slug} className="scroll-mt-24">
              <ReadingSurface variant="neutral" rail flush>
                <p className="font-mono text-xs text-ink-faint mb-2">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="font-display text-2xl text-ink">{p.title}</h2>
                <HighlightedInsight className="mt-3">
                  “{p.statement}”
                </HighlightedInsight>
                <p className="mt-3 text-ink-muted leading-relaxed">
                  <span className="label mr-2">In practice</span>
                  {p.inPractice}
                </p>
              </ReadingSurface>
            </li>
          ))}
        </ol>
        <p className="copy-block copy-block--flush mt-12 text-sm">
          Want the practical side—how I learn unfamiliar tech fast, handle feedback, work with
          teams, and live work snapshots &amp; videos?{" "}
          <Link to="/how-i-work" className="btn-action">
            Read How I work
          </Link>
          .
        </p>
      </div>
    </>
  );
}
