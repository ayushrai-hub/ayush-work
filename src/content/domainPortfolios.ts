/**
 * Domain portfolios: per-role "portfolio" records (about, tools, projects, workflow, cards)
 * for the eleven /pow microsite domains.
 *
 * Purpose: give every POW microsite the same GTM-style sections without inventing a second
 * biography. Each record only reuses facts already published in this repo (fde.ts, devopsPow.ts,
 * cloudEngineerPow.ts, productManagementPow.ts, benchmarkEngineering.ts, agenticPow.ts, revopsPow.ts,
 * aiResearchPow.ts, foundingEngineer.ts, mlEngineerPow.ts, aiDataScientist.ts, products.ts, projects.ts).
 * Tool status is shipped | used | explored. Workflow stages are explanatory visualizations, not
 * production claims. No Loom URL, metric, client, or employer is added here; `loomId` is only ever a
 * slot that already exists in homeGtm.loomSlots with a real URL. `imageSrc` and `gallerySrcs` are
 * only files that exist under public/images/.
 *
 * Mechanism: a few small builders (`tool`, `group`, `stage`, `card`) keep the copy short, and a
 * shared `BASE` table of project entries is specialised per domain through `p(key, overrides)`.
 * `domainPortfolios` is keyed by the engineeringDomains.ts ids of the POW microsites only; gtm and
 * ai-engineering keep their existing pages. Types are imported from ./homeGtm as `import type`, so
 * there is no runtime cycle with index.ts.
 *
 * Connects to:
 * - engineeringDomains.ts (domain ids, home paths, tone classes) and powPages.ts (routes).
 * - homeGtm.ts for `GtmToolGroup` / `GtmWorkflowStage` shapes and the tool-logo convention.
 * - DomainMicrositeLayout pages and src/lib/agent/markdown.ts via `getDomainPortfolio` and
 *   `renderDomainPortfolioMarkdown` (markdown twins for about, skills, and projects).
 */
import { getLoomSlot, type GtmToolGroup, type GtmToolItem, type GtmWorkflowStage } from "./homeGtm";

/** One project card in a domain portfolio. */
export interface DomainProjectEntry {
  id: string;
  title: string;
  categoryLabel: string;
  problem: string;
  description: string;
  technologies: readonly string[];
  /** Honest status: Live / Local repo / Synthetic demo / Blueprint / Case study. */
  status: string;
  /** Internal case study or POW page. */
  href: string;
  githubUrl?: string;
  demoUrl?: string;
  /** Only a slot in homeGtm.loomSlots that has a real url. */
  loomId?: string;
  /** Only a real path under /images/. */
  imageSrc?: string;
  imageAlt: string;
  /** Extra stills under /images/, not including a duplicate of imageSrc. */
  gallerySrcs?: readonly string[];
}

/** One pastel domain card. */
export interface DomainCardEntry {
  title: string;
  summary: string;
  tools: string;
  evidenceLabel: string;
  href: string;
  /** gtm-stage--* class. */
  tone: string;
}

/** The full portfolio for one POW domain. */
export interface DomainPortfolio {
  domainId: string;
  about: {
    eyebrow: string;
    title: string;
    dek: string;
    paragraphs: readonly string[];
    focus: readonly string[];
    philosophy: string;
  };
  toolGroups: readonly GtmToolGroup[];
  projects: readonly DomainProjectEntry[];
  workflow: {
    sectionId: string;
    eyebrow: string;
    title: string;
    dek: string;
    stages: readonly GtmWorkflowStage[];
    /** stage id → gtm-stage--* */
    tones: Record<string, string>;
  };
  domainCards: readonly DomainCardEntry[];
  /** Optional path for Data & Evidence (home with lab, or dossier). */
  evidencePath?: string;
  evidenceLabel?: string;
}

/** Domain ids covered here (POW microsites only; gtm and ai-engineering are excluded). */
export type PowDomainId =
  | "fde"
  | "product"
  | "devops"
  | "cloud"
  | "benchmark"
  | "agents"
  | "revops"
  | "research"
  | "founding"
  | "ml"
  | "data";

/* ------------------------------------------------------------------ builders */

/** Tool item builder. */
const tool = (
  name: string,
  domain: string,
  status: GtmToolItem["status"],
  note: string,
): GtmToolItem => ({ name, domain, status, note });

/** Tool group builder. */
const group = (
  id: string,
  title: string,
  description: string,
  items: GtmToolItem[],
): GtmToolGroup => ({ id, title, description, items });

/** Workflow stage builder. */
const stage = (
  id: string,
  number: string,
  title: string,
  summary: string,
  activities: string[],
  tools: string[],
  outputs: string[],
  approvalGate?: boolean,
): GtmWorkflowStage => ({ id, number, title, summary, activities, tools, outputs, ...(approvalGate ? { approvalGate } : {}) });

/** Domain card builder. */
const card = (
  title: string,
  summary: string,
  tools: string,
  evidenceLabel: string,
  href: string,
  tone: string,
): DomainCardEntry => ({ title, summary, tools, evidenceLabel, href, tone });

const TONES = [
  "gtm-stage--business",
  "gtm-stage--discovery",
  "gtm-stage--intel",
  "gtm-stage--agents",
  "gtm-stage--measure",
  "gtm-stage--outbound",
] as const;

/** Map stage ids to tones in a fixed cycle. */
function tonesFor(stages: readonly GtmWorkflowStage[]): Record<string, string> {
  return Object.fromEntries(stages.map((s, i) => [s.id, TONES[i % TONES.length]]));
}

/** Build the workflow block shared by every domain. */
function workflow(
  sectionId: string,
  title: string,
  dek: string,
  stages: GtmWorkflowStage[],
): DomainPortfolio["workflow"] {
  return { sectionId, eyebrow: "Workflow", title, dek, stages, tones: tonesFor(stages) };
}

/* ------------------------------------------------------------- shared projects */

const GH = "https://github.com/ayushrai-hub";

/** Project entries reused across domains. Facts come from products.ts, projects.ts, and POW modules. */
const BASE = {
  revenueroles: {
    id: "revenueroles", title: "RevenueRoles", categoryLabel: "Product",
    problem: "Technical revenue roles are posted under inconsistent titles across employer boards.",
    description: "Discover, extract, verify, classify, and publish pipeline over supported ATS sources. Homepage and jobs API are live; saved jobs, applications, and notifications are not built.",
    technologies: ["Next.js", "FastAPI", "Supabase Postgres", "pgvector", "Inngest", "Vercel"],
    status: "Live", href: "/work/revenueroles", githubUrl: `${GH}/RevenueRoles`, demoUrl: "https://revenueroles.in",
    loomId: "revenueroles-pipeline",
    imageSrc: "/images/work/revenueroles-homepage.png", imageAlt: "RevenueRoles homepage",
    gallerySrcs: [
      "/images/projects/revenueroles/repository.webp",
      "/images/ssdd/job-table.webp",
    ],
  },
  jobIntelligence: {
    id: "job-intelligence-pipeline", title: "Job Intelligence & Lead Generation Pipeline", categoryLabel: "GTM pipeline",
    problem: "Hiring posts are timing signals, and they arrive without the company or the person a seller can act on.",
    description: "Operating prospecting workflow: ICP fit, company enrichment, and a prioritized list of decision-makers. Separate database and scoring model from RevenueRoles. No public repository.",
    technologies: ["Python", "Clay", "HubSpot", "Google Sheets", "Platform APIs"],
    status: "Operating workflow", href: "/work/job-intelligence-pipeline",
    loomId: "job-intelligence-pipeline",
    imageSrc: "/images/projects/job-intelligence/pipeline.webp",
    imageAlt: "Daily leads automation sheet with job title, organization, source, verification, and fit score",
  },
  rie: {
    id: "revenue-intelligence-engine", title: "Revenue Intelligence Engine", categoryLabel: "Intelligence engine",
    problem: "Account prioritization is often unexplainable and reaches a CRM without review.",
    description: "Deterministic 100-point score over 42 fictional companies, temperature-0 research with a deterministic fallback, and a human approval queue before export. No real leads, CRM writes, or outbound.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "Next.js", "pytest"],
    status: "Synthetic demo", href: "/work/revenue-intelligence-engine", githubUrl: `${GH}/REVENUE-INTELLIGENCE-ENGINE`,
    demoUrl: "https://cashmaker-two.vercel.app", imageSrc: "/images/work/rie-03-scoring.jpg",
    imageAlt: "Revenue Intelligence Engine scoring stage on the operator console",
  },
  gtmStrato: {
    id: "gtm-strato", title: "GTM-Strato (ICP Finder)", categoryLabel: "Automation",
    problem: "ICP research mixes cited facts with guesses.",
    description: "Extracts up to five public pages with SSRF and DNS-rebinding guards, keeps cited facts apart from LLM hypotheses, scores segments on a 100-point rubric, and writes Apollo, Sales Navigator, and Clay filters. 48 pytest tests.",
    technologies: ["Python", "Streamlit", "SQLite", "NVIDIA Build API", "Pydantic", "pytest"],
    status: "Local repo", href: "/work/gtm-strato", githubUrl: `${GH}/GTM-Strato`,
    loomId: "gtm-strato",
    imageSrc: "/images/work/loom-gtm-strato.jpg", imageAlt: "GTM-Strato ICP Finder Loom walkthrough still",
  },
  aiworks: {
    id: "aiworks-leads", title: "AIworks Lead Qualification Pipeline", categoryLabel: "Data quality",
    problem: "Researched lead spreadsheets arrive without a source on every field.",
    description: "Zero-dependency Python CLI and SQLite store that rejects rows without public source URLs, dedupes across runs with pre-run backups, and writes immutable run folders.",
    technologies: ["Python", "SQLite", "CLI", "CSV", "unittest"],
    status: "Local repo", href: "/work/aiworks-leads", githubUrl: `${GH}/leads`,
    imageAlt: "No screenshot published for AIworks leads yet.",
  },
  rel: {
    id: "relationship-intelligence-engine", title: "Relationship Intelligence Engine", categoryLabel: "Intelligence engine",
    problem: "Public-source discovery loses where each fact came from.",
    description: "TypeScript CLI and local dashboard that keeps value, source, URL, timestamp, confidence, and a five-state verification status on every important field. 34 Vitest tests; in progress.",
    technologies: ["TypeScript", "Node.js", "PGlite", "PostgreSQL", "Playwright"],
    status: "Local repo", href: "/work/relationship-intelligence-engine", githubUrl: `${GH}/SYSTEM-job`,
    imageAlt: "No screenshot published for the Relationship Intelligence Engine yet.",
  },
  spiderweb: {
    id: "spiderweb", title: "SpiderWeb", categoryLabel: "Data product",
    problem: "A LinkedIn export is a flat file, not a searchable network.",
    description: "Imports your own export into deduplicated people, companies, roles, and conversations with a graph view. CI starts Postgres and Redis service containers. Runs locally; no production deployment.",
    technologies: ["TypeScript", "Next.js", "PostgreSQL", "Redis", "Docker"],
    status: "Local repo", href: "/projects#spiderweb", githubUrl: `${GH}/SpiderWeb`,
    imageAlt: "No screenshot published for SpiderWeb.",
  },
  mailu: {
    id: "mailu", title: "MailU", categoryLabel: "Local AI tool",
    problem: "Searching your own mail should not need a hosted model.",
    description: "Gmail API sync, zero-shot categorization, semantic search, and RAG chat over your own mail on a local model. In progress.",
    technologies: ["Python", "FastAPI", "ChromaDB", "Ollama", "Gmail API"],
    status: "Local repo", href: "/projects#mailu", githubUrl: `${GH}/MailU`,
    imageAlt: "No screenshot published for MailU.",
  },
  medvoice: {
    id: "medvoice", title: "MedVoice", categoryLabel: "Product",
    problem: "Wholesale pharma billing is high-consequence and voice input is ambiguous.",
    description: "Speech proposes an order line; deterministic rules own identity, GST tax, and idempotent posting. Local mock speech and an in-memory catalog; no public demo.",
    technologies: ["NestJS", "Next.js", "PostgreSQL", "Redis", "Kotlin"],
    status: "Local repo", href: "/work/medvoice", githubUrl: `${GH}/MedVoiceERP`,
    imageAlt: "No screenshot published for MedVoice.",
  },
  agenyra: {
    id: "agenyra", title: "AGENYRA", categoryLabel: "Product",
    problem: "AI products lack a structured, comparable representation.",
    description: "A distribution layer for AI products. The public repository is the Next.js site and waitlist; discovery and placement are earlier-stage.",
    technologies: ["Next.js", "TypeScript", "Vercel"],
    status: "Live", href: "/work/agenyra", githubUrl: `${GH}/AGENYRA_product`, demoUrl: "https://agenyra.space/",
    imageAlt: "No screenshot published for AGENYRA.",
  },
  openFramework: {
    id: "the-open-framework", title: "The Open Framework", categoryLabel: "Product",
    problem: "Civil-society coordination needs a shared public layer.",
    description: "Early digital public infrastructure concept published as a front-end prototype. Illustrative scale figures on the site are prototype copy, not measured deployment.",
    technologies: ["React", "TypeScript", "Vite", "Vercel"],
    status: "Live", href: "/work/the-open-framework", githubUrl: `${GH}/the-open-framework`, demoUrl: "https://the-open-frameworks.vercel.app/",
    imageAlt: "No screenshot published for The Open Framework.",
  },
  mushrooms: {
    id: "ayushmushrooms", title: "AyushMushrooms", categoryLabel: "Product",
    problem: "A small agrotech brand needs a lead path before a shop.",
    description: "Brand MVP for organic mushroom and spawn cultivation: content, services, training, and lead capture, with shop readiness later.",
    technologies: ["Next.js", "Vercel"],
    status: "Live", href: "/work/ayushmushrooms", demoUrl: "https://ayush-mushroom.vercel.app/",
    imageAlt: "No screenshot published for AyushMushrooms.",
  },
  site: {
    id: "personal-portfolio", title: "This site: content layer, API, and MCP", categoryLabel: "Platform",
    problem: "One biography should not be copied into pages, Markdown, search, and agent tools.",
    description: "One TypeScript content layer drives prerendered HTML, Markdown twins, lexical search, a versioned REST API, and two MCP servers. Merging to main deploys; CI runs lint, typecheck, unit tests, build, and Playwright.",
    technologies: ["Vite", "React", "TypeScript", "Playwright", "Vitest", "Vercel", "Netlify"],
    status: "Live", href: "/projects#personal-portfolio", githubUrl: `${GH}/ayush-work`, demoUrl: "https://www.ayushrai.site",
    imageAlt: "No screenshot published for this site.",
  },
  rlhf: {
    id: "openai-rlhf", title: "OpenAI-RLHF (evaluation archive)", categoryLabel: "Evaluation artifacts",
    problem: "Coding tasks and A/B completions need checkable structure.",
    description: "Archive of coding tasks (reference completion plus tests) and A/B completion pairs. Its README says it contains no RLHF, PPO, or DPO trainer; no scores are published here.",
    technologies: ["Python", "unittest"],
    status: "Local repo", href: "/pow/ai-benchmark", githubUrl: `${GH}/OpenAI-RLHF`,
    imageAlt: "No screenshot published for OpenAI-RLHF.",
  },
  rlhfTasks: {
    id: "rlhf-tasks", title: "RLHF-tasks (task library)", categoryLabel: "Evaluation artifacts",
    problem: "Containerized coding-agent tasks need authoring and review tooling.",
    description: "Task library (instruction, environment, solution, tests) with a validate/audit/review CLI. Not a paper, not a reward model, and no run results are republished.",
    technologies: ["Python", "Docker"],
    status: "Local repo", href: "/pow/ai-benchmark", githubUrl: `${GH}/RLHF-tasks`,
    imageAlt: "No screenshot published for RLHF-tasks.",
  },
  stock: {
    id: "stock-price-analysis", title: "Stock price analysis (GRU notebook)", categoryLabel: "Modeling notebook",
    problem: "Sequence models need a chronological split and a stated baseline.",
    description: "Notebook with a PyTorch GRU (two layers, hidden size 32, MSE, Adam) on windows of 20 closes with a chronological 80/20 split. Uploaded Feb 2024; no result is claimed here.",
    technologies: ["Python", "PyTorch", "Jupyter"],
    status: "Local repo", href: "/pow/ai-data-scientist", githubUrl: `${GH}/stock-price-analysis`,
    imageAlt: "No screenshot published for the stock analysis notebook.",
  },
  amex: {
    id: "amex", title: "Amex Campus Challenge profitability score", categoryLabel: "Analysis pipeline",
    problem: "A challenge needed a transparent score without a proxy-trained model.",
    description: "Deterministic revenue-minus-cost score with coefficients in config.py: EDA, imputation, winsorization, validation, and a written submission file.",
    technologies: ["Python"],
    status: "Local repo", href: "/pow/ai-data-scientist", githubUrl: `${GH}/amex`,
    imageAlt: "No screenshot published for the Amex repository.",
  },
  // POW labs and blueprints on this site.
  relay: {
    id: "relay", title: "RELAY: customer operations intelligence", categoryLabel: "Blueprint",
    problem: "Customer signals sit in a CRM, support tool, analytics, and internal events with no shared trail.",
    description: "10-stage workflow, simulated account investigation, architecture boundaries, 8 trade-offs, 9 failure modes, and an 8-step deployment playbook. Phase 1 is a client-side preview, not a customer deployment.",
    technologies: ["React", "TypeScript"],
    status: "Blueprint", href: "/pow/fde/relay", imageAlt: "RELAY has no screenshot; open the interactive page.",
  },
  devopsLab: {
    id: "delivery-workbench", title: "Delivery control room", categoryLabel: "Simulation",
    problem: "Release gates are hard to reason about without a failure to inject.",
    description: "Deterministic browser simulation of lint, test, build, security, deploy, smoke, and rollback with named failing changes. It does not deploy or call a CI provider.",
    technologies: ["React", "TypeScript"],
    status: "Synthetic demo", href: "/pow/devops-engineer", imageAlt: "DevOps delivery pipeline simulation; no screenshot published.",
  },
  cloudLab: {
    id: "cloud-lab", title: "Cloud Operations Lab", categoryLabel: "Simulation",
    problem: "Deployment, network, and cost trade-offs need a place to be reasoned about without an account.",
    description: "Local lab over deployment targets, DNS, TLS, containers, IaC, and troubleshooting scenarios. It provisions nothing; prices and telemetry are examples.",
    technologies: ["React", "TypeScript"],
    status: "Synthetic demo", href: "/pow/cloud-engineer", imageAlt: "Cloud operations lab; no screenshot published.",
  },
  pmCase: {
    id: "revenueroles-pm-case", title: "RevenueRoles product case study", categoryLabel: "Case study",
    problem: "Product claims often blur the live product, hypotheses, and unmeasured outcomes.",
    description: "Separates verified homepage facts from hypotheses and open questions, then walks discovery, prioritization, a PRD, metrics, and an experiment plan. Scoring inputs are starting estimates, not user research.",
    technologies: ["Prioritization model", "PRD", "Experiment design"],
    status: "Case study", href: "/pow/product-management", demoUrl: "https://revenueroles.in",
    imageSrc: "/images/work/revenueroles-taxonomy.png", imageAlt: "RevenueRoles role taxonomy",
  },
  evalforge: {
    id: "evalforge", title: "EVALFORGE", categoryLabel: "Evaluation workbench",
    problem: "A single model score hides why a model failed.",
    description: "Synthetic tasks, stored responses, and rubric rows scored by explicit rules, with failure analysis and a preference-pair view. Not a published benchmark; no model was called.",
    technologies: ["TypeScript", "React", "Vitest"],
    status: "Synthetic demo", href: "/pow/ai-benchmark", imageAlt: "EVALFORGE evaluation workbench; no screenshot published.",
  },
  orbit: {
    id: "orbit", title: "ORBIT", categoryLabel: "Agent-control simulation",
    problem: "Agents claim success without proof the write happened.",
    description: "Deterministic simulation: scripted plans, eight typed tools, application-owned permissions, an approval gate before a write, and a verifier that reads the row back. It does not call a model.",
    technologies: ["TypeScript", "React", "Vitest"],
    status: "Synthetic demo", href: "/pow/agentic-ai", imageAlt: "ORBIT agent-control workbench; no screenshot published.",
  },
  revflow: {
    id: "revflow", title: "REVFLOW", categoryLabel: "RevOps workbench",
    problem: "Duplicates, stale enrichment, and double triggers corrupt revenue data.",
    description: "Synthetic workbench for normalization, identity resolution, enrichment proposals, scoring, routing, simulated CRM writes, and failure handling. Not a live CRM and not a shipped product.",
    technologies: ["TypeScript", "React", "Vitest"],
    status: "Synthetic demo", href: "/pow/revops-engineering", imageAlt: "REVFLOW workbench; no screenshot published.",
  },
  harbor: {
    id: "harbor-meter", title: "Harbor Meter experiment", categoryLabel: "Research notebook",
    problem: "Retrieval claims need a question, a baseline, and labeled evidence.",
    description: "Prepared experiment over twelve fictional rows: exact match, schema validity, and retrieval recall recomputed from stored data. Not a model run, not a publication.",
    technologies: ["TypeScript", "React", "Vitest"],
    status: "Synthetic demo", href: "/pow/ai-research-engineering", imageAlt: "Harbor Meter notebook; no screenshot published.",
  },
  buildlog: {
    id: "buildlog", title: "BUILDLOG", categoryLabel: "Zero-to-one workbench",
    problem: "A first version needs scope, architecture, and release choices made on purpose.",
    description: "Fictional Northline product: scope, architecture options, critical-path tasks, release checklist, feedback triage, and a synthetic incident. Companies and feedback are synthetic.",
    technologies: ["TypeScript", "React"],
    status: "Synthetic demo", href: "/pow/founding-engineer", imageAlt: "BUILDLOG workbench; no screenshot published.",
  },
  mlLab: {
    id: "ml-lifecycle-lab", title: "ML Lifecycle Lab", categoryLabel: "Simulation",
    problem: "A notebook result is not a lifecycle: data checks, splits, baselines, and failure handling matter.",
    description: "Browser simulation of a synthetic retail-demand lifecycle: dataset validation, time-ordered holdout, lag baseline versus a fixed blend, and a proposed roadmap. No model is trained.",
    technologies: ["TypeScript", "React", "Vitest"],
    status: "Synthetic demo", href: "/pow/ml-engineer", imageAlt: "ML Lifecycle Lab; no screenshot published.",
  },
  insight: {
    id: "insight-lab", title: "Insight Lab", categoryLabel: "Analysis workbench",
    problem: "Pricing analysis confuses description, prediction, and decision.",
    description: "Synthetic retail analysis: data-quality findings, cleaning decisions, a permutation test on promotion lift, models against a mean baseline, and a leakage demonstration. No causal price claim.",
    technologies: ["TypeScript", "React", "Vitest"],
    status: "Synthetic demo", href: "/pow/ai-data-scientist", imageAlt: "Insight Lab workbench; no screenshot published.",
  },
} satisfies Record<string, DomainProjectEntry>;

type BaseKey = keyof typeof BASE;

/** Project entry from the shared table with domain-specific overrides. */
function p(key: BaseKey, over: Partial<DomainProjectEntry> = {}): DomainProjectEntry {
  return { ...BASE[key], ...over };
}

/* -------------------------------------------------------------------- domains */

const fdeStages = [
  stage("investigate", "01", "Investigate the workflow", "Map where the handoffs break before writing code.", ["Interview operators", "Trace the manual path", "List sources of truth"], ["Notes", "Spreadsheets"], ["Workflow map", "Failure list"]),
  stage("integrate", "02", "Map systems and data", "Find the CRM, support, and event sources and what each owns.", ["Inventory systems", "Check access limits", "Note provenance"], ["APIs", "Exports"], ["Source inventory", "Field map"]),
  stage("guardrails", "03", "Design guardrails", "Decide what code must enforce and what a model may draft.", ["Write deterministic rules", "Bound model output", "Define stop conditions"], ["Pydantic", "Rubrics"], ["Rule set", "Fallback plan"]),
  stage("thin-slice", "04", "Build a thin slice", "Ship one end-to-end path on realistic data.", ["Build the path", "Add tests", "Run on sample data"], ["Python", "pytest"], ["Working slice", "Test report"]),
  stage("approval", "05", "Approval and adapters", "Put a person before any write that sticks.", ["Add approval queue", "Add idempotency keys", "Keep adapters thin"], ["Approval queue"], ["Reviewed actions", "Audit trail"], true),
  stage("deploy", "06", "Deploy and learn", "Roll out, watch failures, and revise the rules.", ["Stage the rollout", "Read failures", "Revise rules"], ["GitHub Actions", "Docker"], ["Release notes", "Next iteration"]),
];

const productStages = [
  stage("discover", "01", "Discover", "Name the user problem; separate facts from hypotheses.", ["Read the live product", "List hypotheses", "List open questions"], ["Live site"], ["Verified facts", "Hypotheses"]),
  stage("frame", "02", "Frame the problem", "State who is blocked and what the workaround is.", ["Describe the workflow", "Name the friction"], ["Notes"], ["Problem statement"]),
  stage("prioritize", "03", "Prioritize", "Score options with stated, adjustable estimates.", ["Score initiatives", "Show assumptions"], ["Scoring explorer"], ["Ranked options", "Score limits"]),
  stage("specify", "04", "Specify", "Turn the choice into a PRD an engineer can build from.", ["Write requirements", "Write acceptance tests"], ["PRD"], ["PRD", "Acceptance tests"]),
  stage("experiment", "05", "Experiment", "Design the test before looking at results.", ["Pick a metric", "Pick guardrails", "Define decision criteria"], ["Experiment plan"], ["Experiment plan"], true),
  stage("measure", "06", "Measure and iterate", "Read results, record what changed, and decide the next step.", ["Read the funnel", "Record limits"], ["Synthetic funnel"], ["Decision", "Next iteration"]),
];

const devopsStages = [
  stage("change", "01", "Change and checkout", "A commit is the input to the pipeline.", ["Checkout revision", "Install with lockfile"], ["GitHub Actions", "npm ci"], ["Pinned revision"]),
  stage("verify", "02", "Lint and test", "Fast feedback runs close to the change.", ["Lint", "Unit tests", "Typecheck"], ["Vitest", "pytest"], ["Pass or fail"]),
  stage("build", "03", "Build the artifact", "Build once and name the artifact.", ["Build", "Record version"], ["npm run build", "Docker"], ["Release artifact"]),
  stage("security", "04", "Security gate", "A check that cannot fail the job is only a report.", ["Dependency audit", "Secret scan"], ["pnpm audit", "Secret-pattern scan"], ["Gate result"], true),
  stage("deploy", "05", "Deploy and smoke", "Publish to one environment, then test the path.", ["Deploy", "Smoke test", "Health check"], ["Vercel", "Supabase CLI"], ["Smoke result"]),
  stage("recover", "06", "Verify or roll back", "Recovery is a rehearsed procedure, not a hope.", ["Verify revision", "Restore previous artifact", "Treat schema separately"], ["Rollback checklist"], ["Restored revision", "Incident notes"]),
];

const cloudStages = [
  stage("shape", "01", "Choose the shape", "Managed hosting, containers, or services, per need.", ["Compare options", "Write the trade-off"], ["Architecture profiles"], ["Decision record"]),
  stage("network", "02", "Name, route, and secure", "DNS, TLS, and origin checks before traffic.", ["Set records", "Check certificates"], ["DNS", "TLS"], ["Reachable host"]),
  stage("package", "03", "Package the app", "Images and build context that start cleanly.", ["Write Dockerfile", "Set health path"], ["Docker"], ["Runnable image"]),
  stage("deliver", "04", "Deliver", "CI builds, migrates staging, and gates production.", ["Run CI", "Migrate staging", "Manual production run"], ["GitHub Actions", "Supabase CLI"], ["Staged release"], true),
  stage("observe", "05", "Observe", "Health probes and logs say whether it works.", ["Probe healthz", "Read logs"], ["Health endpoints"], ["Health signal"]),
  stage("cost", "06", "Scale and cost", "Change one limit at a time and write the bound.", ["Cap pools", "Estimate cost"], ["Cost model (example)"], ["Scaling note"]),
];

const benchStages = [
  stage("specify", "01", "Specify the capability", "One capability per task family.", ["Write task family", "Define a pass"], ["Spec"], ["Specification"]),
  stage("prepare", "02", "Prepare tasks", "Documented provenance for every row.", ["Author tasks", "Label synthetic"], ["TypeScript fixtures"], ["Task set"]),
  stage("validate", "03", "Validate the set", "Someone else can apply the pass rule.", ["Audit fixtures", "Reject ambiguous items"], ["Fixture audit"], ["Valid task set"]),
  stage("score", "04", "Score by rule", "Deterministic checks before any judge model.", ["Exact match", "Unit-test cases", "Rubric rows"], ["Scorer", "Vitest"], ["Per-case flags"]),
  stage("analyze", "05", "Analyze failures", "Read the miss, not only the rate.", ["Tag failure categories", "Compare cases"], ["Failure taxonomy"], ["Failure report"]),
  stage("report", "06", "Report with limits", "Say what the numbers cannot show.", ["State sample limits", "Link rows"], ["Markdown twin"], ["Report", "Limits"], true),
];

const agentStages = [
  stage("request", "01", "Request", "A task card, treated as data.", ["Choose scripted task"], ["Task cards"], ["Objective"]),
  stage("plan", "02", "Plan and validate", "A plan is a proposal with a step budget.", ["Propose steps", "Validate plan"], ["Planner (scripted)"], ["Plan"]),
  stage("select", "03", "Select a permitted tool", "The registry is a closed set; unknown names are rejected.", ["Check registry", "Check policy"], ["Tool registry"], ["Allowed call"]),
  stage("execute", "04", "Execute and validate", "Adapters see arguments, not prompts.", ["Run adapter", "Validate result"], ["Typed tools"], ["Evidence"]),
  stage("approve", "05", "Hold for approval", "A write waits; approval is not the write.", ["Queue write", "Ask a person"], ["Approval manager"], ["Approved or rejected"], true),
  stage("verify", "06", "Verify the outcome", "Read the store back before claiming success.", ["Read the row", "Report limits"], ["verify_task_created"], ["Verified result", "Trace"]),
];

const revopsStages = [
  stage("ingest", "01", "Ingest", "Accept a row without dropping a bad one.", ["Store raw row", "Use idempotency keys"], ["CSV", "Event files"], ["Raw rows"]),
  stage("canonical", "02", "Canonical model", "Map source fields to one shape and keep provenance.", ["Map fields", "Report unmapped keys"], ["Python", "SQL"], ["Canonical prospects"]),
  stage("resolve", "03", "Validate and resolve", "Score duplicates with explicit rules.", ["Validate", "Score duplicate pairs"], ["Rules"], ["Issues", "Merge candidates"]),
  stage("enrich", "04", "Enrich with labels", "Proposals carry source, time, and freshness.", ["Propose values", "Flag conflicts"], ["Mock provider (demo)"], ["Proposals"]),
  stage("score", "05", "Score and route", "A fixed rubric; routing shows which rule won.", ["Score", "Route", "Log the rule"], ["100-point rubric"], ["Owner", "Score breakdown"]),
  stage("write", "06", "Gate the write", "CRM writes are simulated and approval-gated.", ["Hold for approval", "Retry safely"], ["Approval queue"], ["Approved export", "Failure log"], true),
];

const researchStages = [
  stage("question", "01", "Write the question", "A hypothesis and a baseline come first.", ["State question", "Name baseline"], ["Experiment spec"], ["Hypothesis"]),
  stage("data", "02", "Label the data", "Rows carry evidence labels; issues are excluded openly.", ["Label rows", "List exclusions"], ["Harbor Meter rows"], ["Labeled dataset"]),
  stage("conditions", "03", "Define conditions", "Variables change one at a time.", ["Set variables", "Write configs"], ["Config table"], ["Conditions"]),
  stage("score", "04", "Recompute metrics", "Exact match, schema validity, and recall come from stored rows.", ["Score rows", "Compare conditions"], ["TypeScript scorer"], ["Metric table"]),
  stage("failures", "05", "Read the failures", "Group misses before generalizing.", ["Tag failures", "Check data issues"], ["Failure categories"], ["Failure notes"]),
  stage("limits", "06", "State the limits", "Twelve fictional rows support no significance claim.", ["List limits", "Plan ablations"], ["Notebook"], ["Limits", "Proposed ablations"], true),
];

const foundingStages = [
  stage("discover", "01", "Problem discovery", "A user, a workaround, and the assumption to test.", ["Name the workaround"], ["Notes"], ["Assumption"]),
  stage("scope", "02", "Scope the first version", "Required, deferrable, and cut, with reasons.", ["Mark critical path"], ["Scope table"], ["Scope"]),
  stage("architect", "03", "Pick one shape", "The simplest deployable shape that fits.", ["Compare options", "Accept one failure"], ["Modular monolith"], ["Decision record"]),
  stage("build", "04", "Build the critical path", "Schema, rubric, list, decision.", ["Write the rule", "Test the rule"], ["TypeScript", "Postgres"], ["Runnable workflow"]),
  stage("release", "05", "Release with a checklist", "Auth, migrations, secrets, smoke, rollback.", ["Run checklist", "Plan rollback"], ["Release checklist"], ["Release"], true),
  stage("feedback", "06", "Feedback and iterate", "Tie notes to a finished or failed workflow.", ["Triage notes", "Ship one change"], ["Feedback log"], ["Next change"]),
];

const mlStages = [
  stage("data", "01", "Data contract", "Validate rows before they reach a model.", ["Validate", "Keep failed rows visible"], ["Validation report"], ["Clean set"]),
  stage("split", "02", "Time-ordered split", "Holdout is the future, not a shuffle.", ["Split by time", "Strip leaking fields"], ["Holdout"], ["Train and holdout sets"]),
  stage("baseline", "03", "Baseline first", "A lag baseline sets the bar.", ["Compute baseline MAE"], ["Lag baseline"], ["Baseline metric"]),
  stage("model", "04", "Fixed blend (not trained)", "Written coefficients stand in for a model in the lab.", ["Apply blend", "Compare to baseline"], ["Fixed blend"], ["Blend metric"]),
  stage("evaluate", "05", "Evaluate with caveats", "Small holdouts make R-squared look decisive.", ["MAE", "R-squared", "Caveats"], ["Metrics"], ["Evaluation note"]),
  stage("ship", "06", "Gate and monitor (proposed)", "A candidate must beat the baseline before shipping.", ["Write gate", "Plan monitoring"], ["Roadmap"], ["Roadmap"], true),
];

const dataStages = [
  stage("question", "01", "Ask the question", "Separate description, prediction, and decision.", ["Write the question"], ["Brief"], ["Question"]),
  stage("quality", "02", "Check data quality", "Find defects before modeling.", ["List findings", "Record decisions"], ["Quality checks"], ["Findings"]),
  stage("clean", "03", "Clean with decisions", "Each drop or fix is a recorded choice.", ["Drop planted defects", "Strip leaking fields"], ["Cleaning decisions"], ["Clean rows"]),
  stage("describe", "04", "Describe and test", "Differences get a method, not a verdict.", ["Summarize", "Permutation test"], ["Permutation test"], ["Summary", "p-method"]),
  stage("model", "05", "Model against a baseline", "OLS must beat the training mean.", ["Fit OLS", "Compare MAE"], ["OLS", "Mean baseline"], ["Model table"]),
  stage("decide", "06", "Decide with limits", "No causal price claim from confounded data.", ["State confounding", "Recommend a test"], ["Report"], ["Decision note"], true),
];

/** Portfolios keyed by engineeringDomains.ts id (POW microsites only). */
export const domainPortfolios: Record<PowDomainId, DomainPortfolio> = {
  fde: {
    domainId: "fde",
    about: {
      eyebrow: "Forward deployed engineering",
      title: "AI systems engineer for ambiguous, fragmented workflows",
      dek: "I work where the problem is unclear and the systems are scattered: investigate, integrate, build with guardrails, and debug until it holds.",
      paragraphs: [
        "The public systems are RevenueRoles, the Revenue Intelligence Engine, GTM-Strato, MedVoice, AIworks leads, and SpiderWeb. Each is labeled live, local, or synthetic, with its limits stated beside it.",
        "RELAY is a customer-operations blueprint. Its first phase is an interactive preview, not a customer deployment.",
      ],
      focus: ["Workflow investigation", "LLM pipelines with deterministic guardrails", "Approval gates and idempotent writes", "Adapters over rip-and-replace", "Failure-mode debugging"],
      philosophy: "Deterministic rules own identity, money, and writes. Models draft. A person approves before anything sticks.",
    },
    toolGroups: [
      group("fde-data", "Languages and data", "What the systems store and query.", [
        tool("Python", "python.org", "shipped", "Scoring engines, FastAPI workers, pytest suites."),
        tool("TypeScript", "typescriptlang.org", "shipped", "This site, RevenueRoles, and product UIs."),
        tool("PostgreSQL", "postgresql.org", "shipped", "Supabase Postgres with RLS on RevenueRoles."),
        tool("Supabase", "supabase.com", "shipped", "Auth, Postgres, and pgvector where used."),
        tool("SQLite", "sqlite.org", "shipped", "GTM-Strato and AIworks leads stores."),
        tool("Redis", "redis.io", "used", "MedVoice and SpiderWeb local stacks."),
        tool("ChromaDB", "trychroma.com", "used", "MailU vector search."),
      ]),
      group("fde-backend", "Backend and integration", "APIs, jobs, and protocols.", [
        tool("FastAPI", "fastapi.tiangolo.com", "shipped", "Classification and API workers."),
        tool("NestJS", "nestjs.com", "used", "MedVoice backend, local only."),
        tool("Inngest", "inngest.com", "shipped", "Scheduled discovery in RevenueRoles."),
        tool("MCP", "modelcontextprotocol.io", "shipped", "Read-only portfolio and docs servers on this site."),
        tool("OpenAPI", "openapis.org", "shipped", "Versioned REST API contract on this site."),
        tool("Pydantic", "pydantic.dev", "shipped", "Structured outputs in GTM-Strato."),
      ]),
      group("fde-llm", "LLM and retrieval", "Where a model helps and where it does not own the result.", [
        tool("NVIDIA Build API", "nvidia.com", "shipped", "Labeled hypotheses in GTM-Strato."),
        tool("OpenAI APIs", "openai.com", "used", "Optional research client in the Revenue Intelligence Engine; deterministic fallback otherwise."),
        tool("Ollama", "ollama.com", "used", "Local model for MailU."),
      ]),
      group("fde-apps", "Operator applications", "Dashboards, queues, and investigation views.", [
        tool("Next.js", "nextjs.org", "shipped", "RevenueRoles apps and the operator console."),
        tool("React", "react.dev", "shipped", "Product and portfolio UIs."),
        tool("Streamlit", "streamlit.io", "shipped", "GTM-Strato local UI."),
        tool("Tailwind CSS", "tailwindcss.com", "shipped", "Design system on this site."),
      ]),
      group("fde-reliability", "Reliability", "How changes are checked.", [
        tool("pytest", "pytest.org", "shipped", "48 tests in GTM-Strato; 40 in the Revenue Intelligence Engine."),
        tool("Vitest", "vitest.dev", "shipped", "34 tests in the Relationship Intelligence Engine."),
        tool("Playwright", "playwright.dev", "shipped", "End-to-end checks on this site."),
        tool("GitHub Actions", "github.com", "shipped", "CI on this site and RevenueRoles."),
        tool("Docker", "docker.com", "used", "Local and worker packaging."),
      ]),
      group("fde-targets", "Customer systems studied", "Targets for adapters; no live writes from public demos.", [
        tool("Apollo", "apollo.io", "used", "GTM-Strato writes Apollo-ready filters."),
        tool("HubSpot", "hubspot.com", "explored", "Sync patterns only."),
        tool("Salesforce", "salesforce.com", "explored", "Reference architecture only."),
        tool("Clay", "clay.com", "explored", "Enrichment table patterns."),
      ]),
    ],
    projects: [
      p("relay", { categoryLabel: "Blueprint" }),
      p("revenueroles", { categoryLabel: "Live product" }),
      p("jobIntelligence"),
      p("rie", { categoryLabel: "Approval-gated pipeline" }),
      p("gtmStrato", { loomId: "gtm-strato", categoryLabel: "Hardened ingestion" }),
      p("medvoice", { categoryLabel: "High-consequence workflow" }),
      p("aiworks", { categoryLabel: "Data contracts" }),
      p("spiderweb", { categoryLabel: "Entity resolution" }),
      p("site", { categoryLabel: "Single source of truth" }),
    ],
    workflow: workflow(
      "fde-workflow",
      "How a forward-deployed engagement runs",
      "An explanatory visualization of how I approach the work. It is not a record of a client engagement and does not claim production deployment.",
      fdeStages,
    ),
    domainCards: [
      card("Ambiguous scoping", "Map the real workflow and separate what code enforces from what a model drafts.", "MedVoice, RELAY", "Repo and blueprint", "/pow/fde/relay", "gtm-stage--business"),
      card("Hardened ingestion", "SSRF and DNS-rebinding guards, cited facts split from hypotheses.", "Python, Pydantic, SQLite", "Local repo", "/work/gtm-strato", "gtm-stage--discovery"),
      card("Approval gates", "Research waits in a queue before export; fallback when the model fails.", "FastAPI, Next.js, pytest", "Synthetic demo", "/work/revenue-intelligence-engine", "gtm-stage--intel"),
      card("Multi-service product", "ATS connectors, async jobs, classification, and a live listing UI.", "Next.js, FastAPI, Inngest", "Live site", "/work/revenueroles", "gtm-stage--agents"),
      card("Legacy-system boundaries", "Adapters, idempotency keys, and human confirmation on ambiguous matches.", "NestJS, PostgreSQL, Redis", "Local repo", "/work/medvoice", "gtm-stage--measure"),
      card("Failure modes", "Nine documented failure modes and an eight-step deployment playbook.", "RELAY", "Interactive blueprint", "/pow/fde/relay", "gtm-stage--outbound"),
    ],
    evidencePath: "/pow/fde#fde-projects-table",
    evidenceLabel: "Projects table and RELAY",
  },

  product: {
    domainId: "product",
    about: {
      eyebrow: "Product management",
      title: "Product thinking that labels what is known",
      dek: "A RevenueRoles case study that keeps the live product, hypotheses, and unmeasured outcomes apart.",
      paragraphs: [
        "The live RevenueRoles homepage supports a set of facts about its pipeline and inventory counts. Everything about user problems is a hypothesis until research is run.",
        "Prioritization inputs are starting estimates for an on-page explorer. They are not user research, and the funnel is synthetic.",
      ],
      focus: ["Problem framing", "Separating facts from hypotheses", "Prioritization with visible assumptions", "PRDs and acceptance tests", "Experiment design before results"],
      philosophy: "A decision is only as good as the evidence it names. Say what is verified, what is a guess, and what is unmeasured.",
    },
    toolGroups: [
      group("pm-build", "Prototype stack", "What product ideas are built with.", [
        tool("Next.js", "nextjs.org", "shipped", "AGENYRA, AyushMushrooms, RevenueRoles apps."),
        tool("React", "react.dev", "shipped", "Product and portfolio UIs."),
        tool("Tailwind CSS", "tailwindcss.com", "shipped", "Design system on this site."),
        tool("Vercel", "vercel.com", "shipped", "Hosted product deploys."),
      ]),
      group("pm-design", "Design and communication", "Drafts and walkthroughs.", [
        tool("Figma", "figma.com", "used", "UI drafts and diagrams."),
        tool("Canva", "canva.com", "used", "Light visual assets."),
        tool("Loom", "loom.com", "used", "Walkthrough slots on this site."),
        tool("LinkedIn", "linkedin.com", "used", "Research and signal scanning."),
      ]),
      group("pm-measure", "Instrumentation", "Documented for this site; no RevenueRoles event data exists.", [
        tool("Vercel Analytics", "vercel.com", "used", "Documented in this site's repository."),
        tool("Google Analytics 4", "analytics.google.com", "used", "Documented in this site's repository; no traffic numbers published."),
      ]),
      group("pm-ai", "AI-assisted building", "How prototypes get built.", [
        tool("Cursor", "cursor.com", "used", "Primary editor."),
        tool("Claude Code", "anthropic.com", "used", "Agentic coding."),
        tool("Codex", "openai.com", "used", "Coding agents and reviews."),
      ]),
    ],
    projects: [
      p("pmCase"),
      p("revenueroles", { categoryLabel: "Live product", description: "The product behind the case study: discover, extract, verify, classify, publish. No user or revenue numbers are published." }),
      p("jobIntelligence"),
      p("agenyra", { categoryLabel: "Early-stage product" }),
      p("openFramework", { categoryLabel: "Concept prototype" }),
      p("medvoice", { categoryLabel: "Workflow design" }),
      p("mushrooms", { categoryLabel: "MVP" }),
    ],
    workflow: workflow(
      "product-workflow",
      "How the case study moves from problem to experiment",
      "An explanatory visualization of the product loop on this page. It is not a record of shipped experiments, and no results are claimed.",
      productStages,
    ),
    domainCards: [
      card("Verified facts", "Homepage claims read on a stated date, kept separate from guesses.", "Live site", "Case study", "/pow/product-management#case-study", "gtm-stage--business"),
      card("Hypotheses", "Plausible problems, explicitly not treated as user research.", "Notes", "Case study", "/pow/product-management#discovery", "gtm-stage--discovery"),
      card("Prioritization", "Adjustable scores with stated limits.", "Scoring explorer", "Interactive page", "/pow/product-management#prioritize", "gtm-stage--intel"),
      card("PRD to acceptance test", "Requirements an engineer can build and verify.", "PRD", "Case study", "/pow/product-management", "gtm-stage--agents"),
      card("Experiment plans", "Metric, guardrails, and decision criteria written first.", "Experiment plan", "Proposed, not run", "/pow/product-management#experiment", "gtm-stage--measure"),
      card("Early products", "Honest stage labels across AGENYRA, MedVoice, and AyushMushrooms.", "Next.js, NestJS", "Product records", "/products", "gtm-stage--outbound"),
    ],
    evidencePath: "/pow/product-management#case-study",
    evidenceLabel: "RevenueRoles case study",
  },

  devops: {
    domainId: "devops",
    about: {
      eyebrow: "DevOps engineering",
      title: "Automate the path from code to reliable production",
      dek: "A local delivery simulation next to a checked read of what my public repositories actually automate.",
      paragraphs: [
        "Repository notes were read on 19 Oct 2026: GitHub Actions on this site and RevenueRoles, SpiderWeb's CI with Postgres and Redis service containers, and Dockerfiles across several repos.",
        "Not claimed: deploy frequency, uptime, or incident history. RevenueRoles' Terraform root declares no resources, and its GitHub environments showed no protection rules.",
      ],
      focus: ["CI workflows and caching", "Container images and health checks", "Release gates and rollback reasoning", "Honest limits on every finding"],
      philosophy: "Build once, promote the same artifact, gate on evidence, and label every simulation as one.",
    },
    toolGroups: [
      group("devops-ci", "CI and runtimes", "Workflows read in public repositories.", [
        tool("GitHub Actions", "github.com", "shipped", "Tests workflow on this site; CI, staging, and production workflows on RevenueRoles."),
        tool("Node.js", "nodejs.org", "shipped", "Node 22 in CI with npm cache."),
        tool("pnpm", "pnpm.io", "used", "Frozen lockfile installs in RevenueRoles and SpiderWeb."),
        tool("uv", "astral.sh", "used", "Python installs in RevenueRoles CI."),
      ]),
      group("devops-gates", "Quality gates", "Checks that can fail a build.", [
        tool("pytest", "pytest.org", "shipped", "Python suites."),
        tool("Vitest", "vitest.dev", "shipped", "Unit tests with coverage."),
        tool("Playwright", "playwright.dev", "shipped", "E2E on this site; report uploaded on failure in SpiderWeb."),
        tool("ruff", "astral.sh", "used", "Python lint in RevenueRoles CI."),
        tool("mypy", "mypy-lang.org", "used", "Python type checks in RevenueRoles CI."),
      ]),
      group("devops-containers", "Containers", "Images and local stacks.", [
        tool("Docker", "docker.com", "used", "Dockerfiles in RevenueRoles, SpiderWeb, and the Revenue Intelligence Engine."),
        tool("Docker Compose", "docker.com", "used", "Local multi-service stacks."),
        tool("Railway", "railway.com", "used", "railway.toml points at the pipeline Dockerfile; dashboard settings not claimed."),
      ]),
      group("devops-hosts", "Hosting and migrations", "Where releases land.", [
        tool("Vercel", "vercel.com", "shipped", "Site and product deploys."),
        tool("Netlify", "netlify.com", "used", "netlify.toml on this site."),
        tool("Supabase CLI", "supabase.com", "used", "Staging migrations in RevenueRoles deploy workflow."),
      ]),
      group("devops-observe", "Health and analytics", "Probes and documented analytics.", [
        tool("Scheduled health workflow", "github.com", "used", "Cron probe of RevenueRoles healthz; run history not read."),
        tool("Vercel Analytics", "vercel.com", "used", "Documented for this site; no traffic numbers published."),
      ]),
      group("devops-iac", "Infrastructure as code", "Explored only.", [
        tool("Terraform", "terraform.io", "explored", "RevenueRoles infra/terraform declares no resources."),
      ]),
    ],
    projects: [
      p("devopsLab"),
      p("site", { categoryLabel: "CI evidence", description: "Tests workflow on push and pull request to main: npm ci, lint, typecheck, unit tests with coverage, build, Playwright. Merging to main deploys. No Dockerfile or Terraform." }),
      p("revenueroles", { categoryLabel: "CI/CD evidence", description: "CI with concurrency, TypeScript and Python jobs, worker Docker build with health curl, staging deploy, manual production deploy, scheduled health probe. Terraform is a stub." }),
      p("rie", { categoryLabel: "Container evidence", description: "Single-stage Dockerfile and Compose present. No GitHub Actions workflow in the repository.", status: "Synthetic demo" }),
      p("spiderweb", { categoryLabel: "CI evidence", description: "CI starts pgvector Postgres and Redis service containers, migrates, typechecks, lints, tests, and builds; multi-stage API Dockerfile with health check. CI does not build the images." }),
    ],
    workflow: workflow(
      "devops-workflow",
      "A release path, explained",
      "An explanatory visualization of a delivery pipeline. The control room is a local simulation, not a record of production operations.",
      devopsStages,
    ),
    domainCards: [
      card("Repository audit", "Workflows and Dockerfiles read in seven public repositories, with absences listed.", "GitHub API", "Verified reads", "/pow/devops-engineer#evidence", "gtm-stage--slate"),
      card("Control room", "Inject a lint, test, advisory, config, or smoke failure and watch the gate.", "Simulator", "Synthetic demo", "/pow/devops-engineer#pipeline", "gtm-stage--discovery"),
      card("Release gates", "Why an audit step ending in a pass-through does not block a release.", "GitHub Actions", "Verified reads", "/pow/devops-engineer#gates", "gtm-stage--business"),
      card("Container notes", "Non-root users, health checks, and tag discipline, per repository.", "Docker", "Verified reads", "/pow/devops-engineer", "gtm-stage--agents"),
      card("Rollback reasoning", "Application rollback is not schema rollback.", "Checklist", "Explanatory", "/pow/devops-engineer#gates", "gtm-stage--measure"),
      card("Stated limits", "No deploy frequency, uptime, or incident narrative is published.", "Notes", "Limits", "/pow/devops-engineer", "gtm-stage--outbound"),
    ],
    evidencePath: "/pow/devops-engineer#evidence",
    evidenceLabel: "Repository findings",
  },

  cloud: {
    domainId: "cloud",
    about: {
      eyebrow: "Cloud engineering",
      title: "Deployment, networking, and cost, with evidence labeled",
      dek: "Verified project setup is kept apart from a local lab that provisions nothing.",
      paragraphs: [
        "Repository files and HTTP checks on 19 Oct 2026 support the case studies. On that date RevenueRoles' health endpoints returned HTTP 200 once; that is one check, not an uptime figure.",
        "The Cloud Operations Lab covers DNS, TLS, containers, IaC, and troubleshooting with example prices and telemetry. It does not touch a cloud account.",
      ],
      focus: ["Managed hosting versus containers", "DNS, TLS, and origin checks", "Migrations and staged delivery", "Troubleshooting with evidence"],
      philosophy: "Pick the simplest shape that fits, write the trade-off, and mark each line verified, observed, or proposed.",
    },
    toolGroups: [
      group("cloud-hosting", "Hosting", "Where the public systems run.", [
        tool("Vercel", "vercel.com", "shipped", "RevenueRoles, Revenue Intelligence Engine, AGENYRA, and this site."),
        tool("Netlify", "netlify.com", "used", "netlify.toml on this site."),
        tool("Railway", "railway.com", "used", "railway.toml for the RevenueRoles pipeline; dashboard not claimed."),
        tool("Supabase", "supabase.com", "shipped", "Managed Postgres for RevenueRoles."),
      ]),
      group("cloud-data", "Data services", "Stores behind the apps.", [
        tool("PostgreSQL", "postgresql.org", "shipped", "Supabase Postgres with RLS and pgvector."),
        tool("Redis", "redis.io", "used", "Local compose stacks."),
        tool("SQLite", "sqlite.org", "shipped", "Demo store in the Revenue Intelligence Engine; cold starts reseed."),
      ]),
      group("cloud-containers", "Containers", "Images and local stacks.", [
        tool("Docker", "docker.com", "used", "Dockerfiles across several repos."),
        tool("Docker Compose", "docker.com", "used", "RevenueRoles runs web, api, pipeline, Postgres, and Redis locally."),
      ]),
      group("cloud-delivery", "Delivery", "Pipelines into hosts.", [
        tool("GitHub Actions", "github.com", "shipped", "CI, staging migrations, manual production run."),
        tool("Supabase CLI", "supabase.com", "used", "Staging migrations with smoke script."),
      ]),
      group("cloud-iac", "Infrastructure as code", "Explored only.", [
        tool("Terraform", "terraform.io", "explored", "A reserved directory in RevenueRoles; no resources declared."),
      ]),
    ],
    projects: [
      p("cloudLab"),
      p("revenueroles", { categoryLabel: "Verified setup", description: "Monorepo with Dockerfiles, CI, staging migrations, a manual production run, and a scheduled health probe. Health endpoints returned HTTP 200 on 19 Oct 2026 (one check)." }),
      p("rie", { categoryLabel: "Hosting evidence", description: "FastAPI and Next.js described in vercel.json; single-stage Dockerfile; both demo hosts returned HTTP 200 on 19 Oct 2026. Same-project status not verified from a dashboard." }),
      p("agenyra", { categoryLabel: "Hosting evidence", description: "vercel.json sets Next.js and region bom1. No workflows or Dockerfile in the tree. Deploy logs not inspected." }),
      p("site", { categoryLabel: "Static hosting", description: "Static files plus serverless routes; host rewrites must not force the SPA fallback over existing HTML and Markdown." }),
    ],
    workflow: workflow(
      "cloud-workflow",
      "From shape to scale, explained",
      "An explanatory visualization of cloud decisions. The lab provisions nothing, and the stages are not a claim of production cloud operations.",
      cloudStages,
    ),
    domainCards: [
      card("Cloud Operations Lab", "Deployment, network, and cost scenarios without an account.", "Local lab", "Synthetic demo", "/pow/cloud-engineer#cloud-operations-lab", "gtm-stage--discovery"),
      card("Verified setup", "Repository lines marked verified, observed, or proposed.", "Repo reads", "Evidence labels", "/pow/cloud-engineer#case-studies", "gtm-stage--business"),
      card("Containers", "Build context, ports, and health paths that fail in practice.", "Docker", "Explanatory", "/pow/cloud-engineer#containers", "gtm-stage--agents"),
      card("Infrastructure as code", "Why an empty Terraform root should not be mistaken for a live stack.", "Terraform", "Explored only", "/pow/cloud-engineer#infrastructure-as-code", "gtm-stage--slate"),
      card("Troubleshooting", "HTTP 500, DNS, TLS, crash loops, queues, and restores, each with a check list.", "Runbook", "Explanatory", "/pow/cloud-engineer", "gtm-stage--measure"),
      card("Decisions", "Managed versus VM, serverless versus containers, one region versus many.", "Decision records", "Explanatory", "/pow/cloud-engineer", "gtm-stage--outbound"),
    ],
    evidencePath: "/pow/cloud-engineer#case-studies",
    evidenceLabel: "Cloud case studies",
  },

  benchmark: {
    domainId: "benchmark",
    about: {
      eyebrow: "AI benchmark engineering",
      title: "Understand why models fail, not only who ranks first",
      dek: "EVALFORGE is a synthetic evaluation demonstration: explicit scoring, failure analysis, and limits. It is not a published benchmark.",
      paragraphs: [
        "Tasks and stored responses are synthetic, and no model was called to produce the page. Rates in the Markdown twin come from the same scorer as the page.",
        "Related public repositories hold coding-evaluation artifacts. Their READMEs say they are archives and tooling, not training pipelines, and no scores from them are published here.",
      ],
      focus: ["Capability-specific task design", "Documented data provenance", "Explicit, testable scoring", "Failure analysis over aggregates"],
      philosophy: "A score without a defined capability and a testable rule is just a mixture.",
    },
    toolGroups: [
      group("bench-harness", "Harness", "How EVALFORGE is built.", [
        tool("TypeScript", "typescriptlang.org", "shipped", "Scorer and aggregate functions."),
        tool("React", "react.dev", "shipped", "Workbench UI."),
        tool("Vitest", "vitest.dev", "shipped", "benchmark.test.ts checks the scoring."),
      ]),
      group("bench-tasks", "Task artifacts", "Evaluation material in public repos.", [
        tool("Python", "python.org", "used", "Reference completions and tests in OpenAI-RLHF."),
        tool("unittest", "python.org", "used", "Assertions in OpenAI-RLHF tasks."),
        tool("Docker", "docker.com", "used", "Containerized tasks in RLHF-tasks."),
      ]),
      group("bench-models", "Model access", "Providers and local runners used elsewhere.", [
        tool("NVIDIA Build API", "nvidia.com", "shipped", "Hypothesis generation in GTM-Strato."),
        tool("OpenAI APIs", "openai.com", "used", "Optional research client in the Revenue Intelligence Engine."),
        tool("Ollama", "ollama.com", "used", "Local model in MailU."),
      ]),
      group("bench-delivery", "Delivery", "Shipping the workbench.", [
        tool("GitHub Actions", "github.com", "shipped", "CI on this site."),
        tool("Playwright", "playwright.dev", "shipped", "Page-level checks."),
        tool("Vercel", "vercel.com", "shipped", "Hosting."),
      ]),
    ],
    projects: [
      p("evalforge"),
      p("rlhf", { categoryLabel: "Evaluation artifacts" }),
      p("rlhfTasks"),
      p("rie", { categoryLabel: "Deterministic rubric", description: "A written 100-point rubric over synthetic rows. A scoring example, not a model benchmark." }),
      p("gtmStrato", { categoryLabel: "Rubric scoring", loomId: undefined, description: "Deterministic 100-point rubric for segments with LLM hypotheses kept apart from cited facts. 48 pytest tests." }),
    ],
    workflow: workflow(
      "benchmark-workflow",
      "How an evaluation is built",
      "An explanatory visualization of benchmark design. It reflects EVALFORGE's synthetic demonstration, not a published benchmark or measured model scores.",
      benchStages,
    ),
    domainCards: [
      card("Task specification", "One capability per task family with a testable pass rule.", "Spec", "Synthetic demo", "/pow/ai-benchmark", "gtm-stage--intel"),
      card("Scoring rules", "Exact match, unit-test cases, and rubric rows.", "TypeScript scorer", "Synthetic demo", "/pow/ai-benchmark#scoring", "gtm-stage--business"),
      card("Results with limits", "Demonstration rates from stored responses, never model scores.", "Vitest", "Synthetic demo", "/pow/ai-benchmark#results", "gtm-stage--measure"),
      card("Preference pairs", "A/B cases with a written rubric.", "Rubric", "Synthetic demo", "/pow/ai-benchmark#playground", "gtm-stage--agents"),
      card("Reliability", "Ambiguous items rejected; fixtures audited.", "Fixture audit", "Synthetic demo", "/pow/ai-benchmark#reliability", "gtm-stage--slate"),
      card("Prior artifacts", "OpenAI-RLHF and RLHF-tasks repositories, with their own limits.", "Python, Docker", "Public repos", "/ai-engineering/data", "gtm-stage--discovery"),
    ],
    evidencePath: "/ai-engineering/data",
    evidenceLabel: "AI evidence dossier",
  },

  agents: {
    domainId: "agents",
    about: {
      eyebrow: "Agentic AI engineering",
      title: "Agents that do the work and prove what they did",
      dek: "ORBIT is a deterministic agent-control simulation. It is not a model call and not a deployed agent platform.",
      paragraphs: [
        "Plans are scripted so control flow can be inspected: typed tools, application-owned permissions, an approval gate before a write, and a verifier that reads the row back.",
        "Other public work shows the same habits without being agents: a hypotheses-versus-facts split, approval queues, per-field verification state, and this site's read-only MCP and A2A interfaces.",
      ],
      focus: ["Closed tool registries", "Permissions outside the prompt", "Human approval before writes", "Result verification", "Traceability"],
      philosophy: "A sentence that says a task was created is not completion. Completion is a row the store can read back.",
    },
    toolGroups: [
      group("agents-dev", "Agent development environments", "Where agents and code meet.", [
        tool("Claude Code", "anthropic.com", "used", "Day-to-day agentic coding."),
        tool("Codex", "openai.com", "used", "Coding agents and reviews."),
        tool("Cursor", "cursor.com", "used", "Primary editor."),
        tool("Hermes Agent", "hermesagent.com", "explored", "CLI, plugins, and MCP study."),
        tool("OpenClaw", "openclaw.ai", "explored", "Agent gateway with MCP and tool policy."),
      ]),
      group("agents-protocols", "Protocols and interfaces", "What an agent can call on this site.", [
        tool("MCP", "modelcontextprotocol.io", "shipped", "Portfolio and docs servers over Streamable HTTP."),
        tool("OpenAPI", "openapis.org", "shipped", "REST contract for the same records."),
        tool("A2A", "a2a-protocol.org", "shipped", "message/send runs lexical search; no streaming or writes."),
        tool("TypeScript", "typescriptlang.org", "shipped", "ORBIT controller and tool contracts."),
      ]),
      group("agents-automation", "Workflow automation", "Glue between systems.", [
        tool("n8n", "n8n.io", "used", "Orchestration experiments; no public project yet."),
        tool("Make", "make.com", "used", "Scenario automation."),
        tool("Zapier", "zapier.com", "used", "Lightweight glue."),
      ]),
      group("agents-llm", "Model access", "Providers and local runners used in other projects.", [
        tool("NVIDIA Build API", "nvidia.com", "shipped", "Labeled hypotheses in GTM-Strato."),
        tool("OpenAI APIs", "openai.com", "used", "Optional research client in the Revenue Intelligence Engine."),
        tool("Ollama", "ollama.com", "used", "Local RAG chat in MailU."),
      ]),
    ],
    projects: [
      p("orbit"),
      p("site", { title: "This site's agent interfaces", categoryLabel: "Agent surface", href: "/developers", description: "Markdown twins, lexical search, a read-only MCP server, a docs MCP server, and an A2A endpoint over the public records. A surface an agent can call, not an agent that acts." }),
      p("rie", { categoryLabel: "Approval gate", description: "Research waits in an approval queue before export; deterministic fallback when no model is available. Synthetic data only." }),
      p("gtmStrato", { categoryLabel: "Facts versus hypotheses", loomId: undefined }),
      p("rel", { categoryLabel: "Verification state", description: "Every important field carries source, URL, timestamp, confidence, and a five-state verification status." }),
      p("mailu", { categoryLabel: "Local RAG" }),
    ],
    workflow: workflow(
      "agents-workflow",
      "A bounded agent loop, explained",
      "An explanatory visualization of the control loop ORBIT simulates. It is scripted and does not call a model; it is not a deployed agent platform.",
      agentStages,
    ),
    domainCards: [
      card("Typed tools", "Eight tool contracts with side-effect classes; unknown names rejected.", "Tool registry", "Synthetic demo", "/pow/agentic-ai#tools", "gtm-stage--outbound"),
      card("Approval", "A consequential write waits for a person; approval is not the write.", "Approval manager", "Synthetic demo", "/pow/agentic-ai#approval", "gtm-stage--business"),
      card("Architecture", "Fourteen components; the controller owns every transition.", "Controller", "Synthetic demo", "/pow/agentic-ai#architecture", "gtm-stage--intel"),
      card("Verification", "A task counts only when the store contains the row.", "verify_task_created", "Synthetic demo", "/pow/agentic-ai#workbench", "gtm-stage--measure"),
      card("Agent-facing site", "MCP, A2A, and OpenAPI over the same public records.", "MCP, A2A", "Live site", "/developers", "gtm-stage--agents"),
      card("Related work", "Pipelines with approval gates; adaptive-rag is not claimed.", "Notes", "Honest limits", "/ai-engineering/agents", "gtm-stage--discovery"),
    ],
    evidencePath: "/ai-engineering/agents",
    evidenceLabel: "Agents dossier",
  },

  revops: {
    domainId: "revops",
    about: {
      eyebrow: "Revenue operations engineering",
      title: "Engineer the system behind the revenue",
      dek: "REVFLOW is a synthetic revenue-operations workbench. It is not a live CRM and not a shipped product.",
      paragraphs: [
        "The workbench walks ingestion, canonical models, identity resolution, enrichment proposals, scoring, routing, simulated CRM writes, and failure handling on fictional prospects.",
        "The Revenue Intelligence Engine is the repository-backed case study: a deterministic rubric, approval states, and no Clay, Apollo, or CRM adapter.",
      ],
      focus: ["Normalization and dedupe", "Identity resolution", "Provenance on enriched values", "Explainable routing", "Gated CRM writes"],
      philosophy: "A silent default is a bug. Every merge, route, and write should show which rule fired.",
    },
    toolGroups: [
      group("revops-pipeline", "Pipeline engineering", "What the data paths are written in.", [
        tool("Python", "python.org", "shipped", "Scoring and workflows."),
        tool("FastAPI", "fastapi.tiangolo.com", "shipped", "Pipeline API."),
        tool("SQLAlchemy", "sqlalchemy.org", "shipped", "Persistence in the Revenue Intelligence Engine."),
        tool("pytest", "pytest.org", "shipped", "40 tests in the Revenue Intelligence Engine."),
      ]),
      group("revops-console", "Operator console", "Review and approval surfaces.", [
        tool("Next.js", "nextjs.org", "shipped", "GTM console."),
        tool("TypeScript", "typescriptlang.org", "shipped", "Console and REVFLOW workbench."),
      ]),
      group("revops-stores", "Stores", "Where run data lives.", [
        tool("PostgreSQL", "postgresql.org", "shipped", "RevenueRoles and optional engine store."),
        tool("SQLite", "sqlite.org", "shipped", "AIworks leads and demo store."),
        tool("PGlite", "pglite.dev", "used", "Relationship Intelligence Engine."),
      ]),
      group("revops-gtm", "GTM systems", "Sources and targets studied or used.", [
        tool("Apollo", "apollo.io", "used", "Filters written by GTM-Strato."),
        tool("Clay", "clay.com", "explored", "Table enrichment patterns."),
        tool("HubSpot", "hubspot.com", "explored", "CRM sync patterns; no live writes."),
        tool("Salesforce", "salesforce.com", "explored", "Reference architecture."),
      ]),
      group("revops-auto", "Automation and data movement", "Glue and ELT references.", [
        tool("n8n", "n8n.io", "used", "Orchestration experiments."),
        tool("Make", "make.com", "used", "Scenario automation."),
        tool("Zapier", "zapier.com", "used", "Lightweight glue."),
        tool("Hightouch", "hightouch.com", "explored", "Reverse ETL reference."),
        tool("Fivetran", "fivetran.com", "explored", "Managed ELT reference."),
      ]),
    ],
    projects: [
      p("revflow"),
      p("revenueroles", { categoryLabel: "Live product" }),
      p("jobIntelligence"),
      p("rie", { categoryLabel: "Case study", description: "The repository-backed RevOps pipeline: first-wins dedupe, mock enrichment, signal classifier, fixed rubric, and approval states. No CRM adapter and no outbound." }),
      p("aiworks", { categoryLabel: "Data quality gate" }),
      p("gtmStrato", { loomId: undefined, categoryLabel: "Segment scoring" }),
      p("rel", { categoryLabel: "Provenance" }),
    ],
    workflow: workflow(
      "revops-workflow",
      "A revenue data path, explained",
      "An explanatory visualization of RevOps stages as REVFLOW demonstrates them on synthetic data. It is not a live CRM integration or a production claim.",
      revopsStages,
    ),
    domainCards: [
      card("Workbench", "Synthetic prospects through normalize, dedupe, enrich, score, route, and write.", "REVFLOW", "Synthetic demo", "/pow/revops-engineering#workbench", "gtm-stage--business"),
      card("Scoring", "A fixed rubric with a breakdown; the model does not own the score.", "100-point rubric", "Synthetic demo", "/pow/revops-engineering#scoring", "gtm-stage--intel"),
      card("Case study", "Revenue Intelligence Engine, with what is complete and what is missing.", "Python, Next.js", "Repo and demo", "/pow/revops-engineering#case-study", "gtm-stage--discovery"),
      card("Architecture", "Components with inputs, outputs, and failure behavior.", "Contracts", "Synthetic demo", "/pow/revops-engineering#architecture", "gtm-stage--agents"),
      card("Lead qualification", "Source URLs required on every mandatory field.", "Python CLI, SQLite", "Local repo", "/work/aiworks-leads", "gtm-stage--measure"),
      card("GTM dossier", "RevOps evidence in the GTM dossier.", "Notes", "Dossier", "/gtm-revops", "gtm-stage--outbound"),
    ],
    evidencePath: "/gtm-revops",
    evidenceLabel: "GTM and RevOps dossier",
  },

  research: {
    domainId: "research",
    about: {
      eyebrow: "AI research engineering",
      title: "A question, a baseline, and labeled evidence",
      dek: "The Harbor Meter experiment is prepared: fictional rows, recomputed metrics, and explicit limits. It is not a model run or a publication.",
      paragraphs: [
        "Scores are recomputed from the stored rows. Twelve fictional rows cannot support a confidence interval, a p-value, or a claim that retrieval helps in general.",
        "I cite the RAG and InstructGPT papers as background, with my own notes kept separate from the papers' findings. I have not reproduced either.",
      ],
      focus: ["Experiment design", "Evidence labels on rows", "Failure categories", "Reading papers without overclaiming"],
      philosophy: "Write the question and the baseline first, and keep the paper's findings apart from your own.",
    },
    toolGroups: [
      group("research-lab", "Prepared experiment", "How the notebook is built.", [
        tool("TypeScript", "typescriptlang.org", "shipped", "aiResearchEval scoring over stored rows."),
        tool("React", "react.dev", "shipped", "Research notebook UI."),
        tool("Vitest", "vitest.dev", "shipped", "Tests on the scoring functions."),
      ]),
      group("research-retrieval", "Retrieval stores", "Used in other projects.", [
        tool("ChromaDB", "trychroma.com", "used", "MailU semantic search."),
        tool("pgvector", "github.com", "used", "Postgres extension in RevenueRoles and SpiderWeb CI."),
        tool("Ollama", "ollama.com", "used", "Local model for MailU."),
      ]),
      group("research-papers", "Literature", "Background reading.", [
        tool("arXiv", "arxiv.org", "explored", "RAG and InstructGPT abstracts, with notes kept separate."),
      ]),
      group("research-artifacts", "Preference and evaluation artifacts", "Public repositories.", [
        tool("Python", "python.org", "used", "OpenAI-RLHF tasks."),
        tool("unittest", "python.org", "used", "Assertions in OpenAI-RLHF."),
      ]),
    ],
    projects: [
      p("harbor"),
      p("rlhf", { href: "/pow/ai-research-engineering", categoryLabel: "Preference artifacts" }),
      p("mailu", { categoryLabel: "Local retrieval", description: "Semantic search and RAG chat over your own mail on a local model. No retrieval-quality numbers are published." }),
      p("rie", { categoryLabel: "Deterministic score", description: "Useful as an example of a reproducible score and a run id. A systems demo, not a scientific result about models." }),
    ],
    workflow: workflow(
      "research-workflow",
      "How the experiment is structured",
      "An explanatory visualization of the Harbor Meter protocol on synthetic rows. It is not a model run, a result, or a publication.",
      researchStages,
    ),
    domainCards: [
      card("Philosophy", "Questions before methods; claims sized to evidence.", "Notes", "Explanatory", "/pow/ai-research-engineering#philosophy", "gtm-stage--measure"),
      card("Workbench", "Compare two conditions over twelve fictional rows.", "TypeScript scorer", "Synthetic demo", "/pow/ai-research-engineering#workbench", "gtm-stage--intel"),
      card("Paper notes", "RAG and InstructGPT, with the paper's findings kept apart from mine.", "arXiv", "Citations", "/pow/ai-research-engineering", "gtm-stage--discovery"),
      card("Inspected repositories", "OpenAI-RLHF, RLHF-tasks, and others, each with limits.", "GitHub", "Public repos", "/pow/ai-research-engineering", "gtm-stage--agents"),
      card("Demonstration limits", "What the experiment cannot establish.", "Notes", "Limits", "/pow/ai-research-engineering", "gtm-stage--slate"),
      card("RAG dossier", "Retrieval topic page.", "Dossier", "Dossier", "/ai-engineering/rag", "gtm-stage--business"),
    ],
    evidencePath: "/ai-engineering/rag",
    evidenceLabel: "RAG dossier",
  },

  founding: {
    domainId: "founding",
    about: {
      eyebrow: "Founding engineer",
      title: "Zero-to-one engineering with the scope kept honest",
      dek: "Case studies restate what product records, READMEs, and live URLs support. BUILDLOG is a synthetic sketch with a fictional team.",
      paragraphs: [
        "The shipped record is RevenueRoles (live), the Revenue Intelligence Engine (synthetic demo), AGENYRA (waitlist site), The Open Framework (prototype), MedVoice (local), and this site.",
        "Each case study lists what is verified and what remains unfinished. RevenueRoles' saved jobs, applications, and notifications are not built.",
      ],
      focus: ["First-version scope", "One deployable shape", "Contracts and tests on the rule", "Release checklists", "Feedback triage"],
      philosophy: "Build the critical path, keep the architecture as simple as the problem, and say what is unfinished.",
    },
    toolGroups: [
      group("founding-web", "Web", "Front ends and styling.", [
        tool("Next.js", "nextjs.org", "shipped", "RevenueRoles, AGENYRA, AyushMushrooms."),
        tool("React", "react.dev", "shipped", "Product and portfolio UIs."),
        tool("Vite", "vite.dev", "shipped", "This site and The Open Framework."),
        tool("TypeScript", "typescriptlang.org", "shipped", "Primary typed language."),
        tool("Tailwind CSS", "tailwindcss.com", "shipped", "Design system."),
      ]),
      group("founding-backend", "Backend", "Services and jobs.", [
        tool("FastAPI", "fastapi.tiangolo.com", "shipped", "Classification worker and engine API."),
        tool("Inngest", "inngest.com", "shipped", "Scheduled discovery in RevenueRoles."),
        tool("NestJS", "nestjs.com", "used", "MedVoice, local only."),
        tool("Python", "python.org", "shipped", "Scoring and workers."),
      ]),
      group("founding-data", "Data", "Stores.", [
        tool("PostgreSQL", "postgresql.org", "shipped", "Supabase Postgres with RLS and pgvector."),
        tool("Supabase", "supabase.com", "shipped", "Auth and Postgres."),
        tool("SQLite", "sqlite.org", "shipped", "Local and demo stores."),
        tool("Redis", "redis.io", "used", "MedVoice and SpiderWeb."),
      ]),
      group("founding-ship", "Shipping", "Delivery and checks.", [
        tool("Vercel", "vercel.com", "shipped", "Hosted product deploys."),
        tool("Netlify", "netlify.com", "used", "netlify.toml on this site."),
        tool("GitHub Actions", "github.com", "shipped", "CI."),
        tool("Docker", "docker.com", "used", "Local packaging."),
        tool("Playwright", "playwright.dev", "shipped", "E2E checks."),
      ]),
      group("founding-ai", "AI-assisted building", "How code gets written.", [
        tool("Cursor", "cursor.com", "used", "Primary editor."),
        tool("Claude Code", "anthropic.com", "used", "Agentic coding."),
        tool("Codex", "openai.com", "used", "Coding agents and reviews."),
      ]),
    ],
    projects: [
      p("buildlog"),
      p("revenueroles", { categoryLabel: "Case study", description: "Monorepo with web, API, Inngest discovery, and a Python worker. Verified: live homepage and connector fixtures. Unfinished: signed-in paths not all verified, saved jobs and notifications not built." }),
      p("jobIntelligence"),
      p("rie", { categoryLabel: "Case study" }),
      p("agenyra", { categoryLabel: "Case study" }),
      p("openFramework", { categoryLabel: "Case study" }),
      p("medvoice", { categoryLabel: "Case study" }),
      p("mushrooms", { categoryLabel: "MVP" }),
      p("site", { categoryLabel: "Platform" }),
    ],
    workflow: workflow(
      "founding-workflow",
      "A zero-to-one path, explained",
      "An explanatory visualization of how a first version moves from problem to release, using BUILDLOG's fictional product. It is not a record of a startup engagement.",
      foundingStages,
    ),
    domainCards: [
      card("BUILDLOG", "Scope, architecture, critical path, and release checklist on a fictional product.", "TypeScript", "Synthetic demo", "/pow/founding-engineer#buildlog", "gtm-stage--agents"),
      card("Live product", "RevenueRoles with verified and unfinished lines.", "Next.js, FastAPI", "Live site", "/pow/founding-engineer#case-studies", "gtm-stage--business"),
      card("Decision records", "Monolith versus services, build versus buy, AI versus rules.", "Records", "From the code or illustrative", "/pow/founding-engineer", "gtm-stage--intel"),
      card("Release checklist", "Auth, migrations, secrets, smoke tests, rollback.", "Checklist", "Explanatory", "/pow/founding-engineer", "gtm-stage--measure"),
      card("Feedback loop", "Tie notes to a finished or failed workflow.", "Notes", "Synthetic demo", "/pow/founding-engineer", "gtm-stage--discovery"),
      card("Stack views", "Verified shapes of RevenueRoles, the engine, and this site.", "Layer maps", "Verified shapes", "/pow/founding-engineer#stack-heading", "gtm-stage--outbound"),
    ],
    evidencePath: "/pow/founding-engineer#case-studies",
    evidenceLabel: "Founding case studies",
  },

  ml: {
    domainId: "ml",
    about: {
      eyebrow: "Machine learning engineering",
      title: "ML systems that work beyond the notebook",
      dek: "A browser lab for a synthetic demand lifecycle, plus an honest read of what the public repositories contain. No model is trained on the page.",
      paragraphs: [
        "The lab validates a synthetic table, holds out the future, and compares a lag baseline to a fixed blend. The blend's coefficients are written in the page, not fit.",
        "A search of the public GitHub account found no retail price-optimization repository, and the stock repository is a GRU notebook with no claimed result. Neither is presented as production ML.",
      ],
      focus: ["Data validation", "Time-ordered holdouts", "Baselines before models", "Evaluation caveats", "Proposed monitoring"],
      philosophy: "A candidate must beat the baseline before it ships, and any claim must name its data.",
    },
    toolGroups: [
      group("ml-model", "Modeling", "What exists in public code.", [
        tool("Python", "python.org", "shipped", "Scoring engines and notebooks."),
        tool("PyTorch", "pytorch.org", "used", "GRU in the stock analysis notebook."),
        tool("Jupyter", "jupyter.org", "used", "Stock analysis notebook."),
      ]),
      group("ml-local", "Local inference and retrieval", "In MailU.", [
        tool("Ollama", "ollama.com", "used", "Local model for categorization and chat."),
        tool("ChromaDB", "trychroma.com", "used", "Vector store for semantic search."),
      ]),
      group("ml-lab", "Lifecycle lab", "How the simulation is built.", [
        tool("TypeScript", "typescriptlang.org", "shipped", "Dataset, split, and metrics in src/lib/mlEngineer."),
        tool("React", "react.dev", "shipped", "Lab UI."),
        tool("Vitest", "vitest.dev", "shipped", "Tests on the metrics."),
      ]),
      group("ml-stores", "Data stores", "Where data lives in other projects.", [
        tool("SQLite", "sqlite.org", "shipped", "Local stores."),
        tool("PostgreSQL", "postgresql.org", "shipped", "Supabase Postgres with pgvector."),
      ]),
    ],
    projects: [
      p("mlLab"),
      p("stock"),
      p("mailu", { categoryLabel: "Local inference", description: "Zero-shot categorization, semantic search, and RAG chat on a local model. No quality metrics published." }),
      p("rlhf", { href: "/pow/ml-engineer", categoryLabel: "Evaluation artifacts" }),
    ],
    workflow: workflow(
      "ml-workflow",
      "A model lifecycle, explained",
      "An explanatory visualization of the lifecycle lab on synthetic data. No model is trained, and nothing here is a deployed system.",
      mlStages,
    ),
    domainCards: [
      card("Lifecycle lab", "Validate, split by time, baseline, blend, and evaluate.", "TypeScript", "Synthetic demo", "/pow/ml-engineer", "gtm-stage--measure"),
      card("Data contract", "Failed rows reported and kept out of the clean set.", "Validation", "Synthetic demo", "/pow/ml-engineer", "gtm-stage--discovery"),
      card("Holdout discipline", "The future is the test set.", "Time split", "Synthetic demo", "/pow/ml-engineer", "gtm-stage--intel"),
      card("Case-study audit", "Retail and stock projects checked against public code.", "GitHub", "Not found or limited", "/pow/ml-engineer", "gtm-stage--slate"),
      card("Local models", "MailU runs categorization and chat locally.", "Ollama, ChromaDB", "Local repo", "/projects#mailu", "gtm-stage--agents"),
      card("Roadmap", "Proposed stages, labeled as not built.", "Roadmap", "Proposed", "/pow/ml-engineer", "gtm-stage--outbound"),
    ],
    evidencePath: "/pow/ml-engineer",
    evidenceLabel: "ML Lifecycle Lab",
  },

  data: {
    domainId: "data",
    about: {
      eyebrow: "AI data scientist",
      title: "Analysis that separates description, prediction, and decision",
      dek: "Insight Lab is a synthetic retail analysis plus a checked account of analytical repositories. It is not a retailer's data and not a production model.",
      paragraphs: [
        "The lab surfaces planted data defects, records cleaning decisions, runs a permutation test on promotion lift, compares OLS to a mean baseline, and shows what leakage does to R-squared.",
        "Repository notes attribute any notebook or README figure to its file and say it was not re-run. No retail price-optimization project was found in the public account.",
      ],
      focus: ["Data-quality findings", "Recorded cleaning decisions", "Baselines and leakage", "Confounding", "Deterministic scoring"],
      philosophy: "No causal claim from confounded data, and no number without its method.",
    },
    toolGroups: [
      group("data-analysis", "Analysis", "Languages used for analysis.", [
        tool("Python", "python.org", "shipped", "Scoring pipelines and notebooks."),
        tool("TypeScript", "typescriptlang.org", "shipped", "Insight Lab statistics in src/lib/dataScience."),
        tool("SQL", "postgresql.org", "used", "Relational queries across projects."),
      ]),
      group("data-notebooks", "Notebooks and models", "In public repositories.", [
        tool("Jupyter", "jupyter.org", "used", "Stock analysis notebook."),
        tool("PyTorch", "pytorch.org", "used", "GRU in the stock notebook; no result claimed."),
      ]),
      group("data-stores", "Stores", "Where data is kept.", [
        tool("SQLite", "sqlite.org", "shipped", "AIworks leads and GTM-Strato."),
        tool("PostgreSQL", "postgresql.org", "shipped", "Supabase Postgres."),
        tool("PGlite", "pglite.dev", "used", "Relationship Intelligence Engine."),
      ]),
      group("data-checks", "Checks", "Tests around the numbers.", [
        tool("pytest", "pytest.org", "shipped", "Python suites."),
        tool("Vitest", "vitest.dev", "shipped", "Tests on Insight Lab functions."),
        tool("Playwright", "playwright.dev", "shipped", "Page checks."),
      ]),
    ],
    projects: [
      p("insight"),
      p("stock"),
      p("amex"),
      p("rie", { categoryLabel: "Deterministic score", description: "Fixed 100-point rubric over 42 fictional companies. Not a trained model and not a dataset claim." }),
      p("aiworks", { categoryLabel: "Data contract" }),
      p("rlhf", { href: "/pow/ai-data-scientist", categoryLabel: "Evaluation archive" }),
    ],
    workflow: workflow(
      "data-workflow",
      "An analysis path, explained",
      "An explanatory visualization of how Insight Lab runs a synthetic analysis. It is not a retailer's data or a production model.",
      dataStages,
    ),
    domainCards: [
      card("Insight Lab", "Quality, cleaning, a permutation test, and models on synthetic rows.", "TypeScript", "Synthetic demo", "/pow/ai-data-scientist", "gtm-stage--intel"),
      card("Leakage demo", "A leaked-copy model looks great and means nothing.", "OLS, R-squared", "Synthetic demo", "/pow/ai-data-scientist", "gtm-stage--measure"),
      card("Stock notebook", "GRU on chronological windows; no result claimed.", "PyTorch", "Local repo", "/pow/ai-data-scientist", "gtm-stage--agents"),
      card("Amex score", "A deterministic revenue-minus-cost score with config-held coefficients.", "Python", "Local repo", "/pow/ai-data-scientist", "gtm-stage--business"),
      card("Data contracts", "Source URLs required and run folders immutable.", "SQLite", "Local repo", "/work/aiworks-leads", "gtm-stage--discovery"),
      card("Not found", "No retail price-optimization project in the public account.", "GitHub", "Limits", "/pow/ai-data-scientist", "gtm-stage--slate"),
    ],
    evidencePath: "/pow/ai-data-scientist",
    evidenceLabel: "Insight Lab and repositories",
  },
};

/** Look up a portfolio by engineeringDomains.ts id; undefined for gtm, ai-engineering, or unknown ids. */
export function getDomainPortfolio(domainId: string): DomainPortfolio | undefined {
  return Object.prototype.hasOwnProperty.call(domainPortfolios, domainId)
    ? domainPortfolios[domainId as PowDomainId]
    : undefined;
}

/* ------------------------------------------------------------------- markdown */

const STATUS_LABEL: Record<GtmToolItem["status"], string> = {
  shipped: "shipped",
  used: "used",
  explored: "explored only",
};

/** Markdown for the about section. */
function aboutMarkdown(portfolio: DomainPortfolio): string {
  const { about } = portfolio;
  return [
    `## ${about.title}`,
    "",
    `*${about.eyebrow}*`,
    "",
    about.dek,
    "",
    ...about.paragraphs.flatMap((paragraph) => [paragraph, ""]),
    "### Focus",
    "",
    ...about.focus.map((item) => `- ${item}`),
    "",
    `**Philosophy:** ${about.philosophy}`,
  ].join("\n");
}

/** Markdown for the skills and tools section. */
function skillsMarkdown(portfolio: DomainPortfolio): string {
  return [
    "## Skills and tools",
    "",
    "Status is shipped (in a public system), used (in a project or workflow), or explored only.",
    "",
    ...portfolio.toolGroups.flatMap((g) => [
      `### ${g.title}`,
      "",
      g.description,
      "",
      ...g.items.map((item) => `- ${item.name} (${STATUS_LABEL[item.status]}): ${item.note}`),
      "",
    ]),
  ].join("\n").trimEnd();
}

/** Markdown for the projects section. */
function projectsMarkdown(portfolio: DomainPortfolio): string {
  return [
    "## Projects",
    "",
    ...portfolio.projects.flatMap((project) => {
      const links = [
        `[Page](${project.href})`,
        project.githubUrl ? `[GitHub](${project.githubUrl})` : "",
        project.demoUrl ? `[Demo](${project.demoUrl})` : "",
      ].filter(Boolean);
      const media = [
        project.imageSrc ? `Image: ${project.imageSrc}` : "",
        ...(project.gallerySrcs ?? []).map((src) => `Image: ${src}`),
        project.loomId && getLoomSlot(project.loomId)?.url
          ? `Walkthrough: ${getLoomSlot(project.loomId)?.url}`
          : "",
      ].filter(Boolean);
      return [
        `### ${project.title}`,
        "",
        `${project.categoryLabel} · ${project.status}`,
        "",
        `Problem: ${project.problem}`,
        "",
        project.description,
        "",
        `Technologies: ${project.technologies.join(", ")}`,
        "",
        links.join(" · "),
        "",
        ...media.flatMap((line) => [line, ""]),
      ];
    }),
  ].join("\n").trimEnd();
}

/** Markdown twin body for one section of a domain portfolio. */
export function renderDomainPortfolioMarkdown(
  kind: "about" | "skills" | "projects",
  portfolio: DomainPortfolio,
): string {
  if (kind === "about") return aboutMarkdown(portfolio);
  if (kind === "skills") return skillsMarkdown(portfolio);
  return projectsMarkdown(portfolio);
}
