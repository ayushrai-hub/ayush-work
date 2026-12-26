/**
 * Sticky navbar for the AI Engineering microsite.
 *
 * Brand links to `/ai-engineering`. Primary destinations cover the four
 * microsite pages; Resume opens the PDF; Contact and GTM leave into the
 * main site. Mobile uses a full-width panel with the same destinations.
 *
 * Connects to:
 * - AiEngineeringLayout (only chrome for /ai-engineering/*)
 * - aiEngineeringNav / aiEngineeringUtilityNav in aiEngineeringHome.ts
 */
import { useCallback, useEffect, useId, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Monitor, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import {
  aiEngineeringNav,
  aiEngineeringUtilityNav,
} from "../../content/domains/aiEngineeringHome";
import { person } from "../../content";

/** Props: search opener owned by AiEngineeringLayout. */
interface AiEngineeringHeaderProps {
  onOpenSearch: () => void;
}

/**
 * True when a primary nav item should show as active.
 * Data & Projects also covers topic children under /ai-engineering/.
 */
function isNavActive(to: string, pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (to === "/ai-engineering") return path === "/ai-engineering";
  if (to === "/ai-engineering/data") {
    if (path === "/ai-engineering/data") return true;
    if (
      path === "/ai-engineering/about" ||
      path === "/ai-engineering/experience" ||
      path === "/ai-engineering/skills"
    ) {
      return false;
    }
    return path.startsWith("/ai-engineering/");
  }
  return path === to || path.startsWith(`${to}/`);
}

/** Microsite header for every AI Engineering route. */
export default function AiEngineeringHeader({
  onOpenSearch,
}: AiEngineeringHeaderProps) {
  const { preference, toggleTheme } = useTheme();
  const nextTheme =
    preference === "light" ? "dark" : preference === "dark" ? "system" : "light";
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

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
    const active = isNavActive(to, location.pathname);
    return `nav-link text-sm ${
      active
        ? "font-medium text-[var(--accent-blue)]"
        : "text-ink-muted hover:text-[var(--accent-blue)]"
    }`;
  };

  const mobileNavClass = (to: string) => {
    const active = isNavActive(to, location.pathname);
    return `block border-l-2 px-3 py-2 text-base ${
      active
        ? "border-[var(--accent-blue)] bg-[var(--surface-blue)] text-ink"
        : "border-transparent text-ink-muted hover:text-ink"
    }`;
  };

  return (
    <header
      className="site-chrome sticky top-0 z-40 backdrop-blur-md"
      style={{
        borderBottomColor: "color-mix(in srgb, var(--accent-blue) 36%, var(--border-blue))",
      }}
    >
      <div className="site-shell flex h-14 items-center justify-between gap-4 md:h-16">
        <Link
          to="/ai-engineering"
          className="shrink-0 font-display text-sm font-semibold tracking-tight text-ink sm:text-base"
        >
          <span className="uppercase">Ayush Rai</span>
          <span className="mx-1.5" style={{ color: "var(--accent-blue)" }} aria-hidden="true">
            /
          </span>
          <span className="uppercase" style={{ color: "var(--accent-blue)" }}>
            AI Engineering
          </span>
        </Link>

        <nav
          className="hidden items-center gap-5 lg:flex"
          aria-label="AI Engineering"
        >
          {aiEngineeringNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/ai-engineering"}
              className={() => navClass(item.to)}
              aria-current={
                isNavActive(item.to, location.pathname) ? "page" : undefined
              }
            >
              {item.label}
            </NavLink>
          ))}
          {aiEngineeringUtilityNav.map((item) => {
            if (item.kind === "resume") {
              return (
                <a
                  key={item.label}
                  href={person.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link text-sm text-ink-muted hover:text-ink"
                >
                  {item.label} ↗
                </a>
              );
            }
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className="nav-link text-sm text-ink-muted hover:text-ink"
              >
                {item.label}
              </NavLink>
            );
          })}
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
            className="btn-ghost p-2 lg:hidden"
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
        <div
          id={menuId}
          className="border-t border-rule bg-paper-elevated lg:hidden"
        >
          <nav
            className="site-shell flex flex-col gap-1 py-3"
            aria-label="AI Engineering mobile"
          >
            {aiEngineeringNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/ai-engineering"}
                className={() => mobileNavClass(item.to)}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            {aiEngineeringUtilityNav.map((item) => {
              if (item.kind === "resume") {
                return (
                  <a
                    key={item.label}
                    href={person.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-3 py-2 text-base text-ink-muted hover:text-ink"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label} ↗
                  </a>
                );
              }
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="block px-3 py-2 text-base text-ink-muted hover:text-ink"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
