/**
 * `/resume`: short on-site resume with positioning, experience highlights, and education.
 *
 * Static render; no state. Header and domain resume buttons use `person.resumeUrl`
 * (life.ayushrai.site/resume). This page is the on-site digest and links there in the prose.
 * The meta description makes no download promise.
 *
 * Connects to:
 * - Routed in src/App.tsx as `resume`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 * - Content from src/content (`person`, `experience`, `education`); components PageSEO, PageHeader, Prose, ReadingSurface.
 * - Markdown twin `/resume.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import { education, experience, person } from "../../content";

/** Resume page component. Lazy-loaded by the `resume` route in src/App.tsx. */
export default function ResumePage() {
  return (
    <>
      <PageSEO
        title="Resume"
        description="Brief summary of experience and education."
        path="/resume"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Resume"
          title="Summary export"
          dek="A short on-site digest of the roles and education already published here."
          tone="blue"
        />

        <Prose className="mb-10">
          <p>{person.positioning}</p>
          <p>
            Open to global remote roles. Role-specific resumes, including a GTM version, are on{" "}
            <a href="https://life.ayushrai.site/resume" className="link-accent">
              life.ayushrai.site/resume
            </a>
            . Mentoring bookings are on{" "}
            <a href="https://topmate.io/ayush_rai02" className="link-accent">
              Topmate
            </a>
            .
          </p>
        </Prose>

        <section className="mb-12">
          <h2 className="font-display text-xl md:text-2xl text-ink font-semibold mb-6">Experience</h2>
          <ul className="max-w-measure space-y-6">
            {experience.map((role) => (
              <li key={role.slug}>
                <h3 className="font-display text-lg text-ink">
                  {role.title}, {role.organization}
                </h3>
                <p className="meta-row mt-1">
                  <span>{role.location}</span>
                </p>
                <ReadingSurface variant="neutral" flush className="mt-2">
                  <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">
                    {role.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </ReadingSurface>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl md:text-2xl text-ink font-semibold mb-6">Education</h2>
          <ul className="max-w-measure space-y-4">
            {education.map((ed) => (
              <li key={ed.slug} className="copy-block copy-block--flush">
                <h3 className="font-medium text-ink">{ed.degree}</h3>
                <p className="text-sm text-ink-muted">
                  {ed.institution}
                  {ed.start && ed.end ? ` · ${ed.start} – ${ed.end}` : ""}
                  {ed.grade ? ` · ${ed.grade}` : ""}
                </p>
                {ed.note && <p className="text-sm text-ink-muted">{ed.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
