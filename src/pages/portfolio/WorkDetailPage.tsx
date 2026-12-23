/**
 * `/work/:slug`: case study with type, status, years, stack, links, the narrative sections
 * (context, problem, role, thinking, execution, outcome), lessons, and a confirmation list.
 *
 * Narrative sections use Layer-2 reading surfaces (warm problem, green outcome, numbered
 * thinking/execution when ordinal or sentence structure allows) so prose is not raw on the
 * dotted canvas. Looks up the item with `getWorkBySlug`. An unknown slug renders MissingRecord
 * ("Work not found", noindex). Products whose `relatedWorkSlug` matches this item get a
 * "Product page" link, rendered inside the `item.links` block, so it only appears when the
 * work item has a `links` object. The per-item `needsConfirmation` caveats are shown here and in
 * the Markdown twin under "Needs confirmation".
 *
 * Connects to:
 * - Routed in src/App.tsx as `work/:slug`; every `work[].slug` is prerendered and in the sitemap
 *   via src/lib/publicRoutes.ts. WorkPage, HomePage (via WorkRow), ProductDetailPage, and
 *   TimelinePage link here.
 * - Content from src/content (`getWorkBySlug`, `products`); components PageSEO, PageHeader, Prose,
 *   TechnicalMetadata, EditorialSection, ReadingSurface, StructuredList, HighlightedInsight,
 *   MediaGallery, MediaFrame, LoomWalkthrough, RelatedRecords.
 * - Markdown twin `/work/<slug>.md` built by `workPage()` in src/lib/agent/markdown.ts.
 */
import { Link, useParams } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import MissingRecord from "../../components/site/MissingRecord";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import TechnicalMetadata from "../../components/editorial/TechnicalMetadata";
import EditorialSection from "../../components/editorial/EditorialSection";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import HighlightedInsight from "../../components/editorial/HighlightedInsight";
import StructuredList, {
  splitExecutionSteps,
  splitOrdinalPoints,
} from "../../components/editorial/StructuredList";
import MediaGallery from "../../components/editorial/MediaGallery";
import MediaFrame from "../../components/editorial/MediaFrame";
import LoomWalkthrough from "../../components/editorial/LoomWalkthrough";
import RelatedRecords from "../../components/editorial/RelatedRecords";
import WorkflowExploreButton from "../../components/workflow/WorkflowExploreButton";
import { getRecordVisuals, getWorkBySlug, products, relatedRecordLinks } from "../../content";
import { yearLabel } from "../../lib/format";

/** Work case study component. Lazy-loaded by the `work/:slug` route in src/App.tsx. */
export default function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getWorkBySlug(slug) : undefined;

  if (!item) {
    return (
      <MissingRecord
        title="Work not found"
        dek="That case study isn’t here."
        backTo="/work"
        backLabel="Back to work"
      />
    );
  }

  const visuals = getRecordVisuals(item.slug);
  const thinkingPoints = splitOrdinalPoints(item.thinking);
  const executionSteps = splitExecutionSteps(item.execution);
  const related = relatedRecordLinks(item.relatedSlugs, item.slug);
  const metaItems = [
    ...(item.categoryLabel ? [{ label: "Category", value: item.categoryLabel }] : []),
    { label: "Type", value: item.type.replace("-", " ") },
    { label: "Status", value: item.status },
    {
      label: "Years",
      value: yearLabel(item.yearStart, item.yearEnd),
    },
    { label: "Stack", value: item.technologies.join(", ") },
  ];

  return (
    <>
      <PageSEO
        title={item.title}
        description={`${item.title} by Ayush Rai. ${item.summary}`}
        path={`/work/${item.slug}`}
      />
      <article className="site-shell page-section">
        <PageHeader label="Case study" title={item.title} dek={item.summary} />

        <section className="mb-8" aria-labelledby="case-context-label">
          <h2 id="case-context-label" className="label mb-3">
            Context
          </h2>
          <TechnicalMetadata items={metaItems} className="mb-4" />
          <ReadingSurface variant="neutral" flush>
            <Prose>
              <p>{item.context}</p>
            </Prose>
          </ReadingSurface>
        </section>

        <p className="mb-8 flex flex-wrap gap-2">
          {item.links?.demo && (
            <a
              href={item.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action"
            >
              Live / demo ↗
            </a>
          )}
          {item.links?.github && (
            <a
              href={item.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action"
            >
              Source repository ↗
            </a>
          )}
          {products
            .filter((product) => product.relatedWorkSlug === item.slug)
            .map((product) => (
              <Link
                key={product.slug}
                to={`/products/${product.slug}`}
                className="btn-action"
              >
                Product page
              </Link>
            ))}
          <WorkflowExploreButton slug={item.slug} className="btn-action" />
        </p>

        <LoomWalkthrough loomId={item.loomId} />

        {visuals && (visuals.gallery.length > 0 || visuals.diagram) && (
          <section className="mb-10 space-y-6">
            {visuals.gallery.length > 0 && (
              <MediaGallery
                items={visuals.gallery}
                heading="Artifacts & interface screens"
                ariaLabel={`${item.title} visual gallery`}
              />
            )}
            {visuals.diagram && (
              <div>
                <h2 className="label mb-3">Architecture &amp; pipeline flow</h2>
                <MediaFrame aspect="auto" className="overflow-hidden">
                  <pre className="overflow-x-auto bg-paper-elevated p-4 font-mono text-xs leading-relaxed text-ink">
                    {visuals.diagram}
                  </pre>
                </MediaFrame>
              </div>
            )}
          </section>
        )}

        <EditorialSection id="problem" label="Problem" surface="warm" rail>
          <Prose>
            <p>{item.problem}</p>
          </Prose>
        </EditorialSection>

        <EditorialSection id="role" label="Role" surface="neutral" rail>
          <Prose>
            <p>{item.role}</p>
          </Prose>
        </EditorialSection>

        <section id="thinking" className="mb-10" aria-labelledby="thinking-label">
          <h2 id="thinking-label" className="label mb-3">
            Thinking
          </h2>
          {thinkingPoints ? (
            <StructuredList
              items={thinkingPoints}
              aria-label={`${item.title} architectural principles`}
            />
          ) : (
            <ReadingSurface variant="blue" rail flush>
              <Prose>
                <p>{item.thinking}</p>
              </Prose>
            </ReadingSurface>
          )}
        </section>

        <section id="execution" className="mb-10" aria-labelledby="execution-label">
          <h2 id="execution-label" className="label mb-3">
            Execution
          </h2>
          {executionSteps ? (
            <StructuredList
              items={executionSteps}
              aria-label={`${item.title} implementation stages`}
            />
          ) : (
            <ReadingSurface variant="blue" flush>
              <Prose>
                <p>{item.execution}</p>
              </Prose>
            </ReadingSurface>
          )}
        </section>

        <EditorialSection id="outcome" label="Outcome" surface="green" rail>
          <Prose>
            <p>{item.outcome}</p>
          </Prose>
        </EditorialSection>

        {item.lessons.length > 0 && (
          <section id="lessons" className="mb-10" aria-labelledby="lessons-label">
            <h2 id="lessons-label" className="label mb-3">
              Lessons
            </h2>
            <div className="flex max-w-measure flex-col gap-3">
              {item.lessons.map((lesson) => (
                <HighlightedInsight key={lesson}>{lesson}</HighlightedInsight>
              ))}
            </div>
          </section>
        )}

        <RelatedRecords links={related} />

        {item.needsConfirmation && item.needsConfirmation.length > 0 && (
          <aside className="mt-12 max-w-measure rounded-sm border border-rule bg-paper-elevated px-4 py-3 text-sm text-ink-faint italic">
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

        <ContactCta
          title="Discuss this work"
          prompt={`If this case study is relevant to a role or project, open the resume or book a short call. Status of ${item.title}: ${item.status}.`}
        />

        <p className="mt-12">
          <Link to="/work" className="btn-action">
            ← All work
          </Link>
        </p>
      </article>
    </>
  );
}
