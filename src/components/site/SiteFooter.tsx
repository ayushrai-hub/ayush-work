/**
 * Editorial site footer: identity band, five-column navigation, agent surfaces, bottom strip.
 *
 * Columns are intentional groups (Work, Engineering, About, Connect, For AI Agents) rather than
 * a flat link dump. External destinations open in a new tab with a small arrow mark. Freshness
 * dates come from `siteMeta.siteUpdatedAt`. Phone stays public beside the accent email.
 *
 * Connects to:
 * - Rendered once by SiteLayout below <main>
 * - content: person, siteMeta, formatUpdated; POW_PATH from src/content/powPages.ts
 * - Styles: `.site-footer*` in src/index.css
 */
import { Link } from "react-router-dom";
import { formatUpdated, person, siteMeta } from "../../content";
import { POW_PATH } from "../../content/powPages";

/** Internal or external footer destination. */
type FooterLink =
  | { label: string; to: string; external?: false }
  | { label: string; href: string; external: true };

/** One labeled column in the middle navigation band. */
interface FooterColumn {
  title: string;
  links: readonly FooterLink[];
}

const FOOTER_STATEMENT =
  "Building intelligent systems for revenue, automation and business operations.";

const FOOTER_ROLE_LINE =
  "GTM Engineer · Revenue Systems · Agentic Automation";

/** Navigation columns. Destinations match existing public routes and profiles. */
const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Work",
    links: [
      { label: "GTM", to: "/gtm" },
      { label: "GTM & RevOps", to: "/gtm-revops" },
      { label: "Products", to: "/products" },
      { label: "Projects", to: "/projects" },
      { label: "Explore Projects", to: "/explore-projects" },
    ],
  },
  {
    title: "Engineering",
    links: [
      { label: "AI Engineering", to: "/ai-engineering" },
      { label: "Software", to: "/software-engineering" },
      { label: "Experience", to: "/experience" },
      { label: "Open Source", to: "/open-source" },
      { label: "POW", to: POW_PATH },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Who is Ayush?", to: "/who-is-ayush" },
      { label: "How I Work", to: "/how-i-work" },
      { label: "Principles", to: "/principles" },
      { label: "Now", to: "/now" },
      { label: "Timeline", to: "/timeline" },
      { label: "Ideas", to: "/ideas" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        label: "LinkedIn",
        href: person.primaryProfiles.linkedin,
        external: true,
      },
      {
        label: "GitHub",
        href: person.primaryProfiles.github,
        external: true,
      },
      { label: "Email", href: `mailto:${person.email}`, external: true },
      { label: "Resume", to: "/resume" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "For AI Agents",
    links: [
      { label: "Developers", to: "/developers" },
      { label: "llms.txt", href: "/llms.txt", external: true },
      { label: "Full Text", href: "/llms-full.txt", external: true },
      {
        label: "Source",
        href: "https://github.com/ayushrai-hub/ayush-work",
        external: true,
      },
      { label: "Pricing", to: "/pricing" },
      { label: "Privacy", to: "/privacy" },
    ],
  },
] as const;

const copyrightYear = siteMeta.siteUpdatedAt.slice(0, 4);

/** Renders one footer link (router or absolute/mailto/static). */
function FooterNavLink({ link }: { link: FooterLink }) {
  if ("external" in link && link.external) {
    const isHttp = link.href.startsWith("http");
    return (
      <a
        href={link.href}
        className="site-footer__link"
        {...(isHttp
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        <span>{link.label}</span>
        {isHttp && (
          <span className="site-footer__ext" aria-hidden="true">
            ↗
          </span>
        )}
      </a>
    );
  }
  return (
    <Link to={link.to} className="site-footer__link">
      {link.label}
    </Link>
  );
}

/** Footer rendered on every route. */
export default function SiteFooter() {
  return (
    <footer className="site-footer mt-auto">
      <div className="site-footer__wash" aria-hidden="true" />
      <div className="site-shell site-footer__inner">
        <div className="site-footer__identity">
          <div className="site-footer__mark" aria-hidden="true" />
          <p className="site-footer__name">{person.name}</p>
          <p className="site-footer__role">{FOOTER_ROLE_LINE}</p>
          <p className="site-footer__statement">{FOOTER_STATEMENT}</p>
          <p className="site-footer__availability">
            {person.location} · Open to relevant opportunities
          </p>
          <div className="site-footer__contact">
            <a href={`mailto:${person.email}`} className="site-footer__email">
              {person.email}
            </a>
            <span className="site-footer__dot" aria-hidden="true">
              ·
            </span>
            <a href={`tel:${person.phone}`} className="site-footer__phone">
              {person.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="site-footer__rule" role="presentation" />

        <nav className="site-footer__nav" aria-label="Footer">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="site-footer__col">
              <p className="site-footer__col-label">{column.title}</p>
              <ul className="site-footer__list">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <FooterNavLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="site-footer__rule site-footer__rule--bottom" role="presentation" />

        <div className="site-footer__bottom">
          <div className="site-footer__meta">
            <span>
              © {copyrightYear} {person.name}.
            </span>
            <span className="site-footer__dot" aria-hidden="true">
              ·
            </span>
            <time dateTime={siteMeta.siteUpdatedAt}>
              Site info updated {formatUpdated(siteMeta.siteUpdatedAt)}
            </time>
            <span className="site-footer__dot" aria-hidden="true">
              ·
            </span>
            <span>{person.location}</span>
            <span className="site-footer__dot" aria-hidden="true">
              ·
            </span>
            <a
              href={person.primaryProfiles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__link site-footer__link--inline"
            >
              LinkedIn
              <span className="site-footer__ext" aria-hidden="true">
                ↗
              </span>
            </a>
            <span className="site-footer__dot" aria-hidden="true">
              ·
            </span>
            <a
              href={person.primaryProfiles.github}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__link site-footer__link--inline"
            >
              GitHub
              <span className="site-footer__ext" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
          <p className="site-footer__closing">Built with curiosity and code.</p>
        </div>
      </div>
    </footer>
  );
}
