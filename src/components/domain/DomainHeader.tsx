/**
 * Sticky navbar for a POW-domain microsite (config-driven).
 *
 * Brand + in-domain nav from engineeringDomains; Resume / Contact / Main site /
 * All domains as utilities. Does not wrap GTM or AI Engineering.
 *
 * Connects to:
 * - DomainMicrositeLayout
 * - getDomainByPathname in engineeringDomains.ts
 */
import { useCallback, useEffect, useId, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Monitor, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { type EngineeringDomain } from "../../content/domains/engineeringDomains";
import { person } from "../../content";
import { POW_PATH } from "../../content/pow/powPages";
import PowPageIcon from "../pow/PowPageIcon";

/** Props: search opener from DomainMicrositeLayout. */
interface DomainHeaderProps {
  onOpenSearch: () => void;
  domain: EngineeringDomain;
}

/** Path without hash for active matching. */
function pathOnly(to: string): string {
  return to.split("#")[0] ?? to;
}

/** Active state for domain nav (hash links highlight on home). */
function isItemActive(to: string, pathname: string, homePath: string): boolean {
  const base = pathOnly(to);
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (to.includes("#")) {
    return path === homePath || path === base;
  }
  if (base === homePath) return path === homePath;
  return path === base || path.startsWith(`${base}/`);
}

/** Domain microsite header. */
export default function DomainHeader({ onOpenSearch, domain }: DomainHeaderProps) {
  const { preference, toggleTheme } = useTheme();
  const nextTheme =
    preference === "light" ? "dark" : preference === "dark" ? "system" : "light";
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();
  const [brandLeft, brandRight] = domain.brand.split(" / ");

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openSearch = useCallback(() => {
    setMobileOpen(false);
    onOpenSearch();
  }, [onOpenSearch]);

  const navClass = (to: string) => {
    const active = isItemActive(to, location.pathname, domain.homePath);
    return `nav-link text-sm ${active ? "text-ink" : "text-ink-muted hover:text-ink"}`;
  };

  const mobileClass = (to: string) => {
    const active = isItemActive(to, location.pathname, domain.homePath);
    return `block px-3 py-2 text-base ${
      active ? "bg-accent-soft/50 text-ink" : "text-ink-muted hover:text-ink"
    }`;
  };

  return (
    <header className="site-chrome sticky top-0 z-40 backdrop-blur-md">
      <div className="site-shell flex h-14 items-center justify-between gap-4 md:h-16">
        <Link
          to={domain.homePath}
          className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold tracking-tight text-ink sm:text-base"
        >
          <PowPageIcon to={domain.homePath} className="h-4 w-4 shrink-0 text-ink-faint" />
          <span>
            <span className="uppercase">{brandLeft ?? domain.short}</span>
            {brandRight ? (
              <>
                <span className="mx-1.5 text-ink-faint" aria-hidden="true">
                  /
                </span>
                <span className="uppercase text-ink-muted">{brandRight}</span>
              </>
            ) : null}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-4 xl:flex"
          aria-label={`${domain.label} navigation`}
        >
          {domain.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={() => navClass(item.to)}
              aria-current={
                isItemActive(item.to, location.pathname, domain.homePath)
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={person.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link text-sm text-ink-muted hover:text-ink"
          >
            Resume ↗
          </a>
          <NavLink to="/contact" className="nav-link text-sm text-ink-muted hover:text-ink">
            Contact
          </NavLink>
          <NavLink to={POW_PATH} end className="nav-link text-sm text-ink-muted hover:text-ink">
            All domains
          </NavLink>
          <NavLink to="/" className="nav-link text-sm text-ink-muted hover:text-ink">
            Main site
          </NavLink>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={openSearch}
            className="btn-ghost p-2"
            aria-label="Open search"
            aria-keyshortcuts="/ Control+K Meta+K"
          >
            <Search className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="btn-ghost p-2"
            aria-label={`Theme is ${preference}. Switch to ${nextTheme}.`}
          >
            {preference === "dark" ? (
              <Moon className="h-4 w-4" aria-hidden />
            ) : preference === "system" ? (
              <Monitor className="h-4 w-4" aria-hidden />
            ) : (
              <Sun className="h-4 w-4" aria-hidden />
            )}
          </button>
          <button
            type="button"
            className="btn-ghost p-2 xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden />
            ) : (
              <Menu className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id={menuId} className="border-t border-rule bg-paper-elevated xl:hidden">
          <nav
            className="site-shell flex flex-col gap-1 py-3"
            aria-label={`${domain.label} mobile`}
          >
            {domain.nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={() => mobileClass(item.to)}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={person.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2 text-base text-ink-muted hover:text-ink"
              onClick={() => setMobileOpen(false)}
            >
              Resume ↗
            </a>
            <NavLink
              to="/contact"
              className="block px-3 py-2 text-base text-ink-muted hover:text-ink"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </NavLink>
            <NavLink
              to={POW_PATH}
              end
              className="block px-3 py-2 text-base text-ink-muted hover:text-ink"
              onClick={() => setMobileOpen(false)}
            >
              All domains
            </NavLink>
            <NavLink
              to="/"
              className="block px-3 py-2 text-base text-ink-muted hover:text-ink"
              onClick={() => setMobileOpen(false)}
            >
              Main site
            </NavLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
