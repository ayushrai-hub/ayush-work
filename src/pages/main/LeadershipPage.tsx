/**
 * `/leadership`: community and extracurricular roles with organization, period, category, and skills.
 *
 * Static render of `leadership` as tinted stage cards. Each item has an `id` anchor (`#<slug>`).
 * Claims still awaiting confirmation live in `leadershipNeedsConfirmation` and are not rendered here.
 *
 * Connects to:
 * - Routed in src/App.tsx as `leadership` (legacy `/extracurriculars` redirects here); prerendered
 *   via STATIC_PAGES in src/lib/publicRoutes.ts. AboutPage and TimelinePage link here.
 * - Content from src/content (`leadership`); components PageSEO, PageHeader, StageBrowseCard.
 * - Markdown twin `/leadership.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import { leadership } from "../../content";

/** Leadership page component. Lazy-loaded by the `leadership` route in src/App.tsx. */
export default function LeadershipPage() {
  return (
    <>
      <PageSEO
        title="Leadership"
        description="Grounded community and extracurricular roles, evidence over inflation."
        path="/leadership"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Leadership"
          title="Community & extracurriculars"
          dek="Grounded roles only. Inflated claims stay off this page."
          tone="warm"
        />
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {leadership.map((item, index) => {
            const summary = [
              item.narrative,
              item.skills ? item.skills.join(" · ") : null,
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <li id={item.slug} key={item.slug} className="min-w-0 scroll-mt-24">
                <StageBrowseCard
                  title={item.title}
                  summary={summary}
                  externalHref={item.link}
                  meta={[
                    item.organization,
                    item.period,
                    item.category.replace("-", " "),
                  ]}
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
