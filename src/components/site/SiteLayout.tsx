/**
 * Shared shell for every route: skip link, header, main#main, footer, search dialog, and WebMCP registration.
 *
 * Owns the search dialog's open state and registers global shortcuts: Cmd/Ctrl+K opens search
 * from anywhere, including inside inputs; "/" opens it only when focus is not in an editable
 * field. When the URL has `?agent=1`, <main> renders AgentView (the route's Markdown twin)
 * instead of the matched page via <Outlet />. The page area sits inside an ErrorBoundary keyed on
 * the URL, so a page that throws (or a lazy chunk that fails to load) leaves the header and footer
 * in place, and navigating elsewhere recovers. Content bands use transparent `.site-shell` so the
 * fixed dotted grid on `body::before` shows through every route, not only in the side margins.
 *
 * Connects to:
 * - Used as the parent layout route in App.tsx (AppRoutes), for both the browser app and the
 *   entry-server prerender
 * - Renders ScrollManager, SkipLink, SiteHeader, SiteFooter, SearchDialog, AgentView,
 *   PortfolioWebMcp, and components/layout/ErrorBoundary
 */
import { Suspense, lazy, useCallback, useState } from "react";
import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import ErrorBoundary from "../layout/ErrorBoundary";
import SkipLink from "./SkipLink";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import SearchDialog from "./SearchDialog";
import PortfolioWebMcp from "./PortfolioWebMcp";
import ScrollManager from "./ScrollManager";
import { useSearchShortcuts } from "../../hooks/useSearchShortcuts";

const AgentView = lazy(() => import("./AgentView"));

/** Layout route component; `searchOpen` is the SearchDialog state, `agentView` mirrors `?agent=1`. */
export default function SiteLayout() {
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
      <SiteHeader onOpenSearch={openSearch} />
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
      <SiteFooter />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
      <PortfolioWebMcp />
    </div>
  );
}
