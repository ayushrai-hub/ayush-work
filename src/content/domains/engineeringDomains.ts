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


/** Standard satellite nav for a POW microsite (About / Skills / Projects). */
function powUniverseNav(
  homePath: string,
  extras: readonly DomainNavItem[] = [],
): readonly DomainNavItem[] {
  return [
    { to: homePath, label: "Home", end: true },
    { to: `${homePath}/about`, label: "About" },
    { to: `${homePath}/skills`, label: "Skills & Tools" },
    { to: `${homePath}/projects`, label: "Products & Projects" },
    ...extras,
  ];
}

/** Standard child paths for About / Skills / Projects satellites. */
function powUniverseChildren(
  homePath: string,
  extras: readonly string[] = [],
): readonly string[] {
  return [
    `${homePath}/about`,
    `${homePath}/skills`,
    `${homePath}/projects`,
    ...extras,
  ];
}

/** Layout chrome used for this domain. */
export type DomainLayoutKind = "main-site" | "ai-microsite" | "rl-microsite" | "pow-microsite";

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
      { to: "/ai-engineering/about", label: "About" },
      { to: "/ai-engineering/experience", label: "Experience" },
      { to: "/ai-engineering/skills", label: "Skills & Tools" },
      { to: "/ai-engineering/data", label: "Data & Projects" },
    ],
    childPaths: [
      "/ai-engineering/about",
      "/ai-engineering/experience",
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
    id: "rl-environment-engineer",
    short: "RL Env",
    label: "RL Environment Engineer",
    homePath: "/rl-environment-engineer",
    layout: "rl-microsite",
    brand: "Ayush Rai / RL Environment Engineer",
    note: "Personal RL environment engineering command center: 7 stages, skills, tools, projects lab, workflows, 24-week roadmap, daily workspace, career readiness, and notes.",
    nav: [
      { to: "/rl-environment-engineer", label: "Overview", end: true },
      { to: "/rl-environment-engineer/stages", label: "Stages" },
      { to: "/rl-environment-engineer/skills", label: "Skills" },
      { to: "/rl-environment-engineer/tools", label: "Tools" },
      { to: "/rl-environment-engineer/projects", label: "Projects" },
      { to: "/rl-environment-engineer/workflows", label: "Workflows" },
      { to: "/rl-environment-engineer/roadmap", label: "Roadmap" },
      { to: "/rl-environment-engineer/workspace", label: "Daily" },
      { to: "/rl-environment-engineer/career", label: "Career" },
      { to: "/rl-environment-engineer/notes", label: "Notes" },
    ],
    childPaths: [
      "/rl-environment-engineer/stages",
      "/rl-environment-engineer/skills",
      "/rl-environment-engineer/tools",
      "/rl-environment-engineer/projects",
      "/rl-environment-engineer/workflows",
      "/rl-environment-engineer/roadmap",
      "/rl-environment-engineer/workspace",
      "/rl-environment-engineer/career",
      "/rl-environment-engineer/notes",
    ],
    toneClass: "gtm-stage--measure",
    contentStatus:
      "Complete RlEnvLayout microsite with localStorage persistence. Untouched by DomainMicrositeLayout.",
  },
  {
    id: "fde",
    short: "FDE",
    label: "Forward Deployed Engineering",
    homePath: "/pow/fde",
    layout: "pow-microsite",
    brand: "Ayush Rai / Forward Deployed",
    note: "FDE skill tables, shipped systems, and the RELAY deep dive.",
    nav: powUniverseNav("/pow/fde", [
      { to: "/pow/fde/relay", label: "RELAY" },
    ]),
    childPaths: powUniverseChildren("/pow/fde", ["/pow/fde/relay"]),
    toneClass: "gtm-stage--discovery",
    contentStatus:
      "Homepage + RELAY + About/Skills/Projects satellites. Labs remain on /pow/fde.",
  },
  {
    id: "product",
    short: "Product",
    label: "Product Management",
    homePath: "/pow/product-management",
    layout: "pow-microsite",
    brand: "Ayush Rai / Product",
    note: "RevenueRoles case study with hypotheses labeled separately.",
    nav: powUniverseNav("/pow/product-management"),
    childPaths: powUniverseChildren("/pow/product-management"),
    toneClass: "gtm-stage--agents",
    contentStatus: "POW lab home + About/Skills/Projects satellites.",
  },
  {
    id: "devops",
    short: "DevOps",
    label: "DevOps Engineering",
    homePath: "/pow/devops-engineer",
    layout: "pow-microsite",
    brand: "Ayush Rai / DevOps",
    note: "Local delivery simulation; repo workflows labeled separately.",
    nav: powUniverseNav("/pow/devops-engineer", [
      { to: "/pow/devops-engineer#evidence", label: "Evidence" },
    ]),
    childPaths: powUniverseChildren("/pow/devops-engineer"),
    toneClass: "gtm-stage--slate",
    contentStatus: "POW lab home + About/Skills/Projects satellites.",
  },
  {
    id: "cloud",
    short: "Cloud",
    label: "Cloud Engineering",
    homePath: "/pow/cloud-engineer",
    layout: "pow-microsite",
    brand: "Ayush Rai / Cloud",
    note: "Deployment and ops with repository evidence vs local lab.",
    nav: powUniverseNav("/pow/cloud-engineer", [
      { to: "/pow/cloud-engineer#cloud-operations-lab", label: "Lab" },
    ]),
    childPaths: powUniverseChildren("/pow/cloud-engineer"),
    toneClass: "gtm-stage--discovery",
    contentStatus: "POW lab home + About/Skills/Projects satellites.",
  },
  {
    id: "benchmark",
    short: "Benchmark",
    label: "AI Benchmark Engineering",
    homePath: "/pow/ai-benchmark",
    layout: "pow-microsite",
    brand: "Ayush Rai / Benchmark",
    note: "EVALFORGE synthetic evaluation demonstration.",
    nav: powUniverseNav("/pow/ai-benchmark", [
      { to: "/ai-engineering/data", label: "Data & Evidence" },
    ]),
    childPaths: powUniverseChildren("/pow/ai-benchmark"),
    toneClass: "gtm-stage--intel",
    contentStatus: "EVALFORGE home + satellites. Evidence dossier: /ai-engineering/data.",
  },
  {
    id: "agents",
    short: "Agents",
    label: "Agentic AI Engineering",
    homePath: "/pow/agentic-ai",
    layout: "pow-microsite",
    brand: "Ayush Rai / Agentic AI",
    note: "ORBIT deterministic agent-control simulation.",
    nav: powUniverseNav("/pow/agentic-ai", [
      { to: "/ai-engineering/agents", label: "Data & Evidence" },
    ]),
    childPaths: powUniverseChildren("/pow/agentic-ai"),
    toneClass: "gtm-stage--outbound",
    contentStatus: "ORBIT home + satellites. Evidence dossier: /ai-engineering/agents.",
  },
  {
    id: "revops",
    short: "RevOps",
    label: "Revenue Operations Engineering",
    homePath: "/pow/revops-engineering",
    layout: "pow-microsite",
    brand: "Ayush Rai / RevOps",
    note: "REVFLOW synthetic revenue-operations workbench.",
    nav: powUniverseNav("/pow/revops-engineering", [
      { to: "/gtm-revops", label: "Data & Evidence" },
    ]),
    childPaths: powUniverseChildren("/pow/revops-engineering"),
    toneClass: "gtm-stage--business",
    contentStatus: "REVFLOW home + satellites. Evidence dossier: /gtm-revops.",
  },
  {
    id: "research",
    short: "Research",
    label: "AI Research Engineering",
    homePath: "/pow/ai-research-engineering",
    layout: "pow-microsite",
    brand: "Ayush Rai / Research",
    note: "Prepared Harbor Meter retrieval experiment.",
    nav: powUniverseNav("/pow/ai-research-engineering", [
      { to: "/ai-engineering/rag", label: "Data & Evidence" },
    ]),
    childPaths: powUniverseChildren("/pow/ai-research-engineering"),
    toneClass: "gtm-stage--measure",
    contentStatus: "Harbor Meter home + satellites. Evidence: /ai-engineering/rag.",
  },
  {
    id: "founding",
    short: "Founding",
    label: "Founding Engineer",
    homePath: "/pow/founding-engineer",
    layout: "pow-microsite",
    brand: "Ayush Rai / Founding",
    note: "Zero-to-one engineering; BUILDLOG kept synthetic.",
    nav: powUniverseNav("/pow/founding-engineer", [
      { to: "/pow/founding-engineer#buildlog", label: "BUILDLOG" },
    ]),
    childPaths: powUniverseChildren("/pow/founding-engineer"),
    toneClass: "gtm-stage--agents",
    contentStatus: "BUILDLOG home + About/Skills/Projects satellites.",
  },
  {
    id: "ml",
    short: "ML",
    label: "Machine Learning Engineering",
    homePath: "/pow/ml-engineer",
    layout: "pow-microsite",
    brand: "Ayush Rai / ML Engineering",
    note: "Synthetic demand lifecycle lab in the browser.",
    nav: powUniverseNav("/pow/ml-engineer"),
    childPaths: powUniverseChildren("/pow/ml-engineer"),
    toneClass: "gtm-stage--measure",
    contentStatus: "ML Lifecycle Lab + About/Skills/Projects satellites.",
  },
  {
    id: "data",
    short: "Data",
    label: "AI Data Scientist",
    homePath: "/pow/ai-data-scientist",
    layout: "pow-microsite",
    brand: "Ayush Rai / Data Science",
    note: "Insight Lab synthetic retail analysis.",
    nav: powUniverseNav("/pow/ai-data-scientist"),
    childPaths: powUniverseChildren("/pow/ai-data-scientist"),
    toneClass: "gtm-stage--intel",
    contentStatus: "Insight Lab + About/Skills/Projects satellites.",
  },
];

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
