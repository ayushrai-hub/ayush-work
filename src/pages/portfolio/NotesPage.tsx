/**
 * `/notes`: index of short notes, each linking to its detail page with kind and publish date.
 *
 * Static render of `notes` as tinted stage cards; no state.
 *
 * Connects to:
 * - Routed in src/App.tsx as `notes`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 *   Links to NoteDetailPage at `/notes/:slug`.
 * - Content from src/content (`notes`); components PageSEO, PageHeader, StageBrowseCard.
 * - Markdown twin `/notes.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import { notes } from "../../content";

/** Notes index component. Lazy-loaded by the `notes` route in src/App.tsx. */
export default function NotesPage() {
  return (
    <>
      <PageSEO
        title="Notes"
        description="Short notes from product and AI work."
        path="/notes"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Notes"
          title="Short form"
          dek="Learning, observation, process, reflection, grounded in real work."
          tone="amber"
        />
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {notes.map((n, index) => (
            <li key={n.slug} className="min-w-0">
              <StageBrowseCard
                title={n.title}
                summary={n.body.slice(0, 220) + (n.body.length > 220 ? "…" : "")}
                href={`/notes/${n.slug}`}
                meta={[n.kind, n.publishedAt]}
                tone={toneByIndex(index)}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
