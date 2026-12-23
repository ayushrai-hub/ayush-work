/**
 * Layout shell for POW engineering domain microsites (`/pow/*` role pages).
 *
 * Independent of SiteLayout and AiEngineeringLayout. Resolves the active
 * domain from the URL via engineeringDomains registry. Falls back to a
 * generic POW brand if the path is unknown (should not happen for routed pages).
 *
 * Connects to:
 * - App.tsx parent for /pow/* role routes (not /pow index)
 * - DomainHeader, DomainFooter, DomainHomeExtras
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import ErrorBoundary from "../layout/ErrorBoundary";
import SkipLink from "../site/SkipLink";
import SearchDialog from "../site/SearchDialog";
import AgentView from "../site/AgentView";
import PortfolioWebMcp from "../site/PortfolioWebMcp";
import ScrollManager from "../site/ScrollManager";
import DomainHeader from "./DomainHeader";
import DomainFooter from "./DomainFooter";
import DomainHomeExtras from "./DomainHomeExtras";
import {
  getDomainByPathname,
  type EngineeringDomain,
} from "../../content/domains/engineeringDomains";

/** Fallback when a /pow/* path is not in the registry. */
const FALLBACK_DOMAIN: EngineeringDomain = {
  id: "pow-fallback",
  short: "POW",
  label: "Proof of work",
  homePath: "/pow",
  layout: "pow-microsite",
  brand: "Ayush Rai / Proof of Work",
  note: "Role proof-of-work pages for this portfolio.",
  nav: [{ to: "/pow", label: "All domains", end: true }],
  contentStatus: "Fallback chrome for unregistered paths.",
};

/** POW domain microsite layout. */
export default function DomainMicrositeLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [params] = useSearchParams();
  const location = useLocation();
  const agentView = params.get("agent") === "1";
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const domain = useMemo(() => {
    return getDomainByPathname(location.pathname) ?? FALLBACK_DOMAIN;
  }, [location.pathname]);

  const pathNorm =
    location.pathname.length > 1
      ? location.pathname.replace(/\/+$/, "")
      : location.pathname;
  const showHomeExtras =
    !agentView &&
    domain.id !== "pow-fallback" &&
    pathNorm === domain.homePath;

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
      <DomainHeader onOpenSearch={openSearch} domain={domain} />
      <main id="main" className="flex-1">
        <ErrorBoundary resetKey={`${location.pathname}${location.search}`}>
          {agentView ? (
            <AgentView />
          ) : (
            <>
              <Outlet />
              {showHomeExtras ? <DomainHomeExtras domain={domain} /> : null}
            </>
          )}
        </ErrorBoundary>
      </main>
      <DomainFooter domain={domain} />
      <SearchDialog open={searchOpen} onClose={closeSearch} />
      <PortfolioWebMcp />
    </div>
  );
}
