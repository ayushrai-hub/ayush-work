/**
 * Sticky navbar for a Personal Knowledge Universe microsite (`/pov/*`).
 *
 * Mirrors `DomainHeader` for the 13 Knowledge Universes: displays `AYUSH RAI / <UNIVERSE>`
 * with its domain icon, in-universe navigation (Home, About, Topics & Reading, Notes & Projects),
 * plus Resume, Contact, All universes, and Main site utilities.
 *
 * Connects to:
 * - `src/components/knowledge/KnowledgeUniverseLayout.tsx`
 * - `src/content/knowledgeUniverses.ts`
 */
import { useCallback, useEffect, useId, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Monitor, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { person } from "../../content";
import { POW_PATH } from "../../content/pow/powPages";
import type { KnowledgeUniverse } from "../../content/universes/knowledgeUniverses";
import UniverseIcon from "./UniverseIcon";

/** Props for UniverseHeader. */
export interface UniverseHeaderProps {
  onOpenSearch: () => void;
  universe: KnowledgeUniverse;
}

/** Check whether a nav destination matches the current pathname. */
function isNavActive(to: string, pathname: string, homePath: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (to === homePath) return path === homePath;
  return path === to || path.startsWith(`${to}/`);
}

/** Dedicated microsite header for one Knowledge Universe. */
export default function UniverseHeader({
  onOpenSearch,
  universe,
}: UniverseHeaderProps) {
  const { preference, toggleTheme } = useTheme();
  const nextTheme =
    preference === "light" ? "dark" : preference === "dark" ? "system" : "light";
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();

  const navItems = [
    { to: universe.path, label: "Home", end: true },
    { to: `${universe.path}/about`, label: "About", end: false },
    { to: `${universe.path}/topics`, label: "Topics & Reading", end: false },
    { to: `${universe.path}/projects`, label: "Notes & Projects", end: false },
  ] as const;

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
    const active = isNavActive(to, location.pathname, universe.path);
    return `nav-link text-sm ${active ? "text-ink" : "text-ink-muted hover:text-ink"}`;
  };

  const mobileClass = (to: string) => {
    const active = isNavActive(to, location.pathname, universe.path);
    return `block px-3 py-2 text-base ${
      active ? "bg-accent-soft/50 text-ink" : "text-ink-muted hover:text-ink"
    }`;
  };

  return (
    <header className="site-chrome sticky top-0 z-40 backdrop-blur-md">
      <div className="site-shell flex h-14 items-center justify-between gap-4 md:h-16">
        <Link
          to={universe.path}
          className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold tracking-tight text-ink sm:text-base"
        >
          <UniverseIcon icon={universe.icon} className="h-4 w-4 shrink-0 text-ink-faint" />
          <span>
            <span className="uppercase">Ayush Rai</span>
            <span className="mx-1.5 text-ink-faint" aria-hidden="true">
              /
            </span>
            <span className="uppercase text-ink-muted">{universe.short}</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-4 xl:flex"
          aria-label={`${universe.title} navigation`}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={() => navClass(item.to)}
              aria-current={
                isNavActive(item.to, location.pathname, universe.path) ? "page" : undefined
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
            All universes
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

      {mobileOpen && (
        <div
          id={menuId}
          className="border-t border-rule bg-paper-elevated xl:hidden"
          role="dialog"
          aria-label={`${universe.title} menu`}
        >
          <nav
            className="site-shell flex flex-col gap-1 py-4"
            aria-label={`${universe.title} mobile navigation`}
          >
            {navItems.map((item) => (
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
            <div className="my-2 border-t border-rule" />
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
              All universes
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
      )}
    </header>
  );
}
