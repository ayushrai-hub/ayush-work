/**
 * `/pricing`: honest free-access statement for the public API and MCP surfaces.
 *
 * Agents and scanners (including Ora) look for an HTML `/pricing` page, not only
 * `/pricing.md`. Copy matches `renderPricingMarkdown` so HTML and Markdown stay aligned.
 * schema.org Offer (price 0 USD) is published for discoverability; there is no checkout.
 *
 * Connects to:
 * - Routed in src/App.tsx; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts
 * - Markdown twin `/pricing.md` from src/lib/agent/pricingDocs.ts
 * - Linked from Developers, footer, llms.txt, and homepage head describedby
 */
import { Link } from "react-router-dom";
import PageHeader from "../../components/editorial/PageHeader";
import Prose from "../../components/editorial/Prose";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import PageSEO from "../../components/site/PageSEO";
import { pageUpdatedAt, person } from "../../content";
import { API_ACCESS_NOTE, API_RATE_LIMIT_NOTE } from "../../lib/agent/openapi";
import { pricingOfferJsonLd } from "../../lib/agent/pricingOffer";

/** HTML pricing page. Lazy-loaded by the `pricing` route. */
export default function PricingPage() {
  return (
    <>
      <PageSEO
        title="Pricing"
        description="The public REST API and MCP server on ayushrai.site are free. There are no paid tiers."
        path="/pricing"
        jsonLd={pricingOfferJsonLd()}
      />
      <article className="site-shell page-section">
        <PageHeader
          label="Pricing"
          title="Pricing"
          dek="Free public API and MCP. No paid tiers, checkout, or metered billing."
          updated={pageUpdatedAt("developers")}
        />

        <ReadingSurface variant="neutral" rail flush className="mt-8">
          <Prose>
            <p>
              {person.name}&apos;s site is a personal portfolio and developer-discovery surface, not a
              paid API product. The same public records power the HTML pages, Markdown twins, search
              API, and MCP tools.
            </p>
          </Prose>
        </ReadingSurface>

        <section className="mt-12">
          <SectionHeading title="Public API and MCP" />
          <div className="mt-6 overflow-x-auto border border-rule">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-paper-elevated">
                  <th className="px-4 py-3 font-medium text-ink">Surface</th>
                  <th className="px-4 py-3 font-medium text-ink">Price</th>
                  <th className="px-4 py-3 font-medium text-ink">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-rule">
                  <td className="px-4 py-3 font-mono text-xs text-ink">GET /api/v1/*</td>
                  <td className="px-4 py-3 text-ink">Free</td>
                  <td className="px-4 py-3 text-ink-muted">{API_ACCESS_NOTE}</td>
                </tr>
                <tr className="border-b border-rule">
                  <td className="px-4 py-3 font-mono text-xs text-ink">POST /api/mcp</td>
                  <td className="px-4 py-3 text-ink">Free</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Same public records. Read-only tools. No authentication.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-ink">
                    Markdown, llms.txt, OpenAPI, ARD
                  </td>
                  <td className="px-4 py-3 text-ink">Free</td>
                  <td className="px-4 py-3 text-ink-muted">Static files. No account.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="copy-block copy-block--flush mt-4 text-sm">
            Rate limits: {API_RATE_LIMIT_NOTE}
          </p>
        </section>

        <section className="mt-12">
          <SectionHeading title="What this site does not sell" />
          <ReadingSurface variant="warm" flush>
            <Prose>
              <ul>
                <li>No paid API tiers, subscriptions, or usage-based billing.</li>
                <li>
                  No checkout, carts, or invoices. A schema.org Offer with price 0 USD is published on
                  this page so agents can read the free price without inventing tiers.
                </li>
                <li>
                  No separate sandbox dataset: see{" "}
                  <Link to="/sandbox">/sandbox</Link> for the labeled{" "}
                  <code>/api/sandbox/v1/*</code> alias over the same public records.
                </li>
                <li>
                  Custom software or evaluation work is arranged by email ({person.email}), not through
                  this API.
                </li>
              </ul>
            </Prose>
          </ReadingSurface>
        </section>

        <nav className="mt-12 flex flex-wrap gap-2" aria-label="Pricing related">
          <a href="/pricing.md" className="btn-action">
            pricing.md
          </a>
          <a href="/auth.md" className="btn-action">
            auth.md
          </a>
          <Link to="/developers" className="btn-action">
            Developers
          </Link>
          <Link to="/sandbox" className="btn-action">
            Sandbox
          </Link>
          <a href="/openapi.json" className="btn-action">
            OpenAPI
          </a>
        </nav>
      </article>
    </>
  );
}
