/**
 * Maps each POW route (`powMenu` / `engineeringDomains`) to a subtle Lucide icon.
 *
 * Gives every POW discipline a consistent visual identifier across the header POW dropdown,
 * mobile navigation, `/pow` index cards, and POW microsite headers (`DomainHeader`).
 *
 * Connects to:
 * - `src/components/site/SiteHeader.tsx`
 * - `src/pages/PowIndexPage.tsx`
 * - `src/components/domain/DomainHeader.tsx`
 */
import {
  Activity,
  Bot,
  BrainCircuit,
  Cloud,
  Cpu,
  Database,
  FlaskConical,
  Gauge,
  GitBranch,
  Hammer,
  LayoutGrid,
  Terminal,
  TrendingUp,
  Workflow,
} from "lucide-react";

/** Props for PowPageIcon. */
export interface PowPageIconProps {
  /** POW route path (e.g. `/gtm`, `/ai-engineering`, `/pow/fde`). */
  to: string;
  className?: string;
}

/** Renders the domain icon assigned to a POW page route. */
export default function PowPageIcon({
  to,
  className = "h-4 w-4 shrink-0",
}: PowPageIconProps) {
  switch (to) {
    case "/gtm":
      return <TrendingUp className={className} aria-hidden="true" />;
    case "/ai-engineering":
      return <BrainCircuit className={className} aria-hidden="true" />;
    case "/rl-environment-engineer":
      return <Cpu className={className} aria-hidden="true" />;
    case "/pow/fde":
      return <Terminal className={className} aria-hidden="true" />;
    case "/pow/product-management":
      return <LayoutGrid className={className} aria-hidden="true" />;
    case "/pow/devops-engineer":
      return <GitBranch className={className} aria-hidden="true" />;
    case "/pow/cloud-engineer":
      return <Cloud className={className} aria-hidden="true" />;
    case "/pow/ai-benchmark":
      return <Gauge className={className} aria-hidden="true" />;
    case "/pow/agentic-ai":
      return <Bot className={className} aria-hidden="true" />;
    case "/pow/revops-engineering":
      return <Workflow className={className} aria-hidden="true" />;
    case "/pow/ai-research-engineering":
      return <FlaskConical className={className} aria-hidden="true" />;
    case "/pow/founding-engineer":
      return <Hammer className={className} aria-hidden="true" />;
    case "/pow/ml-engineer":
      return <Activity className={className} aria-hidden="true" />;
    case "/pow/ai-data-scientist":
      return <Database className={className} aria-hidden="true" />;
    default:
      return <Terminal className={className} aria-hidden="true" />;
  }
}
