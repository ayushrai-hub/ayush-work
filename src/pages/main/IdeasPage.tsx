/**
 * `/ideas`: list of ideas with status, theme, summary, rationale, and optional next step.
 *
 * Static render of `ideas` as tinted stage cards. Each item has an `id` anchor (`#<slug>`).
 *
 * Connects to:
 * - Routed in src/App.tsx as `ideas`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 *   HomePage's research section links its idea titles here (without an anchor).
 * - Content from src/content (`ideas`); components PageSEO, PageHeader, StageBrowseCard.
 * - Markdown twin `/ideas.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import { ideas } from "../../content";

/** Ideas page component. Lazy-loaded by the `ideas` route in src/App.tsx. */
export default function IdeasPage() {
  return (
    <>
      <PageSEO
        title="Ideas"
        description="Ideas in progress, seeds, explorations, and builds tied to real themes."
        path="/ideas"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Ideas"
          title="In the hopper"
          dek="Derived from real work themes, not startup Mad Libs."
          tone="violet"
        />
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {ideas.map((idea, index) => {
            const summary = [
              idea.summary,
              `Why: ${idea.why}`,
              idea.nextStep ? `Next: ${idea.nextStep}` : null,
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <li key={idea.slug} className="min-w-0 scroll-mt-24" id={idea.slug}>
                <StageBrowseCard
                  title={idea.title}
                  summary={summary}
                  meta={[idea.status, idea.theme]}
                  tone={toneByIndex(index)}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
