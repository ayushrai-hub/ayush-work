/**
 * `/writing`: writing index. Lists on-site pieces when any exist, otherwise the external
 * writing hubs with a pointer to Medium.
 *
 * Entries render as tinted stage cards. When `onSiteWriting` is empty, shows EmptyNote and
 * the Medium link, then lists `writing`. Entries with `url` link out; others link to
 * `/writing/:slug`.
 *
 * Connects to:
 * - Routed in src/App.tsx as `writing`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`writing`, `onSiteWriting`, `person`); components PageSEO,
 *   PageHeader, EmptyNote, StageBrowseCard, ReadingSurface.
 * - Markdown twin `/writing.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import EmptyNote from "../../components/editorial/EmptyNote";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import { onSiteWriting, person, writing } from "../../content";

/** Writing index component. Lazy-loaded by the `writing` route in src/App.tsx. */
export default function WritingPage() {
  const hasOnSite = onSiteWriting.length > 0;
  const entries = hasOnSite ? onSiteWriting : writing;

  return (
    <>
      <PageSEO
        title="Writing"
        description="Essays and notes. On-site writing is still thin, Medium remains the hub for now."
        path="/writing"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Writing"
          title="Essays & notes"
          dek="Prefer careful sentences over volume. On-site pieces will grow here."
          tone="warm"
        />

        {!hasOnSite && (
          <ReadingSurface variant="warm" flush className="mb-10">
            <EmptyNote />
            <p className="mt-4 text-ink-muted">
              Until then, writing lives mainly on{" "}
              <a
                href={person.primaryProfiles.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-action"
              >
                Medium
              </a>
              .
            </p>
          </ReadingSurface>
        )}

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {entries.map((w, index) => (
            <li key={w.slug} className="min-w-0">
              <StageBrowseCard
                title={w.title}
                summary={w.summary}
                href={w.url ? undefined : `/writing/${w.slug}`}
                externalHref={w.url}
                meta={[
                  w.kind,
                  ...(w.publishedAt ? [w.publishedAt] : []),
                ]}
                tone={toneByIndex(index)}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
