/**
 * Homepage showcase teaser for the 12-domain GTM Knowledge Map.
 *
 * Gives readers on `/` a visual, scannable preview of all 12 GTM domains organized from
 * business fundamentals (01) to technical execution (12), and links directly to the
 * dedicated `/gtm-knowledge-map` page and `/gtm`.
 *
 * Connects to:
 * - Rendered on HomePage (src/pages/main/HomePage.tsx).
 * - Content: `gtmKnowledgeDomains`, `gtmKnowledgeMapMeta`, `GTM_KNOWLEDGE_MAP_PATH` from src/content.
 * - Styles: `.gtm-stage*`, `.btn-primary`, `.btn-action` in src/index.css.
 */
import { Link } from "react-router-dom";
import {
  GTM_KNOWLEDGE_MAP_PATH,
  gtmKnowledgeDomains,
  gtmKnowledgeMapMeta,
} from "../../content";

/** Compact 12-domain visual preview and CTA on the main homepage. */
export default function GtmKnowledgeMapTeaser() {
  const totalTopics = gtmKnowledgeDomains.reduce(
    (sum, domain) => sum + domain.topics.length,
    0,
  );

  return (
    <section
      id="gtm-knowledge-map"
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby="gtm-knowledge-map-teaser-heading"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-ink-faint">
            {gtmKnowledgeMapMeta.subtitle}
          </p>
          <h2
            id="gtm-knowledge-map-teaser-heading"
            className="mt-2 font-display text-3xl text-ink md:text-4xl"
          >
            {gtmKnowledgeMapMeta.title}
          </h2>
          <p className="mt-3 max-w-measure text-ink-muted leading-relaxed">
            {gtmKnowledgeMapMeta.dek} From GTM strategy, ICP research, and outbound sales to
            RevOps, Clay/n8n automation, retention, and analytics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <Link to={GTM_KNOWLEDGE_MAP_PATH} className="btn-primary">
            Open GTM knowledge map →
          </Link>
        </div>
      </div>

      {/* 12-domain visual overview grid */}
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {gtmKnowledgeDomains.map((domain) => (
          <li key={domain.slug}>
            <Link
              to={`${GTM_KNOWLEDGE_MAP_PATH}#gtm-map-${domain.slug}`}
              className={`gtm-stage gtm-stage--${domain.tone} group flex h-full flex-col justify-between rounded-sm border p-4 hover:border-accent`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-ink-faint">
                    {domain.number}
                  </span>
                  <span className="font-mono text-[0.65rem] text-ink-faint">
                    {domain.topics.length} topics
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-ink group-hover:text-accent transition-colors">
                  {domain.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {domain.summary}
                </p>
              </div>
              <p className="mt-3 truncate border-t border-rule/70 pt-2 font-mono text-[0.68rem] text-ink-faint">
                {domain.topics.slice(0, 3).join(" · ")}
              </p>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-ink-faint">
        <span>
          01 Business fundamentals → 12 Technical execution · {totalTopics} concepts mapped
        </span>
        <Link to="/gtm" className="btn-action">
          Also on GTM engineering page →
        </Link>
      </div>
    </section>
  );
}
