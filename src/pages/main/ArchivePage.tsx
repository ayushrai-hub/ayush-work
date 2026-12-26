/**
 * `/archive`: list of earlier sites and superseded work, each with an optional external pointer.
 *
 * Static render of the `archive` records as tinted stage cards; no state.
 *
 * Connects to:
 * - Routed in src/App.tsx as `archive`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`archive`); components PageSEO, PageHeader, StageBrowseCard.
 * - Markdown twin `/archive.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import { archive } from "../../content";

/** Archive page component. Lazy-loaded by the `archive` route in src/App.tsx. */
export default function ArchivePage() {
  return (
    <>
      <PageSEO
        title="Archive"
        description="Pointers to earlier sites and superseded work."
        path="/archive"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Archive"
          title="Earlier selves"
          dek="Not deleted, de-emphasized. Pointers to older homes and retired claims."
          tone="slate"
        />
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {archive.map((item, index) => (
            <li key={item.slug} className="min-w-0">
              <StageBrowseCard
                title={item.title}
                summary={item.summary}
                externalHref={item.pointer}
                meta={item.year ? [String(item.year)] : []}
                tone={toneByIndex(index)}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
