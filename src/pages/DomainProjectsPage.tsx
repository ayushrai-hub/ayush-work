/**
 * Canonical Products & Projects page for a POW engineering domain.
 *
 * One visual directory per domain with screenshots / Loom placeholders from
 * domainPortfolios. Does not invent media URLs.
 *
 * Connects to:
 * - App.tsx; DomainProjectShowcase; domainPortfolios; copy-block for satellite nav copy
 */
import { Link, Navigate, useLocation } from "react-router-dom";
import DomainProjectShowcase from "../components/domain/DomainProjectShowcase";
import DomainWorkflowExplorer from "../components/domain/DomainWorkflowExplorer";
import PageHeader from "../components/editorial/PageHeader";
import ContactCta from "../components/site/ContactCta";
import PageSEO from "../components/site/PageSEO";
import { getDomainPortfolio } from "../content/domainPortfolios";
import { getDomainByPathname } from "../content/engineeringDomains";

/** Resolve domain home from a satellite path. */
function homeFromSatellite(pathname: string): string {
  return pathname.replace(/\/(about|skills|projects)\/?$/, "") || pathname;
}

/** Domain products & projects showcase. */
export default function DomainProjectsPage() {
  const { pathname } = useLocation();
  const homePath = homeFromSatellite(pathname);
  const domain = getDomainByPathname(homePath);
  const portfolio = domain ? getDomainPortfolio(domain.id) : undefined;

  if (!domain || !portfolio) {
    return <Navigate to="/pow" replace />;
  }

  return (
    <>
      <PageSEO
        title={`Products & projects · ${domain.label}`}
        description={`Products and projects in ${domain.label} — with honest status, stack, and media placeholders where captures are not published yet.`}
        path={`${domain.homePath}/projects`}
      />
      <article>
        <div className="site-shell page-section">
          <PageHeader
            label={domain.label}
            title="Products & Projects"
            dek={`${portfolio.projects.length} entries tied to public work on this site. Screenshots and Loom embeds appear only when a real asset exists; otherwise placeholders stay labeled.`}
          />
          <p className="copy-block copy-block--flush mb-2 text-sm">
            Skills directory:{" "}
            <Link to={`${domain.homePath}/skills`} className="btn-action">
              Skills &amp; Tools
            </Link>
            . Interactive lab:{" "}
            <Link to={domain.homePath} className="btn-action">
              {domain.short} home
            </Link>
            .
            {portfolio.evidencePath ? (
              <>
                {" "}
                Evidence:{" "}
                <Link to={portfolio.evidencePath} className="btn-action">
                  {portfolio.evidenceLabel ?? "Data & Evidence"}
                </Link>
                .
              </>
            ) : null}
          </p>
          <DomainProjectShowcase projects={portfolio.projects} />
        </div>
        <div className="site-shell page-section border-t border-rule">
          <DomainWorkflowExplorer
            sectionId={`${portfolio.workflow.sectionId}-projects`}
            eyebrow={portfolio.workflow.eyebrow}
            title={portfolio.workflow.title}
            dek={portfolio.workflow.dek}
            stages={portfolio.workflow.stages}
            tones={portfolio.workflow.tones}
          />
        </div>
        <section className="site-shell page-section border-t border-rule">
          <ContactCta prompt="If a project maps to a role you are hiring for, open contact or the resume." />
        </section>
      </article>
    </>
  );
}
