/**
 * Layout shell for the AI Engineering microsite (`/ai-engineering/*`).
 *
 * Independent of SiteLayout: own sticky header and footer, no GTM SiteHeader.
 * Keeps SkipLink, ScrollManager, ErrorBoundary, SearchDialog, AgentView, and
 * WebMCP so search, Markdown view, and agent tools still work.
 *
 * Connects to:
 * - App.tsx parent route for all ai-engineering paths
 * - AiEngineeringHeader, AiEngineeringFooter
 */
import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import ErrorBoundary from "../layout/ErrorBoundary";
import SkipLink from "../site/SkipLink";
import SearchDialog from "../site/SearchDialog";
import AgentView from "../site/AgentView";
import PortfolioWebMcp from "../site/PortfolioWebMcp";
import ScrollManager from "../site/ScrollManager";
import AiEngineeringHeader from "./AiEngineeringHeader";
import AiEngineeringFooter from "./AiEngineeringFooter";

/** AI Engineering microsite layout route. */
export default function AiEngineeringLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [params] = useSearchParams();
  const location = useLocation();
  const agentView = params.get("agent") === "1";
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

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

  return (
    <div className="flex min-h-screen flex-col text-ink">
      <ScrollManager />
      <SkipLink />
      <AiEngineeringHeader onOpenSearch={openSearch} />
      <main id="main" className="flex-1">
        <ErrorBoundary resetKey={`${location.pathname}${location.search}`}>
          {agentView ? <AgentView /> : <Outlet />}
        </ErrorBoundary>
      </main>
      <AiEngineeringFooter />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
      <PortfolioWebMcp />
    </div>
  );
}
