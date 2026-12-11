/**
 * `/explore-projects`: archive of work beyond the five GTM systems on the homepage.
 *
 * Lists selected work, products, and projects with links into existing detail pages.
 * Does not invent outcomes. Protected identity pages stay untouched.
 *
 * Connects to:
 * - Routed in src/App.tsx; prerendered via STATIC_PAGES
 * - Content: selectedWork, products, projects, pageUpdatedAt, person
 */
import { Link } from "react-router-dom";
import PageSEO from "../components/site/PageSEO";
import PageHeader from "../components/editorial/PageHeader";
import {
  pageUpdatedAt,
  products,
  projects,
  selectedWork,
} from "../content";

/** Explore-all-projects archive page. */
export default function ExploreProjectsPage() {
  const otherProducts = products.filter(
    (item) =>
      !["revenueroles"].includes(item.slug),
  );
  const otherProjects = projects.filter(
    (item) =>
      ![
        "gtm-strato",
        "revenue-intelligence-engine",
        "aiworks-leads",
        "relationship-intelligence-engine",
      ].includes(item.slug),
  );

  return (
    <>
      <PageSEO
        title="Explore all projects"
        description="Work, products, and experiments beyond the five GTM systems on the homepage."
        path="/explore-projects"
      />
      <article className="site-shell page-section">
        <PageHeader
          label="Archive"
          title="Explore all projects"
          dek="The homepage stays on GTM and revenue systems. Everything else lives here and on the detail pages it links to."
          updated={pageUpdatedAt("home")}
        />

        <section className="mt-12">
          <h2 className="font-display text-2xl text-ink">Selected work</h2>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {selectedWork.map((item) => (
              <li key={item.slug} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                <Link to={`/work/${item.slug}`} className="font-display text-lg text-ink hover:text-accent">
                  {item.title}
                </Link>
                <p className="max-w-xl text-sm text-ink-muted">{item.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl text-ink">Products</h2>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {otherProducts.map((item) => (
              <li key={item.slug} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                <Link to={`/products/${item.slug}`} className="font-display text-lg text-ink hover:text-accent">
                  {item.title}
                </Link>
                <p className="max-w-xl text-sm text-ink-muted">{item.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl text-ink">Projects</h2>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {otherProjects.map((item) => (
              <li key={item.slug} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                <Link
                  to={
                    item.relatedWorkSlug
                      ? `/work/${item.relatedWorkSlug}`
                      : `/projects#${item.slug}`
                  }
                  className="font-display text-lg text-ink hover:text-accent"
                >
                  {item.title}
                </Link>
                <p className="max-w-xl text-sm text-ink-muted">{item.summary}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-muted">
            Full indexes:{" "}
            <Link to="/work" className="link-accent">
              Work
            </Link>
            ,{" "}
            <Link to="/products" className="link-accent">
              Products
            </Link>
            ,{" "}
            <Link to="/projects" className="link-accent">
              Projects
            </Link>
            .
          </p>
        </section>
      </article>
    </>
  );
}
