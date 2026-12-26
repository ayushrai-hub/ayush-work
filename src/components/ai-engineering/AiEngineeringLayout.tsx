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
import { Suspense, lazy, useCallback, useState } from "react";
import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import ErrorBoundary from "../layout/ErrorBoundary";
import SkipLink from "../site/SkipLink";
import SearchDialog from "../site/SearchDialog";
import PortfolioWebMcp from "../site/PortfolioWebMcp";
import ScrollManager from "../site/ScrollManager";
import AiEngineeringHeader from "./AiEngineeringHeader";
import AiEngineeringFooter from "./AiEngineeringFooter";
import { useSearchShortcuts } from "../../hooks/useSearchShortcuts";

const AgentView = lazy(() => import("../site/AgentView"));

/** AI Engineering microsite layout route. */
export default function AiEngineeringLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [params] = useSearchParams();
  const location = useLocation();
  const agentView = params.get("agent") === "1";
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useSearchShortcuts(openSearch);

  return (
    <div className="flex min-h-screen flex-col text-ink">
      <ScrollManager />
      <SkipLink />
      <AiEngineeringHeader onOpenSearch={openSearch} />
      <main id="main" className="flex-1">
        <ErrorBoundary resetKey={`${location.pathname}${location.search}`}>
          {agentView ? (
            <Suspense
              fallback={
                <div className="site-shell py-24" role="status" aria-live="polite">
                  <p className="text-sm text-ink-faint">Loading agent view…</p>
                </div>
              }
            >
              <AgentView />
            </Suspense>
          ) : (
            <Outlet />
          )}
        </ErrorBoundary>
      </main>
      <AiEngineeringFooter />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
      <PortfolioWebMcp />
    </div>
  );
}
