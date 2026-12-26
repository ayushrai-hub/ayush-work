/**
 * `/research`: index of research notes, investigations, and experiments with status and period.
 *
 * Static render of `research` as tinted stage cards; no state.
 *
 * Connects to:
 * - Routed in src/App.tsx as `research`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 *   Links to ResearchDetailPage at `/research/:slug`.
 * - Content from src/content (`research`); components PageSEO, PageHeader, StageBrowseCard.
 * - Markdown twin `/research.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import { research } from "../../content";

/** Research index component. Lazy-loaded by the `research` route in src/App.tsx. */
export default function ResearchPage() {
  return (
    <>
      <PageSEO
        title="Research"
        description="Notes, investigations, and experiments, not peer-reviewed publications."
        path="/research"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Research"
          title="Investigations"
          dek="Status is Note, Investigation, or Experiment. Treat claims cautiously."
          tone="violet"
        />
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {research.map((r, index) => (
            <li key={r.slug} className="min-w-0">
              <StageBrowseCard
                title={r.title}
                summary={r.summary}
                href={`/research/${r.slug}`}
                meta={[r.status, r.period]}
                tone={toneByIndex(index)}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
