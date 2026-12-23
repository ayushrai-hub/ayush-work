/**
 * Standard homepage sections injected into POW domain homes.
 *
 * Adds pastel domain cards + interactive workflow explorer without rewriting
 * existing POW lab pages. GTM and AI Engineering do not use this component.
 *
 * Connects to:
 * - DomainMicrositeLayout (renders when pathname === domain.homePath)
 * - domainPortfolios; DomainCardGrid; DomainWorkflowExplorer
 */
import { Link } from "react-router-dom";
import { getDomainPortfolio } from "../../content/domains/domainPortfolios";
import type { EngineeringDomain } from "../../content/domains/engineeringDomains";
import { asDomainKey, toneBandClass, toneFor } from "../editorial/domainSurfaces";
import DomainCardGrid from "./DomainCardGrid";
import DomainWorkflowExplorer from "./DomainWorkflowExplorer";

/** Props: current domain from DomainMicrositeLayout. */
export interface DomainHomeExtrasProps {
  domain: EngineeringDomain;
}

/** Shared portfolio sections below a POW homepage outlet. */
export default function DomainHomeExtras({ domain }: DomainHomeExtrasProps) {
  const portfolio = getDomainPortfolio(domain.id);
  if (!portfolio) return null;

  const skillsPath = `${domain.homePath}/skills`;
  const projectsPath = `${domain.homePath}/projects`;
  const aboutPath = `${domain.homePath}/about`;
  const surface = asDomainKey(domain.id);

  return (
    <div className="border-t border-rule">
      <div className="site-shell page-section space-y-16">
        <DomainCardGrid
          headingId={`${domain.id}-core-domains`}
          eyebrow="Core capabilities"
          title={`${domain.short} engineering domains`}
          dek="Pastel cards map this universe’s focus areas to existing proof pages. They organize evidence already on this site — they do not invent new specialties."
          cards={portfolio.domainCards}
          tone={toneFor(surface, "core-capabilities")}
        />

        <DomainWorkflowExplorer
          sectionId={portfolio.workflow.sectionId}
          eyebrow={portfolio.workflow.eyebrow}
          title={portfolio.workflow.title}
          dek={portfolio.workflow.dek}
          stages={portfolio.workflow.stages}
          tones={portfolio.workflow.tones}
          tone={toneFor(surface, "domain-workflow")}
        />

        <section
          aria-labelledby={`${domain.id}-universe-nav`}
          className={toneBandClass(toneFor(surface, "universe-nav"))}
        >
          <p className="font-mono text-xs text-ink-faint">Domain universe</p>
          <h2
            id={`${domain.id}-universe-nav`}
            className="mt-2 font-display text-2xl text-ink md:text-3xl"
          >
            Explore this domain
          </h2>
          <p className="copy-block copy-block--flush mt-3">
            Canonical pages for this microsite. Labs and case studies above stay where they are.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            <li>
              <Link to={aboutPath} className="btn-secondary btn-who">
                About
              </Link>
            </li>
            <li>
              <Link to={skillsPath} className="btn-secondary btn-ai">
                Skills &amp; Tools
              </Link>
            </li>
            <li>
              <Link to={projectsPath} className="btn-secondary btn-projects">
                Products &amp; Projects
              </Link>
            </li>
            {portfolio.evidencePath ? (
              <li>
                <Link to={portfolio.evidencePath} className="btn-secondary btn-architecture">
                  {portfolio.evidenceLabel ?? "Data & Evidence"}
                </Link>
              </li>
            ) : null}
          </ul>
        </section>
      </div>
    </div>
  );
}
