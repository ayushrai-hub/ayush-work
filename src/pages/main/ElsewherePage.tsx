/**
 * `/elsewhere`: map of external profiles, with primary profiles first and the rest by category.
 *
 * Primary profiles and category groups render as tinted stage cards. Archived profiles sit
 * behind a toggle (`showArchive` state).
 *
 * Connects to:
 * - Routed in src/App.tsx as `elsewhere`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`elsewhere`, `primaryElsewhere`, `archivedElsewhere`, type
 *   `ProfileLink`); components PageSEO, PageHeader, StageBrowseCard, ReadingSurface.
 * - Markdown twin `/elsewhere.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { useMemo, useState } from "react";
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import {
  archivedElsewhere,
  elsewhere,
  primaryElsewhere,
} from "../../content";

/** Elsewhere page component. Lazy-loaded by the `elsewhere` route in src/App.tsx. */
export default function ElsewherePage() {
  const [showArchive, setShowArchive] = useState(false);

  const primaryIds = useMemo(
    () => new Set(primaryElsewhere.map((p) => p.id)),
    [],
  );

  const activeGroups = useMemo(
    () =>
      elsewhere
        .map((group) => ({
          ...group,
          profiles: group.profiles.filter(
            (p) => !p.archive && !primaryIds.has(p.id),
          ),
        }))
        .filter((group) => group.profiles.length > 0),
    [primaryIds],
  );

  return (
    <>
      <PageSEO
        title="Elsewhere"
        description="Profiles across code, research, writing, and community."
        path="/elsewhere"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Elsewhere"
          title="Elsewhere on the internet"
          dek="Identity map: primary first, the rest by category."
          tone="slate"
        />

        <section className="mb-10">
          <h2 className="font-display text-xl text-ink font-semibold mb-4">Primary</h2>
          <ul className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {primaryElsewhere.map((p, index) => (
              <li key={p.id} className="min-w-0">
                <StageBrowseCard
                  title={p.name}
                  summary={p.description ?? ""}
                  externalHref={p.url}
                  tone={toneByIndex(index)}
                />
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-10">
          {activeGroups.map((group, groupIndex) => (
            <section key={group.category}>
              <h2 className="label mb-4">{group.label}</h2>
              <ul className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
                {group.profiles.map((p, index) => (
                  <li key={p.id} className="min-w-0">
                    <StageBrowseCard
                      title={p.name}
                      summary={p.description ?? ""}
                      externalHref={p.url}
                      tone={toneByIndex(groupIndex + index)}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {archivedElsewhere.length > 0 && (
          <section className="mt-10">
            <button
              type="button"
              onClick={() => setShowArchive((v) => !v)}
              className="label text-ink-muted hover:text-ink"
              aria-expanded={showArchive}
            >
              {showArchive ? "Hide archive" : "Show archive"} ·{" "}
              {archivedElsewhere.length}
            </button>
            {showArchive && (
              <ul className="mt-4 grid list-none grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {archivedElsewhere.map((p) => (
                  <li key={p.id} className="min-w-0">
                    <ReadingSurface variant="neutral" flush>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-ink hover:text-accent"
                      >
                        {p.name} ↗
                      </a>
                      <p className="mt-1 text-sm text-ink-muted">{p.description ?? ""}</p>
                    </ReadingSurface>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>
    </>
  );
}
