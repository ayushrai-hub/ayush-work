/**
 * POW domain Products & Projects list — thin adapter over UniversalProjectShowcase.
 *
 * Preserves the ML Engineering `/pow/ml-engineer/projects` presentation as the
 * site-wide standard via UniversalProjectShowcase.
 *
 * Connects to:
 * - DomainProjectsPage; fromDomainProject; UniversalProjectShowcase
 */
import type { DomainProjectEntry } from "../../content/domains/domainPortfolios";
import { fromDomainProject } from "../../content/core/universalProject";
import UniversalProjectShowcase from "./UniversalProjectShowcase";

/** Props for the domain showcase list. */
export interface DomainProjectShowcaseProps {
  projects: readonly DomainProjectEntry[];
}

/** Domain portfolio projects rendered with the universal ML-style card. */
export default function DomainProjectShowcase({ projects }: DomainProjectShowcaseProps) {
  const cards = projects.map((project, index) => fromDomainProject(project, index));
  return <UniversalProjectShowcase projects={cards} />;
}
