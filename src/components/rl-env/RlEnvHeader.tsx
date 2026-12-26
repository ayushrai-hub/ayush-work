/**
 * Sticky navbar for the RL Environment Engineer professional universe microsite.
 *
 * Purpose: dedicated workspace chrome mirroring DomainHeader / UniverseHeader with
 * full 10-section command-center navigation, search trigger, theme toggle, and mobile drawer.
 *
 * Connects to:
 * - `src/components/rl-env/RlEnvLayout.tsx`
 * - `src/content/rl-env/index.ts` (`rlEnvMeta`, `rlEnvNavItems`)
 */
import { useCallback, useEffect, useId, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Cpu, Menu, Monitor, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { RL_ENV_BASE_PATH, rlEnvMeta, rlEnvNavItems } from "../../content/rl-env";
import { POW_PATH } from "../../content/pow/powPages";

/** Props for RlEnvHeader. */
export interface RlEnvHeaderProps {
  onOpenSearch: () => void;
}

/** Determine whether a nav item matches the current route. */
function isItemActive(to: string, pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (to === RL_ENV_BASE_PATH) return path === RL_ENV_BASE_PATH;
  return path === to || path.startsWith(`${to}/`);
}

/** Sticky header for `/rl-environment-engineer/*`. */
export default function RlEnvHeader({ onOpenSearch }: RlEnvHeaderProps) {
  const { preference, toggleTheme } = useTheme();
  const nextTheme =
    preference === "light" ? "dark" : preference === "dark" ? "system" : "light";
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();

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

  return (
    <header className="site-chrome sticky top-0 z-40 backdrop-blur-md">
      <div className="site-shell flex h-14 items-center justify-between gap-3 md:h-16">
        <Link
          to={RL_ENV_BASE_PATH}
          className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold tracking-tight text-ink sm:text-base"
        >
          <Cpu className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>
            <span className="uppercase">Ayush Rai</span>
            <span className="mx-1.5 text-ink-faint" aria-hidden="true">
              /
            </span>
            <span className="uppercase text-ink-muted">{rlEnvMeta.short}</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-3 xl:flex"
          aria-label="RL Environment Engineer navigation"
        >
          {rlEnvNavItems.map((item) => {
            const active = isItemActive(item.to, location.pathname);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={`nav-link text-xs font-medium ${
                  active ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </NavLink>
            );
          })}
          <span className="h-3.5 w-px bg-rule" aria-hidden="true" />
          <NavLink to={POW_PATH} end className="nav-link text-xs text-ink-muted hover:text-ink">
            All universes
          </NavLink>
          <NavLink to="/" className="nav-link text-xs text-ink-muted hover:text-ink">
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
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="btn-ghost p-2"
            aria-label={`Theme is ${preference}. Switch to ${nextTheme}.`}
          >
            {preference === "dark" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : preference === "system" ? (
              <Monitor className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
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
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id={menuId}
          className="border-t border-rule bg-paper-elevated xl:hidden"
          role="dialog"
          aria-label="RL Environment Engineer menu"
        >
          <nav
            className="site-shell grid grid-cols-2 gap-1 py-4 sm:grid-cols-3"
            aria-label="RL Environment Engineer mobile navigation"
          >
            {rlEnvNavItems.map((item) => {
              const active = isItemActive(item.to, location.pathname);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 text-sm ${
                    active
                      ? "bg-accent-soft/60 font-medium text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
            <div className="col-span-full my-2 border-t border-rule" />
            <NavLink
              to={POW_PATH}
              end
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-sm text-ink-muted hover:text-ink"
            >
              All universes
            </NavLink>
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-sm text-ink-muted hover:text-ink"
            >
              Main site
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
