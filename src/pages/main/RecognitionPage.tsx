/**
 * `/recognition`: featured certificates and awards, plus a toggleable archive.
 *
 * Featured items render as tinted stage cards. `showArchive` state controls the archive list,
 * which stays in the DOM with `hidden` so its anchors exist. On mount, if `location.hash` names
 * an archived item, the archive opens so the deep link is visible.
 *
 * Connects to:
 * - Routed in src/App.tsx as `recognition` (legacy `/certifications` redirects here); prerendered
 *   via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`featuredRecognition`, `archivedRecognition`); components PageSEO,
 *   PageHeader, StageBrowseCard, ReadingSurface.
 * - Markdown twin `/recognition.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { useEffect, useState } from "react";
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import { archivedRecognition, featuredRecognition } from "../../content";

/** Recognition page component. Lazy-loaded by the `recognition` route in src/App.tsx. */
export default function RecognitionPage() {
  const [showArchive, setShowArchive] = useState(false);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (id && archivedRecognition.some((item) => item.slug === id)) {
      setShowArchive(true);
    }
  }, []);

  return (
    <>
      <PageSEO
        title="Recognition"
        description="Featured certifications and archived recognition."
        path="/recognition"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Recognition"
          title="Certificates & awards"
          dek="Featured first. Older items are in the archive below, no vanity strip."
          tone="amber"
        />

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {featuredRecognition.map((r, index) => (
            <li id={r.slug} key={r.slug} className="min-w-0 scroll-mt-24">
              <StageBrowseCard
                title={r.title}
                summary={r.description}
                externalHref={r.link}
                meta={[r.issuer, r.date, r.category]}
                tone={toneByIndex(index)}
              />
            </li>
          ))}
        </ul>

        {archivedRecognition.length > 0 && (
          <div className="mt-12">
            <button
              type="button"
              className="label text-ink-muted hover:text-ink"
              aria-expanded={showArchive}
              onClick={() => setShowArchive((v) => !v)}
            >
              {showArchive ? "Hide archive" : `Show archive (${archivedRecognition.length})`}
            </button>
            <ul hidden={!showArchive} className="mt-6 grid list-none grid-cols-1 gap-4 md:grid-cols-2">
              {archivedRecognition.map((r) => (
                <li id={r.slug} key={r.slug} className="min-w-0 scroll-mt-24">
                  <ReadingSurface variant="neutral" flush>
                    <h3 className="font-medium text-ink">{r.title}</h3>
                    <p className="text-sm text-ink-muted">
                      {r.issuer} · {r.date}
                    </p>
                  </ReadingSurface>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
