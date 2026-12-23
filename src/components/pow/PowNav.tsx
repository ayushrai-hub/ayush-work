/**
 * Proof-of-work series navigation (inline sibling links).
 *
 * Renders compact links across domain homes from `powMenu` so in-page series
 * footers stay connected after DomainMicrositeLayout took over the sticky chrome.
 *
 * Connects to:
 * - src/content/powPages.ts (`powMenu`)
 * - Proof-of-work pages import `PowNav` or the default export.
 */
import { NavLink } from "react-router-dom";
import { powMenu } from "../../content/pow/powPages";

/** Series links shared by the proof-of-work pages. */
export function PowNav() {
  return (
    <nav aria-label="Proof of work" className="series-nav flex flex-wrap gap-x-4 gap-y-2 text-sm">
      <NavLink
        to="/"
        end
        className={({ isActive }) => (isActive ? "text-ink" : "link-underline text-ink-muted")}
      >
        Portfolio
      </NavLink>
      {powMenu.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/ai-engineering" || link.to === "/gtm"}
          className={({ isActive }) => (isActive ? "text-ink" : "link-underline text-ink-muted")}
        >
          {link.short}
        </NavLink>
      ))}
    </nav>
  );
}

export default PowNav;
