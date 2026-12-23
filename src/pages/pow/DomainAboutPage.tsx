/**
 * Canonical About / Profile page for a POW engineering domain.
 *
 * Resolves the domain from the URL (`/pow/{role}/about`), loads domainPortfolios
 * copy, and renders pastel cards + workflow. Does not invent biography.
 *
 * Connects to:
 * - App.tsx under DomainMicrositeLayout; domainPortfolios; DomainCardGrid
 */
import { Link, Navigate, useLocation } from "react-router-dom";
import DomainCardGrid from "../../components/domain/DomainCardGrid";
import DomainWorkflowExplorer from "../../components/domain/DomainWorkflowExplorer";
import PageHeader from "../../components/editorial/PageHeader";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import ContactCta from "../../components/site/ContactCta";
import PageSEO from "../../components/site/PageSEO";
import { person } from "../../content";
import { getDomainPortfolio } from "../../content/domains/domainPortfolios";
import { getDomainByPathname } from "../../content/domains/engineeringDomains";

/** Resolve domain home from a satellite path. */
function homeFromSatellite(pathname: string): string {
  return pathname.replace(/\/(about|skills|projects)\/?$/, "") || pathname;
}

/** Domain about / profile page. */
export default function DomainAboutPage() {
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
        title={`About · ${domain.label}`}
        description={portfolio.about.dek}
        path={`${domain.homePath}/about`}
      />
      <article>
        <div className="site-shell page-section">
          <PageHeader
            label={portfolio.about.eyebrow}
            title={portfolio.about.title}
            dek={portfolio.about.dek}
          />
          <div className="mt-8 grid items-start gap-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-12">
            {person.portrait && (
              <PortraitFrame
                src={person.portrait}
                alt={`${person.name} — ${domain.label}`}
                width={736}
                height={920}
                loading="eager"
                caption={`${person.name} · ${domain.label}`}
                className="w-44 sm:w-56 md:sticky md:top-24 md:w-full"
                imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            )}
            <ReadingSurface variant="neutral" rail flush>
              <div className="max-w-measure space-y-4 text-ink-muted leading-relaxed">
                {portfolio.about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
            </ReadingSurface>
          </div>
          <div className="mt-10">
            <p className="font-mono text-xs text-ink-faint">Focus</p>
            <ReadingSurface variant="blue" flush className="mt-3">
              <ul className="list-disc space-y-2 pl-5 text-ink-muted">
                {portfolio.about.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ReadingSurface>
          </div>
          <ReadingSurface variant="warm" rail flush className="mt-8">
            <p className="font-mono text-xs uppercase tracking-wide text-ink-faint">
              Philosophy
            </p>
            <p className="mt-2 text-ink-muted leading-relaxed">{portfolio.about.philosophy}</p>
          </ReadingSurface>
          <p className="mt-8 text-sm text-ink-muted">
            Full interactive proof:{" "}
            <Link to={domain.homePath} className="btn-action">
              {domain.label} home
            </Link>
            . Skills:{" "}
            <Link to={`${domain.homePath}/skills`} className="btn-action">
              Skills &amp; Tools
            </Link>
            .
          </p>
        </div>

        <div className="site-shell page-section border-t border-rule space-y-16">
          <DomainCardGrid
            headingId={`${domain.id}-about-cards`}
            eyebrow="Core capabilities"
            title="Where this discipline shows up"
            dek="Cards point at existing evidence pages — not a second resume."
            cards={portfolio.domainCards}
          />
          <DomainWorkflowExplorer
            sectionId={`${portfolio.workflow.sectionId}-about`}
            eyebrow={portfolio.workflow.eyebrow}
            title={portfolio.workflow.title}
            dek={portfolio.workflow.dek}
            stages={portfolio.workflow.stages}
            tones={portfolio.workflow.tones}
          />
        </div>

        <section className="site-shell page-section border-t border-rule">
          <ContactCta prompt="If this domain matches a role you are hiring for, open contact or the resume." />
        </section>
      </article>
    </>
  );
}
