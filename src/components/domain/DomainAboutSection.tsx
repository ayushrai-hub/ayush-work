/**
 * Shared "About me" section with portrait and domain-specific introduction for POW homepages.
 *
 * Reads verified per-domain bio copy from `domainPortfolios.ts` and `person.portrait` from
 * `person.ts` so every POW universe homepage opens with Ayush's conference speaker portrait
 * and his introduction for that specific engineering domain.
 *
 * Connects to:
 * - Rendered on all 11 POW homepages (`FdePowPage`, `ProductManagementPowPage`, `DevopsPowPage`,
 *   `CloudEngineerPowPage`, `BenchmarkEngineeringPage`, `AgenticPowPage`, `RevopsPowPage`,
 *   `AiResearchEngineeringPowPage`, `FoundingEngineerPowPage`, `MlEngineerPowPage`,
 *   `AiDataScientistPowPage`).
 * - Uses `PortraitFrame`, `ReadingSurface`, `toneBandClass`, `toneFor`, `asDomainKey`.
 */
import { Link } from "react-router-dom";
import PortraitFrame from "../editorial/PortraitFrame";
import ReadingSurface from "../editorial/ReadingSurface";
import { asDomainKey, toneBandClass, toneFor } from "../editorial/domainSurfaces";
import { getDomainPortfolio, type PowDomainId } from "../../content/domains/domainPortfolios";
import { engineeringDomains } from "../../content/domains/engineeringDomains";
import { person } from "../../content";

/** Props for DomainAboutSection. */
export interface DomainAboutSectionProps {
  /** POW domain id from `domainPortfolios.ts`. */
  domainId: PowDomainId;
  /** Extra classes on the outer section. */
  className?: string;
}

/** Editorial "About me" band pairing Ayush's portrait with the active domain's introduction. */
export default function DomainAboutSection({
  domainId,
  className = "",
}: DomainAboutSectionProps) {
  const domain = engineeringDomains.find((item) => item.id === domainId);
  const portfolio = getDomainPortfolio(domainId);
  if (!domain || !portfolio) return null;

  const surface = asDomainKey(domain.id);
  const headingId = `${domain.id}-about-me`;

  return (
    <section
      id={headingId}
      aria-labelledby={`${headingId}-title`}
      className={toneBandClass(toneFor(surface, "about-me"), className)}
    >
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-12">
        {person.portrait && (
          <PortraitFrame
            src={person.portrait}
            alt={`${person.name} — ${domain.label}`}
            width={736}
            height={920}
            loading="eager"
            caption={`${person.name} · ${domain.label}`}
            className="w-44 sm:w-56 md:w-full"
            imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
          />
        )}
        <div className="min-w-0">
          <p className="font-mono text-xs tracking-wide text-ink-faint">
            About me · {domain.label}
          </p>
          <h2
            id={`${headingId}-title`}
            className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl"
          >
            {portfolio.about.title}
          </h2>
          <p className="mt-2 max-w-measure text-base text-ink-muted">
            {portfolio.about.dek}
          </p>
          <ReadingSurface variant="neutral" rail flush className="mt-5">
            <div className="max-w-measure space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {portfolio.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </ReadingSurface>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <Link to={`${domain.homePath}/about`} className="btn-secondary btn-who">
              Full {domain.short} about
            </Link>
            <Link to={`${domain.homePath}/skills`} className="btn-secondary btn-ai">
              Skills &amp; Tools
            </Link>
            <Link to={`${domain.homePath}/projects`} className="btn-secondary btn-projects">
              Products &amp; Projects
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
