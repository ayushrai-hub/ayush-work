/**
 * AI Engineering hiring homepage, about, and skills content.
 *
 * Facts stay tied to domains.ts (dossier at /ai-engineering/data), experience.ts,
 * products/projects, and POW pages. No invented metrics, employers, or demos.
 *
 * Connects to:
 * - AiEngineeringHomePage, AiEngineeringAboutPage, AiEngineeringSkillsPage
 * - Markdown twins in buildPages(); search index entries
 */
import { getDomainByPath } from "./domains";
import { experience } from "./experience";
import { person } from "./person";

/** One metric tile on the AI engineering homepage. */
export interface AiEngStat {
  value: string;
  label: string;
  context: string;
}

/** Domain card on the homepage. */
export interface AiEngDomainCard {
  title: string;
  summary: string;
  tools: string;
  evidenceLabel: string;
  href: string;
}

/** Featured project card for the homepage showcase. */
export interface AiEngProjectCard {
  number: string;
  title: string;
  problem: string;
  approach: string;
  technologies: string[];
  outcomes: string;
  href: string;
  githubUrl?: string;
  liveUrl?: string;
  /** Optional `homeGtm.loomSlots` id — fills the Evidence column with Loom media. */
  loomId?: string;
  powHref?: string;
}

/** Skill row for /ai-engineering/skills. */
export interface AiEngSkillRow {
  skill: string;
  category: string;
  tools: string;
  application: string;
  evidence: string;
  depth: "used" | "shipped" | "contract" | "explored" | "local";
}

const dataDossier = getDomainByPath("/ai-engineering/data");

/** Stats from the AI engineering data dossier (verified). */
export const aiEngStats: readonly AiEngStat[] =
  dataDossier?.stats.map((s) => ({
    value: s.value,
    label: s.label,
    context: s.context,
  })) ?? [];

/** Homepage identity copy. */
export const aiEngineeringHome = {
  path: "/ai-engineering",
  eyebrow: "AI Engineer · LLM Systems · Agents · Evaluation",
  title: person.name,
  roleLine: "AI Engineer | LLM Systems | AI Agents | Evaluation Engineering",
  headline:
    "I build reliable AI systems that turn model capabilities into working software.",
  dek: "From LLM evaluation and agent orchestration to retrieval systems, structured extraction, and production-oriented AI applications, I focus on engineering systems that can be tested, verified, and trusted.",
  supporting:
    "The model proposes. Deterministic software and human gates decide what is allowed to stick. Contract evaluation work and public repositories stay labeled for what they are.",
  philosophyTitle: "The model proposes. Deterministic software decides what is allowed to stick.",
  philosophyPoints: [
    "LLMs generate candidate outputs, not unquestioned truth.",
    "Deterministic code handles critical decisions: scores, tax, merges, and writes.",
    "Structured schemas validate data before it moves downstream.",
    "Automated tests verify behavior; failure modes stay visible.",
    "Human approval controls sensitive state changes and exports.",
    "Logs and audit trails establish what happened.",
  ],
  finalCta: "Building reliable AI systems. Open to engineering opportunities.",
} as const;

/** Primary destinations in the AI Engineering microsite header. */
export const aiEngineeringNav = [
  { to: "/ai-engineering", label: "Home" },
  { to: "/ai-engineering/about", label: "Ayush Rai" },
  { to: "/ai-engineering/skills", label: "Skills & Tools" },
  { to: "/ai-engineering/data", label: "Data & Projects" },
] as const;

/**
 * Utility links in the AI Engineering header (resume PDF, contact, main site).
 * Resume uses person.resumeUrl; others are in-app routes on the GTM site.
 */
export const aiEngineeringUtilityNav = [
  { kind: "resume" as const, label: "Resume" },
  { kind: "route" as const, to: "/contact", label: "Contact" },
  { kind: "route" as const, to: "/", label: "GTM Engineering" },
] as const;

/** Core domain cards (evidence-backed hrefs only). */
export const aiEngDomainCards: readonly AiEngDomainCard[] = [
  {
    title: "LLM Engineering & Evaluation",
    summary:
      "Rubric-based scoring, unit-test and exact-match checks, and failure taxonomy for model outputs that must be right, not just fluent.",
    tools: "Python, pytest, unittest, multi-criterion rubrics, EVALFORGE",
    evidenceLabel: "EVALFORGE + FoCDoT / Outlier",
    href: "/ai-engineering/llm-evaluation",
  },
  {
    title: "AI Agents & Agentic Systems",
    summary:
      "Typed tools, controller-owned state, human approval, and read-back verification. Live read-only MCP on this site; ORBIT as a deterministic lab.",
    tools: "MCP, Streamable HTTP, Zod, ORBIT controller",
    evidenceLabel: "ORBIT + dual MCP servers",
    href: "/ai-engineering/agents",
  },
  {
    title: "RAG & Retrieval Engineering",
    summary:
      "Controlled retrieval experiments, local Gmail RAG, and vector search patterns with honest failure analysis.",
    tools: "ChromaDB, pgvector, Ollama, Harbor Meter",
    evidenceLabel: "Harbor Meter + MailU",
    href: "/ai-engineering/rag",
  },
  {
    title: "Machine Learning & Deep Learning",
    summary:
      "Synthetic lifecycle lab for demand forecasting gates, plus evaluation discipline carried from contract work.",
    tools: "PyTorch, Pandas, NumPy, ML Lifecycle Lab",
    evidenceLabel: "ML Lifecycle Lab",
    href: "/pow/ml-engineer",
  },
  {
    title: "RLHF & Preference Engineering",
    summary:
      "Pairwise preference judgment, tie adjudication, and rubric-guided human feedback from contract evaluation and public task archives.",
    tools: "Preference panels, OpenAI-RLHF & RLHF-tasks archives",
    evidenceLabel: "RLHF dossier",
    href: "/ai-engineering/rlhf",
  },
  {
    title: "AI Product Engineering",
    summary:
      "Full-stack products where speech or LLMs propose and deterministic services own money, tax, scoring, and state.",
    tools: "NestJS, Next.js, FastAPI, Deepgram adapter",
    evidenceLabel: "MedVoice + LLM systems",
    href: "/ai-engineering/llm-systems",
  },
  {
    title: "AI Research & Experimentation",
    summary:
      "Prepared retrieval A/B comparisons and research notebooks that recompute in-browser without claiming a live model run.",
    tools: "Harbor Meter, exact match, schema validity, recall",
    evidenceLabel: "Harbor Meter research lab",
    href: "/pow/ai-research-engineering",
  },
  {
    title: "Backend Engineering & AI Infrastructure",
    summary:
      "APIs, Postgres, serverless MCP, and test suites that keep AI-shaped products auditable.",
    tools: "FastAPI, NestJS, PostgreSQL, Supabase, Vercel",
    evidenceLabel: "Software engineering dossier",
    href: "/software-engineering",
  },
] as const;

/** Selected projects for the homepage (verified links only). */
export const aiEngProjects: readonly AiEngProjectCard[] = [
  {
    number: "01",
    title: "EVALFORGE — AI Evaluation & Benchmarking",
    problem: "Fluent model answers still fail under real checks. Teams need reproducible scoring, not vibes.",
    approach:
      "Scores synthetic coding and reasoning tasks with unit tests, exact match, rubric criteria, Wilson intervals, and paired sign tests — recomputed in the browser without a live model call.",
    technologies: ["TypeScript", "Vitest", "Rubric scoring", "Wilson intervals"],
    outcomes: "8 accepted tasks + 1 planted schema rejection across three stored profiles. Not a published FoCDoT/Outlier harness.",
    href: "/pow/ai-benchmark",
    powHref: "/pow/ai-benchmark",
  },
  {
    number: "02",
    title: "ORBIT — Agent Controller Suite",
    problem: "Open-ended agents blur permission boundaries and hide failed tool writes.",
    approach:
      "Typed tools with Zod contracts, controller-owned state transitions, human approval gates, read-back verification, and scripted failure modes. modelCalls stays 0.",
    technologies: ["TypeScript", "Zod", "State machine", "Vitest"],
    outcomes: "8 typed tools, 4 task plans, 8 deterministic failure scenarios. Personal demonstration, not a production orchestrator.",
    href: "/pow/agentic-ai",
    powHref: "/pow/agentic-ai",
  },
  {
    number: "03",
    title: "GTM-Strato — AI-Powered ICP Finder",
    problem: "LLM prospecting blends website facts with invented pricing and unexplained scores.",
    approach:
      "SSRF-hardened page fetch, NVIDIA Build extraction, fact-vs-hypothesis tags, and a 5-component deterministic Python fit score into SQLite filters.",
    technologies: ["Python", "Streamlit", "Pydantic", "pytest", "SQLite"],
    outcomes: "48 passing pytest tests; pricing forced to Not found when tokens are absent; 0 LLM-invented scores.",
    href: "/work/gtm-strato",
    githubUrl: "https://github.com/ayushrai-hub/GTM-Strato",
    loomId: "gtm-strato",
  },
  {
    number: "04",
    title: "Revenue Intelligence Engine",
    problem: "Autonomous GTM research needs an explicit boundary between scoring, synthesis, and export.",
    approach:
      "Deterministic 100-point rubric, temperature-0 research with fallback, signal detection, and human approval before CRM export.",
    technologies: ["FastAPI", "SQLAlchemy", "Next.js", "pytest"],
    outcomes: "42 synthetic accounts; 40 pytest tests; live console for the control plane. Synthetic enrichment by default.",
    href: "/work/revenue-intelligence-engine",
    githubUrl: "https://github.com/ayushrai-hub/REVENUE-INTELLIGENCE-ENGINE",
    liveUrl: "https://cashmaker-two.vercel.app",
  },
  {
    number: "05",
    title: "MedVoice — AI Voice-to-Invoice System",
    problem: "Spoken pharma order lines plus look-alike SKUs make unconstrained AI billing dangerous.",
    approach:
      "Speech proposes catalog matches; human confirms ambiguous aliases; integer-paise GST and invoice state stay deterministic.",
    technologies: ["NestJS", "Next.js", "TypeScript", "Deepgram adapter"],
    outcomes: "Local phase-2 loop from mock speech to confirmed GST draft. No unverified live demo URL.",
    href: "/products/medvoice",
    githubUrl: "https://github.com/ayushrai-hub/MedVoiceERP",
  },
  {
    number: "06",
    title: "Harbor Meter — Retrieval Evaluation",
    problem: "Teams ship RAG before measuring whether retrieval helps or hurts exact answers.",
    approach:
      "Controlled A/B of baseline completion vs fixed-bundle retrieval on prepared maintenance examples; exact match, schema validity, recall.",
    technologies: ["TypeScript", "Exact match", "Schema validation"],
    outcomes: "Baseline 6/9 exact vs retrieval 3/9 on the fixture (helps 2, hurts 5). Prepared rows, not a live model run.",
    href: "/pow/ai-research-engineering",
    powHref: "/pow/ai-research-engineering",
  },
] as const;

/** Additional project pointers (compact). */
export const aiEngMoreProjects = [
  { title: "AGENYRA", href: "/products/agenyra", note: "Structured product stage vocabulary + waitlist" },
  { title: "MailU", href: "/work/mailu", note: "Local Gmail RAG on ChromaDB + Ollama" },
  { title: "ML Lifecycle Lab", href: "/pow/ml-engineer", note: "Synthetic demand lifecycle gates" },
  { title: "Insight Lab", href: "/pow/ai-data-scientist", note: "Synthetic Northline Goods panel" },
] as const;

/** POW lab cards. */
export const aiEngPowLabs = [
  { title: "EVALFORGE Benchmark Lab", href: "/pow/ai-benchmark", blurb: "Coding & reasoning scoring without a live model call." },
  { title: "ORBIT Agent Controller", href: "/pow/agentic-ai", blurb: "Typed tools, approval gates, failure recovery." },
  { title: "Harbor Meter Research Lab", href: "/pow/ai-research-engineering", blurb: "Controlled retrieval A/B on prepared rows." },
  { title: "ML Lifecycle Lab", href: "/pow/ml-engineer", blurb: "Synthetic demand forecasting lifecycle." },
  { title: "Insight Lab Data Science", href: "/pow/ai-data-scientist", blurb: "Synthetic retail analytics panel." },
] as const;

/** Experience entries for the AI engineering homepage timeline. */
export const aiEngExperience = experience.filter((role) =>
  ["focdot-sde-ai", "outlier-genai"].includes(role.slug),
);

/** Skills table rows (honest depth labels). */
export const aiEngSkills: readonly AiEngSkillRow[] = [
  { skill: "Python", category: "Programming & Software Engineering", tools: "pytest, unittest, FastAPI, SQLAlchemy", application: "Scoring engines, extractors, eval harnesses, API workers", evidence: "GTM-Strato, RIE, RevenueRoles", depth: "shipped" },
  { skill: "TypeScript / JavaScript", category: "Programming & Software Engineering", tools: "Vitest, Next.js, NestJS, React", application: "Product UIs, POW labs, this site, MedVoice admin", evidence: "ayush-work, MedVoice, EVALFORGE/ORBIT", depth: "shipped" },
  { skill: "SQL & PostgreSQL", category: "Programming & Software Engineering", tools: "Supabase, pgvector, SQLite", application: "Product stores, vector schemas, local workbench DBs", evidence: "RevenueRoles, GTM-Strato SQLite", depth: "shipped" },
  { skill: "REST APIs", category: "Programming & Software Engineering", tools: "FastAPI, NestJS, serverless adapters", application: "Public portfolio API, product backends", evidence: "/developers, RIE, MedVoice", depth: "shipped" },
  { skill: "PyTorch / NumPy / Pandas", category: "Machine Learning & Data Science", tools: "PyTorch, NumPy, Pandas", application: "ML lifecycle lab metrics and data prep patterns", evidence: "/pow/ml-engineer", depth: "explored" },
  { skill: "Model evaluation", category: "Machine Learning & Data Science", tools: "Exact match, rubrics, Wilson intervals", application: "EVALFORGE scoring; contract evaluation workflows", evidence: "/pow/ai-benchmark, FoCDoT, Outlier", depth: "contract" },
  { skill: "LLM evaluation & rubrics", category: "LLM Engineering", tools: "Multi-criterion rubrics, AST/unit checks", application: "Grade coding and STEM outputs against criteria", evidence: "/ai-engineering/llm-evaluation", depth: "contract" },
  { skill: "Prompt & structured outputs", category: "LLM Engineering", tools: "Pydantic, JSON schema, temperature-0 prompts", application: "Grounded extraction and research briefs", evidence: "GTM-Strato, RIE", depth: "shipped" },
  { skill: "Preference / RLHF-shaped feedback", category: "LLM Engineering", tools: "Pairwise preference, tie adjudication", application: "Contract preference workflows; public task archives", evidence: "/ai-engineering/rlhf", depth: "contract" },
  { skill: "MCP & tool orchestration", category: "AI Agents & Automation", tools: "Streamable HTTP MCP, Zod tools", application: "Live read-only portfolio/docs MCP; ORBIT tool contracts", evidence: "/api/mcp, /pow/agentic-ai", depth: "shipped" },
  { skill: "Human-in-the-loop workflows", category: "AI Agents & Automation", tools: "Approval queues, state machines", application: "Export gates, invoice confirmation, ORBIT approvals", evidence: "RIE, MedVoice, ORBIT", depth: "shipped" },
  { skill: "Retrieval & RAG", category: "Retrieval & RAG", tools: "ChromaDB, pgvector, Ollama", application: "MailU local RAG; RevenueRoles vectors; Harbor Meter A/B", evidence: "/ai-engineering/rag", depth: "local" },
  { skill: "Embeddings & vector search", category: "Retrieval & RAG", tools: "pgvector, ChromaDB", application: "Schema and local retrieval experiments", evidence: "RevenueRoles, MailU", depth: "used" },
  { skill: "FastAPI", category: "Backend & Infrastructure", tools: "FastAPI, SQLAlchemy", application: "RIE backend and classification-style workers", evidence: "RIE repo", depth: "shipped" },
  { skill: "NestJS / Next.js", category: "Backend & Infrastructure", tools: "NestJS, Next.js, TypeScript", application: "MedVoice monorepo and product UIs", evidence: "MedVoiceERP", depth: "shipped" },
  { skill: "Supabase / Vercel", category: "Backend & Infrastructure", tools: "Supabase, Vercel, Netlify", application: "Auth/Postgres hosting and site deploys", evidence: "RevenueRoles, this site", depth: "shipped" },
  { skill: "pytest / Vitest", category: "Testing & Quality Engineering", tools: "pytest, Vitest, unittest", application: "427+ automated tests across referenced AI/GTM repos", evidence: "GTM-Strato 48, RIE 40, RevenueRoles 339", depth: "shipped" },
  { skill: "Schema validation & failure analysis", category: "Testing & Quality Engineering", tools: "Zod, Pydantic, planted defect fixtures", application: "Reject bad tool payloads; Harbor Meter planted defects", evidence: "ORBIT, Harbor Meter", depth: "shipped" },
] as const;

/** About-page narrative blocks. */
export const aiEngineeringAbout = {
  path: "/ai-engineering/about",
  title: "About · AI engineering",
  dek: "Who I am as an AI engineer — background, evaluation work, systems I build, and how I decide what a model is allowed to change.",
  intro: [
    `I'm ${person.name}. I work at the boundary between language models and software that has to be correct: evaluation rubrics, grounded extraction, scoring engines, agent tool control, and AI-shaped products with human gates.`,
    "My paid experience includes SDE / AI Engineer work at FoCDoT Technologies and contract AI evaluation through Outlier. Public repositories and interactive labs on this site show how I turn those habits into systems other people can inspect.",
  ],
  journey: [
    {
      heading: "Software foundation",
      body: "B.Tech in Computer Science (LNCTS, Bhopal). Full-stack and backend work taught me schemas, tests, and deployable services before I specialized in AI-shaped systems.",
    },
    {
      heading: "Evaluation as the job",
      body: "At FoCDoT I reviewed model outputs against criteria and analyzed coding and STEM tasks where fluency is not enough. Through Outlier I continue contract evaluation for frontier-lab programs — dataset quality, prompting, and debugging outputs that break under a real check. The labs are not the employer, and I do not publish private harness dumps or agreement statistics.",
    },
    {
      heading: "Systems around the model",
      body: "I build wrappers that keep models useful without letting them own money, merges, or CRM writes: GTM-Strato's fact-vs-hypothesis grounding, the Revenue Intelligence Engine's deterministic rubric and approval queue, MedVoice's constrained catalog matching, and this site's read-only MCP servers.",
    },
    {
      heading: "What I'm interested in next",
      body: "Roles where evaluation engineering, agent tool governance, retrieval quality, and AI product backends matter — Applied AI, LLM systems, agent platforms, and teams that treat tests and human gates as first-class.",
    },
  ],
} as const;

/** Depth labels for the skills table. */
export const aiEngSkillDepthLabels: Record<AiEngSkillRow["depth"], string> = {
  shipped: "In public code",
  used: "Used in practice",
  contract: "Contract / evaluation work",
  explored: "Explored / lab",
  local: "Local / repo",
};
