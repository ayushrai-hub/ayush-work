/**
 * `/products/:slug`: product detail with stage, audience, links, thesis, problem, approach,
 * architecture, maturity, trade-offs, and open questions.
 *
 * Looks up the product with `getProductBySlug` from the `slug` route param. An unknown slug
 * renders MissingRecord ("Product not found", noindex). Optional
 * sections render only when their fields exist; architecture keys with empty values are
 * dropped. Emits CreativeWork JSON-LD via `productJsonLd`. Links to the build log when it has
 * entries, otherwise explains that the log is empty.
 *
 * Connects to:
 * - Routed in src/App.tsx as `products/:slug`; every `products[].slug` is prerendered and in the
 *   sitemap via src/lib/publicRoutes.ts. ProductsPage, HomePage, and WorkDetailPage link here.
 * - Content from src/content (`getProductBySlug`, `productStageLabels`, `productCategoryLabels`,
 *   type `Product`, `getWorkflowBySlug`); `productNode` from src/lib/structuredData.ts; components
 *   PageSEO, PageHeader, Prose, MetaList, WorkflowExploreButton, LoomWalkthrough,
 *   RelatedRecords. A Loom slot and related links come from the matching case study.
 * - Markdown twin `/products/<slug>.md` built by `productPage()` in src/lib/agent/markdown.ts.
 */
import { Link, useParams } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import MissingRecord from "../../components/site/MissingRecord";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import TechnicalMetadata from "../../components/editorial/TechnicalMetadata";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import EditorialSection from "../../components/editorial/EditorialSection";
import MediaGallery from "../../components/editorial/MediaGallery";
import MediaFrame from "../../components/editorial/MediaFrame";
import LoomWalkthrough from "../../components/editorial/LoomWalkthrough";
import RelatedRecords from "../../components/editorial/RelatedRecords";
import StructuredList from "../../components/editorial/StructuredList";
import WorkflowExploreButton from "../../components/workflow/WorkflowExploreButton";
import {
  getProductBySlug,
  getRecordVisuals,
  getWorkBySlug,
  productCategoryLabels,
  productStageLabels,
  relatedRecordLinks,
  type Product,
} from "../../content";
import { productNode } from "../../lib/structuredData";

/** schema.org CreativeWork for a product, from the node shared with the Schema Feed. */
function productJsonLd(product: Product) {
  return { "@context": "https://schema.org", ...productNode(product) };
}

/** Plain bulleted list used for audience, maturity, and trade-off sections. */
function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-measure list-disc space-y-2 pl-5 text-ink-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Product detail component. Lazy-loaded by the `products/:slug` route in src/App.tsx. */
export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return <MissingRecord title="Product not found" backTo="/products" backLabel="Back to products" />;
  }

  const archEntries = Object.entries(product.architecture).filter(
    ([, value]) => value && (Array.isArray(value) ? value.length : true),
  );
  const stageLabel = productStageLabels[product.stage];
  const visuals = getRecordVisuals(product.slug);
  const study = product.relatedWorkSlug ? getWorkBySlug(product.relatedWorkSlug) : undefined;
  const related = relatedRecordLinks(study?.relatedSlugs, product.slug);

  return (
    <>
      <PageSEO
        title={product.title}
        description={`${product.title} by Ayush Rai. ${product.summary}`}
        path={`/products/${product.slug}`}
        jsonLd={productJsonLd(product)}
      />
      <article className="site-shell page-section">
        <PageHeader
          label={`${stageLabel} · ${productCategoryLabels[product.category]}`}
          title={product.title}
          dek={product.summary}
        />

        <TechnicalMetadata
          className="mb-4"
          items={[
            { label: "Stage", value: stageLabel },
            {
              label: "Audience",
              value: product.audience.join("; "),
            },
          ]}
        />
        <ReadingSurface variant="neutral" flush className="mb-8">
          <Prose>
            <p>{product.stageExplanation}</p>
          </Prose>
        </ReadingSurface>

        <p className="mb-10 flex flex-wrap gap-2">
          {product.demoUrl && (
            <a
              href={product.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action btn-architecture"
            >
              Live site ↗
            </a>
          )}
          {product.githubUrl && (
            <a
              href={product.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action btn-github"
            >
              Source repository ↗
            </a>
          )}
          {product.relatedWorkSlug && (
            <Link to={`/work/${product.relatedWorkSlug}`} className="btn-action btn-projects">
              Case study
            </Link>
          )}
          {product.log.length > 0 && (
            <Link to={`/products/${product.slug}/log`} className="btn-action btn-who">
              Build log
            </Link>
          )}
          <WorkflowExploreButton slug={product.slug} className="btn-action btn-architecture" />
        </p>

        <LoomWalkthrough loomId={study?.loomId} />

        {visuals && (visuals.gallery.length > 0 || visuals.diagram) && (
          <section className="mb-10 space-y-6">
            {visuals.gallery.length > 0 && (
              <MediaGallery
                items={visuals.gallery}
                heading="Product screens & artifacts"
                ariaLabel={`${product.title} visual gallery`}
              />
            )}
            {visuals.diagram && (
              <div>
                <h2 className="label mb-3">System flow</h2>
                <MediaFrame aspect="auto" className="overflow-hidden">
                  <pre className="overflow-x-auto bg-paper-elevated p-4 font-mono text-xs leading-relaxed text-ink">
                    {visuals.diagram}
                  </pre>
                </MediaFrame>
              </div>
            )}
          </section>
        )}

        {product.thesis && (
          <EditorialSection label="Thesis" surface="blue" rail>
            <Prose>
              <p>{product.thesis}</p>
            </Prose>
          </EditorialSection>
        )}

        <EditorialSection label="Problem" surface="warm" rail>
          <Prose>
            <p>{product.problem}</p>
          </Prose>
        </EditorialSection>

        <section className="mb-10">
          <h2 className="font-display text-xl text-ink font-semibold mb-4">Intended users</h2>
          <ReadingSurface variant="neutral" flush>
            <BulletList items={product.audience} />
          </ReadingSurface>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-xl text-ink font-semibold mb-4">Approach</h2>
          <ReadingSurface variant="neutral" rail flush>
            <Prose>
              <p>{product.approach}</p>
              {product.why && <p>{product.why}</p>}
            </Prose>
          </ReadingSurface>
          {product.workflow && product.workflow.length > 0 && (
            <div className="mt-4">
              <StructuredList
                items={product.workflow}
                aria-label={`${product.title} workflow`}
              />
            </div>
          )}
        </section>

        {archEntries.length > 0 && (
          <section className="mb-10">
            <h2 className="font-display text-xl text-ink font-semibold mb-4">Architecture</h2>
            <ReadingSurface variant="blue" flush>
              <dl className="max-w-measure space-y-3">
                {archEntries.map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-xs font-medium text-ink-faint capitalize">
                      {key}
                    </dt>
                    <dd className="text-ink-muted">
                      {Array.isArray(value) ? value.join("; ") : value}
                    </dd>
                  </div>
                ))}
              </dl>
            </ReadingSurface>
          </section>
        )}

        {product.maturity && (
          <section className="mb-10">
            <h2 className="font-display text-xl text-ink font-semibold mb-4">What exists</h2>
            <div className="max-w-measure space-y-4">
              <ReadingSurface variant="green" flush>
                <h3 className="font-display text-lg text-ink">Implemented</h3>
                <BulletList items={product.maturity.implemented} />
              </ReadingSurface>
              <ReadingSurface variant="warm" flush>
                <h3 className="font-display text-lg text-ink">Experimental</h3>
                <BulletList items={product.maturity.experimental} />
              </ReadingSurface>
              <ReadingSurface variant="neutral" flush>
                <h3 className="font-display text-lg text-ink">Planned</h3>
                <BulletList items={product.maturity.planned} />
              </ReadingSurface>
            </div>
          </section>
        )}

        {(product.tradeoffs?.length || product.openQuestions.length > 0) && (
          <section className="mb-10">
            <h2 className="font-display text-xl text-ink font-semibold mb-4">Trade-offs and open questions</h2>
            <ReadingSurface variant="rose" flush>
              {product.tradeoffs && product.tradeoffs.length > 0 && (
                <BulletList items={product.tradeoffs} />
              )}
              {product.openQuestions.length > 0 && (
                <ul className="mt-4 max-w-measure list-disc space-y-2 pl-5 text-ink-muted">
                  {product.openQuestions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              )}
            </ReadingSurface>
          </section>
        )}

        {product.log.length === 0 && (
          <section className="mb-10">
            <h2 className="font-display text-xl text-ink font-semibold mb-4">Build log</h2>
            <ReadingSurface variant="neutral" flush>
              <Prose>
                <p>
                  No verified build-log entries yet.{" "}
                  <Link to={`/products/${product.slug}/log`} className="btn-action">
                    The log page
                  </Link>{" "}
                  stays empty until a date is backed by a repository record or a
                  dated document.
                </p>
              </Prose>
            </ReadingSurface>
          </section>
        )}

        <RelatedRecords links={related} />

        <ContactCta
          title="Discuss this product"
          prompt={`If ${product.title} is relevant to a role or engagement, open the resume or schedule a conversation. Current stage: ${stageLabel}.`}
        />

        <p className="mt-12">
          <Link to="/products" className="btn-action">
            All products
          </Link>
        </p>
      </article>
    </>
  );
}
