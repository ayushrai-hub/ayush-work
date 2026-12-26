/**
 * Breadcrumb bar for pages inside the RL Environment Engineer universe.
 *
 * Purpose: clear hierarchical orientation across overview, workspaces, and project detail pages.
 *
 * Connects to:
 * - All pages under `src/pages/rl-env/*.tsx`
 */
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { RL_ENV_BASE_PATH } from "../../content/rl-env";

/** One breadcrumb segment. */
export interface RlEnvCrumb {
  label: string;
  to?: string;
}

/** Breadcrumb navigation bar. */
export default function RlEnvBreadcrumbs({ items }: { items: readonly RlEnvCrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-ink-muted">
      <Link to="/" className="hover:text-ink">
        Portfolio
      </Link>
      <ChevronRight className="h-3 w-3 text-ink-faint" aria-hidden="true" />
      <Link to={RL_ENV_BASE_PATH} className="hover:text-ink">
        RL Environment Engineer
      </Link>
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3 w-3 text-ink-faint" aria-hidden="true" />
          {item.to ? (
            <Link to={item.to} className="hover:text-ink">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink" aria-current="page">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
