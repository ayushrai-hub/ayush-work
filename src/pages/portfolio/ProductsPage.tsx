/**
 * `/products`: product catalog using the universal ML-style project showcase.
 *
 * Flagship products first, then the rest by category. Each row is
 * UniversalProjectShowcase (pastel card, media, Explore system workflow).
 *
 * Connects to:
 * - App.tsx `products`; fromProduct; UniversalProjectShowcase
 */
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import UniversalProjectShowcase from "../../components/domain/UniversalProjectShowcase";
import {
  featuredProducts,
  otherProductsByCategory,
  pageUpdatedAt,
} from "../../content";
import { fromProduct } from "../../content/core/universalProject";

/** Products index with universal showcase cards. */
export default function ProductsPage() {
  const featured = featuredProducts();
  const groups = otherProductsByCategory();
  const featuredCards = featured.map((product, index) => fromProduct(product, index));
  let catalogOffset = featured.length;

  return (
    <>
      <PageSEO
        title="Products"
        description="Ayush Rai products: The Open Framework, AGENYRA, and MedVoice, plus earlier MVPs. Stages stay specific, building is not production."
        path="/products"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Products"
          title="Things I build"
          dek="Three flagship products first. Earlier work stays in the catalog. Stages describe what exists, not a percent complete. Each card uses the site-wide Products & Projects presentation."
          updated={pageUpdatedAt("products")}
          tone="blue"
        />

        <section aria-labelledby="featured-products">
          <h2
            id="featured-products"
            className="mb-4 border-b border-rule pb-2 font-display text-xl font-semibold text-ink"
          >
            Flagship
          </h2>
          <UniversalProjectShowcase projects={featuredCards} className="space-y-12" />
        </section>

        {groups.length > 0 ? (
          <div className="mt-12 space-y-12">
            <h2 className="font-display text-xl font-semibold text-ink">Also in the catalog</h2>
            {groups.map((group) => {
              const start = catalogOffset;
              const cards = group.items.map((product, index) =>
                fromProduct(product, start + index),
              );
              catalogOffset += group.items.length;
              return (
                <section
                  key={group.category}
                  aria-labelledby={`product-cat-${group.category}`}
                >
                  <h3
                    id={`product-cat-${group.category}`}
                    className="mb-4 border-b border-rule pb-2 text-base font-semibold text-ink"
                  >
                    {group.label}
                  </h3>
                  <UniversalProjectShowcase
                    projects={cards}
                    startIndex={start}
                    className="space-y-12"
                  />
                </section>
              );
            })}
          </div>
        ) : null}

        <ContactCta prompt="To discuss an AI product or software build in this catalog, use contact, resume, or Calendly." />
      </div>
    </>
  );
}
