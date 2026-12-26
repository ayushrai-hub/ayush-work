/**
 * Footer for POW-domain microsites.
 *
 * Lists in-domain nav, domain switcher (all engineering universes), and
 * bridges back to the main site. Reuses `.site-footer*` styles.
 *
 * Connects to:
 * - DomainMicrositeLayout
 * - engineeringDomains / domainSwitcherLinks
 */
import { Link } from "react-router-dom";
import { formatUpdated, person, siteMeta } from "../../content";
import {
  domainSwitcherLinks,
  type EngineeringDomain,
} from "../../content/domains/engineeringDomains";
import { POW_PATH } from "../../content/pow/powPages";

const copyrightYear = siteMeta.siteUpdatedAt.slice(0, 4);

/** Maps each POW domain id to a colored footer modifier (never plain grey). */
const DOMAIN_FOOTER_CLASS: Record<string, string> = {
  fde: "site-footer--blue",
  "product-management": "site-footer--amber",
  "devops-engineer": "site-footer--slate",
  "cloud-engineer": "site-footer--blue",
  "ai-benchmark": "site-footer--violet",
  "agentic-ai": "site-footer--violet",
  "revops-engineering": "site-footer--green",
  "ai-research-engineering": "site-footer--rose",
  "founding-engineer": "site-footer--warm",
  "ml-engineer": "site-footer--blue",
  "ai-data-scientist": "site-footer--green",
};

/** Props: active domain config. */
interface DomainFooterProps {
  domain: EngineeringDomain;
}

/** Domain microsite footer. */
export default function DomainFooter({ domain }: DomainFooterProps) {
  const switcher = domainSwitcherLinks();
  const toneClass = DOMAIN_FOOTER_CLASS[domain.id] ?? "site-footer--green";

  return (
    <footer className={`site-footer ${toneClass} mt-auto`}>
      <div className="site-footer__wash" aria-hidden="true" />
      <div className="site-shell site-footer__inner">
        <nav className="site-footer__nav" aria-label={`${domain.label} footer`}>
          <div className="site-footer__col">
            <p className="site-footer__col-label">{domain.short}</p>
            <ul className="site-footer__list">
              {domain.nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-label">Engineering domains</p>
            <ul className="site-footer__list">
              {switcher.map((item) => (
                <li key={item.homePath}>
                  <Link to={item.homePath} className="site-footer__link">
                    {item.short}
                    <span className="sr-only"> — {item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-label">Connect</p>
            <ul className="site-footer__list">
              <li>
                <a
                  href={person.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  <span>Resume</span>
                  <span className="site-footer__ext" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <Link to="/contact" className="site-footer__link">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={person.primaryProfiles.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  <span>GitHub</span>
                  <span className="site-footer__ext" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={person.primaryProfiles.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  <span>LinkedIn</span>
                  <span className="site-footer__ext" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-label">Hub</p>
            <ul className="site-footer__list">
              <li>
                <Link to={POW_PATH} className="site-footer__link">
                  All domains (POW)
                </Link>
              </li>
              <li>
                <Link to="/" className="site-footer__link">
                  Main site · GTM home
                </Link>
              </li>
              <li>
                <Link to="/gtm" className="site-footer__link">
                  GTM Engineering
                </Link>
              </li>
              <li>
                <Link to="/ai-engineering" className="site-footer__link">
                  AI Engineering
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div
          className="site-footer__rule site-footer__rule--bottom"
          role="presentation"
        />

        <div className="site-footer__bottom">
          <div className="site-footer__meta">
            <span>
              © {copyrightYear} {person.name} · {domain.label}
            </span>
            <span className="site-footer__dot" aria-hidden="true">
              ·
            </span>
            <time dateTime={siteMeta.siteUpdatedAt}>
              Info updated {formatUpdated(siteMeta.siteUpdatedAt)}
            </time>
            <span className="site-footer__dot" aria-hidden="true">
              ·
            </span>
            <span>{person.location}</span>
          </div>
          <p className="site-footer__closing">{domain.note}</p>
        </div>
      </div>
    </footer>
  );
}
