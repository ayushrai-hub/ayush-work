/**
 * `/education`: full education list with dates, grades, coursework, and notes.
 *
 * Static render of `education` as tinted stage cards. The date/grade line is omitted when a
 * record has none of them.
 *
 * Connects to:
 * - Routed in src/App.tsx as `education`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 *   AboutPage links here ("Full education list") and TimelinePage links education entries here.
 * - Content from src/content (`education`); components PageSEO, PageHeader, StageBrowseCard.
 * - Markdown twin `/education.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import StageBrowseCard, { toneByIndex } from "../../components/editorial/StageBrowseCard";
import { education } from "../../content";

/** Education page component. Lazy-loaded by the `education` route in src/App.tsx. */
export default function EducationPage() {
  return (
    <>
      <PageSEO
        title="Education"
        description="Education and learning, factual list."
        path="/education"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Education"
          title="Schooling"
          dek="Formal education and selected learning, with dates and grades where applicable."
          tone="blue"
        />
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {education.map((ed, index) => {
            const meta = [
              ed.institution + (ed.location ? ` · ${ed.location}` : ""),
              ...(ed.start || ed.end ? [`${ed.start ?? ""} – ${ed.end ?? ""}`] : []),
              ...(ed.grade ? [ed.grade] : []),
            ];
            const summary = [
              ed.coursework && ed.coursework.length > 0
                ? ed.coursework.join(" · ")
                : null,
              ed.note,
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <li id={ed.slug} key={ed.slug} className="min-w-0 scroll-mt-24">
                <StageBrowseCard
                  title={ed.degree}
                  summary={summary || ed.institution}
                  meta={meta}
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
