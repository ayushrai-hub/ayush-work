/**
 * `/explore-projects`: archive of work beyond the five GTM systems on the homepage.
 *
 * Selected work, Products, and Projects each use compact pastel
 * `ProjectDescriptionCard` surfaces (same `.gtm-stage` language as the Products
 * showcase) so summaries stay readable on the dotted ground.
 *
 * Connects to:
 * - Routed in src/App.tsx; prerendered via STATIC_PAGES
 * - Content: selectedWork, products, projects, pageUpdatedAt
 * - ProjectDescriptionCard + archiveCardFrom* adapters
 */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import PageSEO from "../../components/site/PageSEO";
import PageHeader from "../../components/editorial/PageHeader";
import ProjectDescriptionCard, {
  archiveCardFromProduct,
  archiveCardFromProject,
  archiveCardFromWork,
} from "../../components/editorial/ProjectDescriptionCard";
import {
  pageUpdatedAt,
  products,
  projects,
  selectedWork,
} from "../../content";

/** Shared two-column archive grid. */
function ArchiveCardGrid({ children }: { children: ReactNode }) {
  return (
    <ul className="mt-6 grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
      {children}
    </ul>
  );
}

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
        "job-intelligence-pipeline",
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

        <section className="mt-12" aria-labelledby="explore-selected-work-heading">
          <h2 id="explore-selected-work-heading" className="font-display text-2xl text-ink">
            Selected work
          </h2>
          <ArchiveCardGrid>
            {selectedWork.map((item) => (
              <li key={item.slug} className="min-w-0">
                <ProjectDescriptionCard card={archiveCardFromWork(item)} />
              </li>
            ))}
          </ArchiveCardGrid>
        </section>

        <section className="mt-14" aria-labelledby="explore-products-heading">
          <h2 id="explore-products-heading" className="font-display text-2xl text-ink">
            Products
          </h2>
          <ArchiveCardGrid>
            {otherProducts.map((item) => (
              <li key={item.slug} className="min-w-0">
                <ProjectDescriptionCard card={archiveCardFromProduct(item)} />
              </li>
            ))}
          </ArchiveCardGrid>
        </section>

        <section className="mt-14" aria-labelledby="explore-projects-heading">
          <h2 id="explore-projects-heading" className="font-display text-2xl text-ink">
            Projects
          </h2>
          <ArchiveCardGrid>
            {otherProjects.map((item) => (
              <li key={item.slug} className="min-w-0">
                <ProjectDescriptionCard card={archiveCardFromProject(item)} />
              </li>
            ))}
          </ArchiveCardGrid>
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Full indexes">
            <Link to="/work" className="btn-action">
              Work
            </Link>
            <Link to="/products" className="btn-action">
              Products
            </Link>
            <Link to="/projects" className="btn-action">
              Projects
            </Link>
          </nav>
        </section>
      </article>
    </>
  );
}
