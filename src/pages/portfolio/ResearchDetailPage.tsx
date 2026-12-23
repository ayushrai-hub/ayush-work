/**
 * `/research/:slug`: one research note or investigation with period, status, technologies,
 * disclaimer, and optional context, methods, findings, funding note, and confirmation list.
 *
 * Looks up the record with `getResearchBySlug`. An unknown slug renders MissingRecord ("Research
 * not found", noindex). The per-item `needsConfirmation` caveats are shown here and in
 * the Markdown twin under "Needs confirmation".
 *
 * Connects to:
 * - Routed in src/App.tsx as `research/:slug`; every `research[].slug` is prerendered and in the
 *   sitemap via src/lib/publicRoutes.ts. ResearchPage and HomePage link here.
 * - Content from src/content (`getResearchBySlug`); components PageSEO, PageHeader, Prose,
 *   TechnicalMetadata, EditorialSection, ReadingSurface.
 * - Markdown twin `/research/<slug>.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { Link, useParams } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import MissingRecord from "../../components/site/MissingRecord";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import TechnicalMetadata from "../../components/editorial/TechnicalMetadata";
import EditorialSection from "../../components/editorial/EditorialSection";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import { getResearchBySlug } from "../../content";

/** Research detail component. Lazy-loaded by the `research/:slug` route in src/App.tsx. */
export default function ResearchDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getResearchBySlug(slug) : undefined;

  if (!item) {
    return <MissingRecord title="Research not found" backTo="/research" backLabel="Back to research" />;
  }

  return (
    <>
      <PageSEO
        title={item.title}
        description={item.summary}
        path={`/research/${item.slug}`}
      />
      <article className="site-shell page-section">
        <PageHeader
          label={item.status}
          title={item.title}
          dek={item.summary}
        />

        <TechnicalMetadata
          className="mb-6"
          items={[
            { label: "Period", value: item.period },
            { label: "Status", value: item.status },
            { label: "Technologies", value: item.technologies.join(", ") },
          ]}
        />

        <aside className="mb-8 max-w-measure">
          <ReadingSurface variant="rose" flush>
            <p className="text-sm text-ink-muted italic">{item.disclaimer}</p>
          </ReadingSurface>
        </aside>

        {item.context && (
          <EditorialSection label="Context" surface="neutral" rail>
            <Prose>
              <p>{item.context}</p>
            </Prose>
          </EditorialSection>
        )}

        {item.methods && item.methods.length > 0 && (
          <section className="mb-8">
            <h2 className="label mb-3">Methods</h2>
            <ReadingSurface variant="blue" flush>
              <ul className="max-w-measure list-disc pl-5 space-y-1 text-ink-muted">
                {item.methods.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </ReadingSurface>
          </section>
        )}

        {item.findings && (
          <EditorialSection label="Findings" surface="green" rail>
            <Prose>
              <p>{item.findings}</p>
            </Prose>
          </EditorialSection>
        )}

        {item.fundingNote && (
          <p className="text-sm text-ink-faint max-w-measure">{item.fundingNote}</p>
        )}

        {item.needsConfirmation && item.needsConfirmation.length > 0 && (
          <aside className="mt-10 max-w-measure text-sm text-ink-faint italic">
            <p className="not-italic text-xs font-semibold text-ink-muted mb-2">
              Needs confirmation
            </p>
            <ul className="list-disc pl-5 space-y-1">
              {item.needsConfirmation.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </aside>
        )}

        <p className="mt-12">
          <Link to="/research" className="btn-action">
            ← All research
          </Link>
        </p>
      </article>
    </>
  );
}
