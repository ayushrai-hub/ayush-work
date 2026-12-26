/**
 * Footer for the AI Engineering microsite only.
 *
 * Lists the four microsite pages, proof-of-work labs, and a bridge back to
 * the GTM-focused main site. Reuses `.site-footer*` visual language.
 *
 * Connects to:
 * - AiEngineeringLayout
 * - person, siteMeta; POW routes for labs
 */
import { Link } from "react-router-dom";
import { formatUpdated, person, siteMeta } from "../../content";
import { aiEngPowLabs } from "../../content/domains/aiEngineeringHome";

const copyrightYear = siteMeta.siteUpdatedAt.slice(0, 4);

/** Microsite footer. */
export default function AiEngineeringFooter() {
  return (
    <footer className="site-footer site-footer--blue mt-auto">
      <div className="site-footer__wash" aria-hidden="true" />
      <div className="site-shell site-footer__inner">
        <nav className="site-footer__nav" aria-label="AI Engineering footer">
          <div className="site-footer__col">
            <p className="site-footer__col-label">AI Engineering</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/ai-engineering" className="site-footer__link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/ai-engineering/about" className="site-footer__link">
                  About
                </Link>
              </li>
              <li>
                <Link to="/ai-engineering/experience" className="site-footer__link">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/ai-engineering/skills" className="site-footer__link">
                  Skills &amp; Tools
                </Link>
              </li>
              <li>
                <Link to="/ai-engineering/data" className="site-footer__link">
                  Data &amp; Projects
                </Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="site-footer__col-label">Proof of work</p>
            <ul className="site-footer__list">
              {aiEngPowLabs.map((lab) => (
                <li key={lab.href}>
                  <Link to={lab.href} className="site-footer__link">
                    {lab.title}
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
            <p className="site-footer__col-label">Main site</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/" className="site-footer__link">
                  GTM Engineering home
                </Link>
              </li>
              <li>
                <Link to="/gtm" className="site-footer__link">
                  GTM portfolio
                </Link>
              </li>
              <li>
                <Link to="/who-is-ayush" className="site-footer__link">
                  Who is Ayush?
                </Link>
              </li>
              <li>
                <Link to="/developers" className="site-footer__link">
                  Developers / API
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
              © {copyrightYear} {person.name} · AI Engineering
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
          <p className="site-footer__closing">
            The model proposes. Deterministic software decides what sticks.
          </p>
        </div>
      </div>
    </footer>
  );
}
