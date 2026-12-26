/**
 * Dedicated microsite layout shell for the RL Environment Engineer universe (`/rl-environment-engineer/*`).
 *
 * Purpose: wraps all RL Environment Engineer pages in `RlEnvProvider`, sticky `RlEnvHeader`,
 * `RlEnvFooter`, global search dialog (`/` and Cmd/Ctrl+K), and `?agent=1` Markdown view.
 *
 * Connects to:
 * - `src/App.tsx` parent route for `/rl-environment-engineer/*`
 * - `src/contexts/RlEnvContext.tsx`
 */
import { Suspense, lazy, useCallback, useState } from "react";
import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import ErrorBoundary from "../layout/ErrorBoundary";
import SkipLink from "../site/SkipLink";
import SearchDialog from "../site/SearchDialog";
import PortfolioWebMcp from "../site/PortfolioWebMcp";
import ScrollManager from "../site/ScrollManager";
import RlEnvHeader from "./RlEnvHeader";
import RlEnvFooter from "./RlEnvFooter";
import { RlEnvProvider } from "../../contexts/RlEnvContext";
import { useSearchShortcuts } from "../../hooks/useSearchShortcuts";

const AgentView = lazy(() => import("../site/AgentView"));

/** Microsite layout for `/rl-environment-engineer/*`. */
export default function RlEnvLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [params] = useSearchParams();
  const location = useLocation();
  const agentView = params.get("agent") === "1";
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useSearchShortcuts(openSearch);

  return (
    <RlEnvProvider>
      <div className="flex min-h-screen flex-col text-ink">
        <ScrollManager />
        <SkipLink />
        <RlEnvHeader onOpenSearch={openSearch} />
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
        <RlEnvFooter />
        <SearchDialog open={searchOpen} onClose={closeSearch} />
        <PortfolioWebMcp />
      </div>
    </RlEnvProvider>
  );
}
