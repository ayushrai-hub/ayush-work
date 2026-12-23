/**
 * Microsite layout shell for the 13 Personal Knowledge Universes (`/pov/*`).
 *
 * Mirrors `DomainMicrositeLayout` so every Knowledge Universe operates as its own
 * cohesive small universe with a dedicated navbar (`UniverseHeader`), footer (`UniverseFooter`),
 * global search shortcut (`/` and Cmd/Ctrl+K), and `?agent=1` Markdown view support.
 *
 * Connects to:
 * - `src/App.tsx` parent route for `/pov/*` universe homes and satellites
 * - `UniverseHeader`, `UniverseFooter`, `SearchDialog`, `AgentView`, `PortfolioWebMcp`
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate, Outlet, useLocation, useSearchParams } from "react-router-dom";
import ErrorBoundary from "../layout/ErrorBoundary";
import SkipLink from "../site/SkipLink";
import SearchDialog from "../site/SearchDialog";
import AgentView from "../site/AgentView";
import PortfolioWebMcp from "../site/PortfolioWebMcp";
import ScrollManager from "../site/ScrollManager";
import UniverseHeader from "./UniverseHeader";
import UniverseFooter from "./UniverseFooter";
import {
  getKnowledgeUniverse,
  type KnowledgeUniverse,
} from "../../content/universes/knowledgeUniverses";

/** Extract the universe slug from `/pov/<slug>` or `/pov/<slug>/*`. */
function resolveUniverseFromPath(pathname: string): KnowledgeUniverse | undefined {
  const match = pathname.match(/^\/pov\/([^/]+)/);
  if (!match?.[1]) return undefined;
  return getKnowledgeUniverse(match[1]);
}

/** Knowledge Universe microsite layout. */
export default function KnowledgeUniverseLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [params] = useSearchParams();
  const location = useLocation();
  const agentView = params.get("agent") === "1";
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const universe = useMemo(
    () => resolveUniverseFromPath(location.pathname),
    [location.pathname],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const editable =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }

      if (e.key === "/" && !editable && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  if (!universe) {
    return <Navigate to="/pow" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col text-ink">
      <ScrollManager />
      <SkipLink />
      <UniverseHeader onOpenSearch={openSearch} universe={universe} />
      <main id="main" className="flex-1">
        <ErrorBoundary resetKey={`${location.pathname}${location.search}`}>
          {agentView ? <AgentView /> : <Outlet />}
        </ErrorBoundary>
      </main>
      <UniverseFooter universe={universe} />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
      <PortfolioWebMcp />
    </div>
  );
}
