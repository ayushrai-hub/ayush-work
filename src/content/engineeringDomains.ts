/**
 * Registry of engineering domain microsites on ayushrai.site.
 *
 * Maps POW / role destinations to canonical homes, nav, and layout chrome.
 * GTM (`/gtm`) and AI Engineering (`/ai-engineering`) keep their existing
 * dedicated layouts — this registry documents them but DomainMicrositeLayout
 * only wraps `/pow/*` role universes.
 *
 * Connects to:
 * - DomainMicrositeLayout / DomainHeader / DomainFooter
 * - powMenu in powPages.ts (dropdown destinations)
 * - App.tsx route nesting for /pow/*
 */

/** One in-domain nav destination (route or same-page hash). */
export interface DomainNavItem {
  /** Absolute path or path#hash. */
  to: string;
  label: string;
  /** When true, match only the exact path (ignore hash). */
  end?: boolean;
}

/** Layout chrome used for this domain. */
export type DomainLayoutKind = "main-site" | "ai-microsite" | "pow-microsite";

/** One engineering domain universe. */
export interface EngineeringDomain {
  /** Stable id. */
  id: string;
  /** Compact POW menu label. */
  short: string;
  /** Full domain name. */
  label: string;
  /** Canonical homepage route. */
  homePath: string;
  /** Which chrome wraps this domain. */
  layout: DomainLayoutKind;
  /** Brand line in the domain navbar (pow microsites only). */
  brand: string;
  /** One-line positioning for footers / switchers. */
  note: string;
  /** Primary in-domain nav (existing sections/routes only). */
  nav: readonly DomainNavItem[];
  /** Child routes that belong to this universe (same layout). */
  childPaths?: readonly string[];
  /** Shared stage tone class for accents (optional). */
  toneClass?: string;
  /**
   * Content completeness notes — what exists vs missing dedicated pages.
   * Gaps are intentional; do not invent pages to fill them.
   */
  contentStatus: string;
}

/**
 * All public engineering domains.
 * Order matches the POW discovery menu (GTM first, then powPages, plus AI).
 */
export const engineeringDomains: readonly EngineeringDomain[] = [
  {
    id: "gtm",
    short: "GTM",
    label: "GTM Engineering",
    homePath: "/gtm",
    layout: "main-site",
    brand: "Ayush Rai / GTM Engineering",
    note: "Revenue data pipelines, scoring, and shipped GTM systems.",
    nav: [],
    toneClass: "gtm-stage--business",
    contentStatus:
      "Complete on SiteLayout: /gtm homepage, /skills-and-tools, /gtm-revops dossier. Do not wrap in DomainMicrositeLayout.",
  },
  {
    id: "ai-engineering",
    short: "AI",
    label: "AI Engineering",
    homePath: "/ai-engineering",
    layout: "ai-microsite",
    brand: "Ayush Rai / AI Engineering",
    note: "LLM evaluation, agents, retrieval, and human-gated AI systems.",
    nav: [
      { to: "/ai-engineering", label: "Home", end: true },
      { to: "/ai-engineering/about", label: "Ayush Rai" },
      { to: "/ai-engineering/skills", label: "Skills & Tools" },
      { to: "/ai-engineering/data", label: "Data & Projects" },
    ],
    childPaths: [
      "/ai-engineering/about",
      "/ai-engineering/skills",
      "/ai-engineering/data",
      "/ai-engineering/llm-evaluation",
      "/ai-engineering/rlhf",
      "/ai-engineering/llm-systems",
      "/ai-engineering/agents",
      "/ai-engineering/rag",
    ],
    toneClass: "gtm-stage--intel",
    contentStatus:
      "Complete AiEngineeringLayout microsite. Untouched by DomainMicrositeLayout.",
  },
  {
    id: "fde",
    short: "FDE",
    label: "Forward Deployed Engineering",
    homePath: "/pow/fde",
    layout: "pow-microsite",
    brand: "Ayush Rai / Forward Deployed",
    note: "FDE skill tables, shipped systems, and the RELAY deep dive.",
    nav: [
      { to: "/pow/fde", label: "Home", end: true },
      { to: "/pow/fde#fde-tech-skills", label: "Skills" },
      { to: "/pow/fde#fde-projects-table", label: "Projects" },
      { to: "/pow/fde#fde-experience", label: "Experience" },
      { to: "/pow/fde/relay", label: "RELAY" },
    ],
    childPaths: ["/pow/fde/relay"],
    toneClass: "gtm-stage--discovery",
    contentStatus:
      "Homepage + RELAY child exist. No separate About/Skills routes — sections live on /pow/fde.",
  },
  {
    id: "product",
    short: "Product",
    label: "Product Management",
    homePath: "/pow/product-management",
    layout: "pow-microsite",
    brand: "Ayush Rai / Product",
    note: "RevenueRoles case study with hypotheses labeled separately.",
    nav: [
      { to: "/pow/product-management", label: "Home", end: true },
      { to: "/pow/product-management#case-study", label: "Case study" },
      { to: "/pow/product-management#discovery", label: "Discovery" },
      { to: "/pow/product-management#prioritize", label: "Prioritize" },
      { to: "/pow/product-management#experiment", label: "Experiments" },
    ],
    toneClass: "gtm-stage--agents",
    contentStatus: "Single POW page with section anchors. No separate About/Skills routes.",
  },
  {
    id: "devops",
    short: "DevOps",
    label: "DevOps Engineering",
    homePath: "/pow/devops-engineer",
    layout: "pow-microsite",
    brand: "Ayush Rai / DevOps",
    note: "Local delivery simulation; repo workflows labeled separately.",
    nav: [
      { to: "/pow/devops-engineer", label: "Home", end: true },
      { to: "/pow/devops-engineer#principles", label: "Principles" },
      { to: "/pow/devops-engineer#pipeline", label: "Pipeline" },
      { to: "/pow/devops-engineer#gates", label: "Gates" },
      { to: "/pow/devops-engineer#evidence", label: "Evidence" },
    ],
    toneClass: "gtm-stage--slate",
    contentStatus: "Single POW page. No separate Skills directory page.",
  },
  {
    id: "cloud",
    short: "Cloud",
    label: "Cloud Engineering",
    homePath: "/pow/cloud-engineer",
    layout: "pow-microsite",
    brand: "Ayush Rai / Cloud",
    note: "Deployment and ops with repository evidence vs local lab.",
    nav: [
      { to: "/pow/cloud-engineer", label: "Home", end: true },
      { to: "/pow/cloud-engineer#cloud-operations-lab", label: "Lab" },
      { to: "/pow/cloud-engineer#deployments", label: "Deployments" },
      { to: "/pow/cloud-engineer#infrastructure-as-code", label: "IaC" },
      { to: "/pow/cloud-engineer#containers", label: "Containers" },
    ],
    toneClass: "gtm-stage--discovery",
    contentStatus: "Single POW page with Cloud Operations Lab.",
  },
  {
    id: "benchmark",
    short: "Benchmark",
    label: "AI Benchmark Engineering",
    homePath: "/pow/ai-benchmark",
    layout: "pow-microsite",
    brand: "Ayush Rai / Benchmark",
    note: "EVALFORGE synthetic evaluation demonstration.",
    nav: [
      { to: "/pow/ai-benchmark", label: "Home", end: true },
      { to: "/pow/ai-benchmark#playground", label: "Playground" },
      { to: "/pow/ai-benchmark#scoring", label: "Scoring" },
      { to: "/pow/ai-benchmark#results", label: "Results" },
      { to: "/pow/ai-benchmark#reliability", label: "Reliability" },
    ],
    toneClass: "gtm-stage--intel",
    contentStatus: "EVALFORGE workbench on one route. Related AI dossier: /ai-engineering/data.",
  },
  {
    id: "agents",
    short: "Agents",
    label: "Agentic AI Engineering",
    homePath: "/pow/agentic-ai",
    layout: "pow-microsite",
    brand: "Ayush Rai / Agentic AI",
    note: "ORBIT deterministic agent-control simulation.",
    nav: [
      { to: "/pow/agentic-ai", label: "Home", end: true },
      { to: "/pow/agentic-ai#workbench", label: "Workbench" },
      { to: "/pow/agentic-ai#tools", label: "Tools" },
      { to: "/pow/agentic-ai#approval", label: "Approval" },
      { to: "/pow/agentic-ai#architecture", label: "Architecture" },
    ],
    toneClass: "gtm-stage--outbound",
    contentStatus: "ORBIT lab on one route. Topic dossier: /ai-engineering/agents.",
  },
  {
    id: "revops",
    short: "RevOps",
    label: "Revenue Operations Engineering",
    homePath: "/pow/revops-engineering",
    layout: "pow-microsite",
    brand: "Ayush Rai / RevOps",
    note: "REVFLOW synthetic revenue-operations workbench.",
    nav: [
      { to: "/pow/revops-engineering", label: "Home", end: true },
      { to: "/pow/revops-engineering#workbench", label: "Workbench" },
      { to: "/pow/revops-engineering#scoring", label: "Scoring" },
      { to: "/pow/revops-engineering#case-study", label: "Case study" },
      { to: "/pow/revops-engineering#architecture", label: "Architecture" },
    ],
    toneClass: "gtm-stage--business",
    contentStatus: "REVFLOW on one route. Related dossier: /gtm-revops.",
  },
  {
    id: "research",
    short: "Research",
    label: "AI Research Engineering",
    homePath: "/pow/ai-research-engineering",
    layout: "pow-microsite",
    brand: "Ayush Rai / Research",
    note: "Prepared Harbor Meter retrieval experiment.",
    nav: [
      { to: "/pow/ai-research-engineering", label: "Home", end: true },
      { to: "/pow/ai-research-engineering#philosophy", label: "Philosophy" },
      { to: "/pow/ai-research-engineering#workbench", label: "Workbench" },
    ],
    toneClass: "gtm-stage--measure",
    contentStatus: "Harbor Meter notebook on one route. Related: /ai-engineering/rag.",
  },
  {
    id: "founding",
    short: "Founding",
    label: "Founding Engineer",
    homePath: "/pow/founding-engineer",
    layout: "pow-microsite",
    brand: "Ayush Rai / Founding",
    note: "Zero-to-one engineering; BUILDLOG kept synthetic.",
    nav: [
      { to: "/pow/founding-engineer", label: "Home", end: true },
      { to: "/pow/founding-engineer#buildlog", label: "BUILDLOG" },
      { to: "/pow/founding-engineer#case-studies", label: "Case studies" },
      { to: "/pow/founding-engineer#stack-heading", label: "Stack" },
    ],
    toneClass: "gtm-stage--agents",
    contentStatus: "Single POW page with BUILDLOG and case studies.",
  },
  {
    id: "ml",
    short: "ML",
    label: "Machine Learning Engineering",
    homePath: "/pow/ml-engineer",
    layout: "pow-microsite",
    brand: "Ayush Rai / ML Engineering",
    note: "Synthetic demand lifecycle lab in the browser.",
    nav: [
      { to: "/pow/ml-engineer", label: "Home", end: true },
    ],
    toneClass: "gtm-stage--measure",
    contentStatus: "ML Lifecycle Lab page. Section ids vary; home nav only until anchors are standardized.",
  },
  {
    id: "data",
    short: "Data",
    label: "AI Data Scientist",
    homePath: "/pow/ai-data-scientist",
    layout: "pow-microsite",
    brand: "Ayush Rai / Data Science",
    note: "Insight Lab synthetic retail analysis.",
    nav: [
      { to: "/pow/ai-data-scientist", label: "Home", end: true },
    ],
    toneClass: "gtm-stage--intel",
    contentStatus: "Insight Lab page. No separate Skills/About routes.",
  },
] as const;

/** Domains that use DomainMicrositeLayout (excludes GTM + AI Engineering). */
export const powMicrositeDomains: readonly EngineeringDomain[] =
  engineeringDomains.filter((d) => d.layout === "pow-microsite");

/** Resolve domain for a pathname (longest homePath / child match wins). */
export function getDomainByPathname(pathname: string): EngineeringDomain | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const candidates = engineeringDomains.filter((domain) => {
    if (path === domain.homePath) return true;
    if (domain.childPaths?.some((child) => path === child || path.startsWith(`${child}/`))) {
      return true;
    }
    if (domain.homePath !== "/" && path.startsWith(`${domain.homePath}/`)) return true;
    return false;
  });
  if (candidates.length === 0) return undefined;
  return candidates.sort((a, b) => b.homePath.length - a.homePath.length)[0];
}

/** All domain homes for switchers (includes GTM + AI). */
export function domainSwitcherLinks(): readonly Pick<
  EngineeringDomain,
  "short" | "label" | "homePath" | "note"
>[] {
  return engineeringDomains.map(({ short, label, homePath, note }) => ({
    short,
    label,
    homePath,
    note,
  }));
}
