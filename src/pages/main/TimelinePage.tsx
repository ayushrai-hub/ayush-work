/**
 * `/timeline`: reverse-chronological list of education, roles, projects, products,
 * leadership, recognition, and life entries.
 *
 * Sorts a copy of `timeline` by `date` descending. Entries render as tinted stage cards
 * with optional links via `relatedHref`.
 *
 * Connects to:
 * - Routed in src/App.tsx as `timeline`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 *   AboutPage and HomePage link here.
 * - Content from src/content (`timeline`, plus work, research, education, experience, leadership,
 *   and recognition slugs for links and anchors); components PageSEO, PageHeader, StageBrowseCard.
 * - Markdown twin `/timeline.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import {
  archivedRecognition,
  education,
  experience,
  featuredRecognition,
  leadership,
  research,
  timeline,
  work,
} from "../../content";

/** Slug sets of the records each page renders, used to decide whether an entry can link to it. */
const SLUGS = {
  work: new Set(work.map((item) => item.slug)),
  research: new Set(research.map((item) => item.slug)),
  education: new Set(education.map((item) => item.slug)),
  role: new Set(experience.map((item) => item.slug)),
  leadership: new Set(leadership.map((item) => item.slug)),
  recognition: new Set([...featuredRecognition, ...archivedRecognition].map((item) => item.slug)),
};

/** List page for each timeline kind whose records render with `id={slug}` anchors. */
const LIST_PAGES: Record<string, { path: string; slugs: Set<string> }> = {
  education: { path: "/education", slugs: SLUGS.education },
  role: { path: "/about", slugs: SLUGS.role },
  leadership: { path: "/leadership", slugs: SLUGS.leadership },
  recognition: { path: "/recognition", slugs: SLUGS.recognition },
};

/**
 * Page link for a timeline entry, or null when there is no slug or the kind has no page.
 */
function relatedHref(kind: string, slug?: string) {
  if (!slug) return null;
  if (kind === "project" || kind === "product") {
    if (SLUGS.work.has(slug)) return `/work/${slug}`;
    if (SLUGS.research.has(slug)) return `/research/${slug}`;
    return null;
  }
  const list = LIST_PAGES[kind];
  if (!list) return null;
  return list.slugs.has(slug) ? `${list.path}#${slug}` : list.path;
}

/** Timeline page component. Lazy-loaded by the `timeline` route in src/App.tsx. */
export default function TimelinePage() {
  const sorted = [...timeline].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageSEO
        title="Timeline"
        description="Chronological spine of education, roles, products, and life markers."
        path="/timeline"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Timeline"
          title="The long arc"
          dek="Work, builds, and study. The role entries name the company and the job, not a tenure."
          tone="violet"
        />
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {sorted.map((entry, index) => {
            const href = relatedHref(entry.kind, entry.relatedSlug);
            const dateLabel =
              entry.kind === "role"
                ? null
                : `${entry.date}${entry.endDate ? ` – ${entry.endDate}` : ""}`;
            return (
              <li key={entry.id} className="min-w-0">
                <StageBrowseCard
                  title={entry.title}
                  summary={entry.summary}
                  href={href ?? undefined}
                  showOpenAction={false}
                  meta={[
                    ...(dateLabel ? [dateLabel] : []),
                    entry.kind.charAt(0).toUpperCase() + entry.kind.slice(1),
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
