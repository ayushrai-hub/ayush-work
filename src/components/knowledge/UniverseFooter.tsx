/**
 * Footer for a Personal Knowledge Universe microsite (`/pov/*`).
 *
 * Mirrors `DomainFooter`: shows the active universe's identity, in-universe links,
 * a compact switcher to other Knowledge Universes, and links back to the main site.
 *
 * Connects to:
 * - `src/components/knowledge/KnowledgeUniverseLayout.tsx`
 * - `src/content/knowledgeUniverses.ts`
 */
import { Link } from "react-router-dom";
import { person } from "../../content";
import { POW_PATH } from "../../content/pow/powPages";
import {
  knowledgeUniverses,
  type KnowledgeUniverse,
  type UniverseTone,
} from "../../content/universes/knowledgeUniverses";
import UniverseIcon from "./UniverseIcon";

/** Maps each Knowledge Universe semantic tone to a colored footer modifier. */
const UNIVERSE_FOOTER_CLASS: Record<UniverseTone, string> = {
  discovery: "site-footer--blue",
  intel: "site-footer--violet",
  agents: "site-footer--green",
  outbound: "site-footer--warm",
  business: "site-footer--amber",
  measure: "site-footer--rose",
  slate: "site-footer--slate",
};

/** Props for UniverseFooter. */
export interface UniverseFooterProps {
  universe: KnowledgeUniverse;
}

/** Dedicated microsite footer for one Knowledge Universe. */
export default function UniverseFooter({ universe }: UniverseFooterProps) {
  const footerTone = UNIVERSE_FOOTER_CLASS[universe.tone] ?? "site-footer--green";
  return (
    <footer className={`site-footer ${footerTone} mt-auto`}>
      <div className="site-footer__wash" aria-hidden="true" />
      <div className="site-shell site-footer__inner">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="inline-flex items-center gap-2 font-display text-base font-semibold text-ink">
              <UniverseIcon icon={universe.icon} className="h-4 w-4 text-ink-faint" />
              <span>
                {person.name} / {universe.short}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink/85">
              {universe.tagline}
            </p>
            <p className="mt-3 font-mono text-xs text-ink-muted">
              {universe.postureLabel}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
              In this universe
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to={universe.path} className="text-ink-muted hover:text-ink">
                  {universe.short} home
                </Link>
              </li>
              <li>
                <Link to={`${universe.path}/about`} className="text-ink-muted hover:text-ink">
                  About
                </Link>
              </li>
              <li>
                <Link to={`${universe.path}/topics`} className="text-ink-muted hover:text-ink">
                  Topics &amp; Reading
                </Link>
              </li>
              <li>
                <Link to={`${universe.path}/projects`} className="text-ink-muted hover:text-ink">
                  Notes &amp; Projects
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
              Portfolio &amp; contact
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/" className="text-ink-muted hover:text-ink">
                  Main site (ayushrai.site)
                </Link>
              </li>
              <li>
                <Link to={POW_PATH} className="text-ink-muted hover:text-ink">
                  All POW &amp; Others universes
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-ink-muted hover:text-ink">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={person.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted hover:text-ink"
                >
                  Resume ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-rule pt-6">
          <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
            Switch universe (Others)
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {knowledgeUniverses.map((item) => {
              const isCurrent = item.slug === universe.slug;
              return (
                <li key={item.slug}>
                  <Link
                    to={item.path}
                    className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs transition-colors ${
                      isCurrent
                        ? "border-ink bg-accent-soft/50 text-ink"
                        : "border-rule bg-paper text-ink-muted hover:border-ink-faint hover:text-ink"
                    }`}
                  >
                    <UniverseIcon icon={item.icon} className="h-3 w-3 shrink-0" />
                    <span>{item.short}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
