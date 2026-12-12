/**
 * Canonical Skills & Tools page for a POW engineering domain.
 *
 * One ToolCatalog directory per domain (GTM skills page parity). Tools come
 * only from domainPortfolios — no invented stack.
 *
 * Connects to:
 * - App.tsx; ToolCatalog; domainPortfolios
 */
import { Link, Navigate, useLocation } from "react-router-dom";
import DomainWorkflowExplorer from "../components/domain/DomainWorkflowExplorer";
import PageHeader from "../components/editorial/PageHeader";
import ToolCatalog from "../components/home/ToolCatalog";
import ContactCta from "../components/site/ContactCta";
import PageSEO from "../components/site/PageSEO";
import { getDomainPortfolio } from "../content/domainPortfolios";
import { getDomainByPathname } from "../content/engineeringDomains";

/** Resolve domain home from a satellite path. */
function homeFromSatellite(pathname: string): string {
  return pathname.replace(/\/(about|skills|projects)\/?$/, "") || pathname;
}

/** Domain skills & tools directory. */
export default function DomainSkillsPage() {
  const { pathname } = useLocation();
  const homePath = homeFromSatellite(pathname);
  const domain = getDomainByPathname(homePath);
  const portfolio = domain ? getDomainPortfolio(domain.id) : undefined;

  if (!domain || !portfolio) {
    return <Navigate to="/pow" replace />;
  }

  const toolCount = portfolio.toolGroups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <>
      <PageSEO
        title={`Skills & tools · ${domain.label}`}
        description={`Tools and capabilities Ayush Rai uses in ${domain.label}, with honest usage status and project links.`}
        path={`${domain.homePath}/skills`}
      />
      <article>
        <div className="site-shell page-section">
          <PageHeader
            label={domain.label}
            title="Skills & Tools"
            dek={`${portfolio.toolGroups.length} categories · ${toolCount} tools. Logos are vendor marks. Status stays honest: Built with, Used, or Experimented.`}
          />
          <p className="mb-2 max-w-measure text-sm text-ink-muted">
            Domain home:{" "}
            <Link to={domain.homePath} className="btn-action">
              {domain.short}
            </Link>
            . Projects:{" "}
            <Link to={`${domain.homePath}/projects`} className="btn-action">
              Products &amp; Projects
            </Link>
            . Site-wide GTM stack:{" "}
            <Link to="/skills-and-tools" className="btn-action">
              Skills &amp; tools (site)
            </Link>
            .
          </p>
        </div>
        <ToolCatalog
          embedded
          groups={portfolio.toolGroups}
          showExploredBadge
          statusLabels={{
            shipped: "Built with",
            used: "Used",
            explored: "Experimented",
          }}
        />
        <div className="site-shell page-section border-t border-rule">
          <DomainWorkflowExplorer
            sectionId={`${portfolio.workflow.sectionId}-skills`}
            eyebrow="How tools connect"
            title={portfolio.workflow.title}
            dek={portfolio.workflow.dek}
            stages={portfolio.workflow.stages}
            tones={portfolio.workflow.tones}
          />
        </div>
        <section className="site-shell page-section border-t border-rule">
          <ContactCta prompt="If a tool maps to a role you are hiring for, open contact or the resume." />
        </section>
      </article>
    </>
  );
}
