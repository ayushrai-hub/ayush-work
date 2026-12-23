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
import { experience } from "../portfolio/experience";
import type { GtmToolGroup, GtmWorkflowStage } from "./homeGtm";
import { person } from "../core/person";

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
  /** Shared stage tone class (`.gtm-stage--*`) for visual parity with GTM. */
  tone?: string;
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
  { to: "/ai-engineering/about", label: "About" },
  { to: "/ai-engineering/experience", label: "Experience" },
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
    tone: "gtm-stage--intel",
  },
  {
    title: "AI Agents & Agentic Systems",
    summary:
      "Typed tools, controller-owned state, human approval, and read-back verification. Live read-only MCP on this site; ORBIT as a deterministic lab.",
    tools: "MCP, Streamable HTTP, Zod, ORBIT controller",
    evidenceLabel: "ORBIT + dual MCP servers",
    href: "/ai-engineering/agents",
    tone: "gtm-stage--outbound",
  },
  {
    title: "RAG & Retrieval Engineering",
    summary:
      "Controlled retrieval experiments, local Gmail RAG, and vector search patterns with honest failure analysis.",
    tools: "ChromaDB, pgvector, Ollama, Harbor Meter",
    evidenceLabel: "Harbor Meter + MailU",
    href: "/ai-engineering/rag",
    tone: "gtm-stage--discovery",
  },
  {
    title: "Machine Learning & Deep Learning",
    summary:
      "Synthetic lifecycle lab for demand forecasting gates, plus evaluation discipline carried from contract work.",
    tools: "PyTorch, Pandas, NumPy, ML Lifecycle Lab",
    evidenceLabel: "ML Lifecycle Lab",
    href: "/pow/ml-engineer",
    tone: "gtm-stage--measure",
  },
  {
    title: "RLHF & Preference Engineering",
    summary:
      "Pairwise preference judgment, tie adjudication, and rubric-guided human feedback from contract evaluation and public task archives.",
    tools: "Preference panels, OpenAI-RLHF & RLHF-tasks archives",
    evidenceLabel: "RLHF dossier",
    href: "/ai-engineering/rlhf",
    tone: "gtm-stage--agents",
  },
  {
    title: "AI Product Engineering",
    summary:
      "Full-stack products where speech or LLMs propose and deterministic services own money, tax, scoring, and state.",
    tools: "NestJS, Next.js, FastAPI, Deepgram adapter",
    evidenceLabel: "MedVoice + LLM systems",
    href: "/ai-engineering/llm-systems",
    tone: "gtm-stage--business",
  },
  {
    title: "AI Research & Experimentation",
    summary:
      "Prepared retrieval A/B comparisons and research notebooks that recompute in-browser without claiming a live model run.",
    tools: "Harbor Meter, exact match, schema validity, recall",
    evidenceLabel: "Harbor Meter research lab",
    href: "/pow/ai-research-engineering",
    tone: "gtm-stage--discovery",
  },
  {
    title: "Backend Engineering & AI Infrastructure",
    summary:
      "APIs, Postgres, serverless MCP, and test suites that keep AI-shaped products auditable.",
    tools: "FastAPI, NestJS, PostgreSQL, Supabase, Vercel",
    evidenceLabel: "Software engineering dossier",
    href: "/software-engineering",
    tone: "gtm-stage--slate",
  },
] as const;

/**
 * Interactive “How an AI system works end to end” stages.
 * Same shape as homeGtm.workflow so the shared stage CSS applies.
 */
export const aiEngWorkflow: readonly GtmWorkflowStage[] = [
  {
    id: "ingest",
    number: "01",
    title: "Data ingestion",
    summary:
      "Collect and sanitize inputs from documents, websites, APIs, and speech before anything reaches a model.",
    activities: [
      "Fetch public pages with SSRF guards (GTM-Strato)",
      "Accept speech or text order lines (MedVoice)",
      "Load prepared evaluation fixtures (EVALFORGE, Harbor Meter)",
      "Normalize fields into typed schemas",
    ],
    tools: ["Python", "Pydantic", "Deepgram adapter", "HTTP fetch"],
    outputs: ["Delimited page text", "Candidate utterances", "Typed request payloads"],
  },
  {
    id: "retrieve",
    number: "02",
    title: "Retrieval & context",
    summary:
      "Retrieve relevant passages or catalog matches and assemble grounded context for the next step.",
    activities: [
      "Vector search over local corpora (MailU, pgvector)",
      "Fixed-bundle retrieval A/B (Harbor Meter)",
      "Alias-aware catalog matching (MedVoice)",
      "Separate website facts from hypotheses (GTM-Strato)",
    ],
    tools: ["ChromaDB", "pgvector", "Ollama", "SQL"],
    outputs: ["Retrieved chunks", "Candidate SKUs", "Fact vs hypothesis tags"],
  },
  {
    id: "generate",
    number: "03",
    title: "Model reasoning & generation",
    summary:
      "LLMs propose structured fields, research briefs, or tool plans — never final scores, tax, or writes.",
    activities: [
      "NVIDIA Build extraction into structured fields",
      "Temperature-0 research briefs with deterministic fallback (RIE)",
      "Scripted ORBIT plans (no live modelCalls in the lab)",
      "Generate candidate invoices or scores for later checks",
    ],
    tools: ["NVIDIA Build API", "OpenAI-compatible APIs", "Zod / Pydantic"],
    outputs: ["Candidate JSON", "Draft research notes", "Proposed tool calls"],
  },
  {
    id: "evaluate",
    number: "04",
    title: "Evaluation & validation",
    summary:
      "Schemas, unit tests, rubrics, and exact-match checks decide what is allowed to proceed.",
    activities: [
      "Exact-match and rubric scoring (EVALFORGE)",
      "Deterministic 100-point fit scores (GTM-Strato, RIE)",
      "Integer-paise GST calculation (MedVoice)",
      "Planted-defect exclusion and failure taxonomy",
    ],
    tools: ["pytest", "unittest", "Vitest", "Pydantic", "Zod"],
    outputs: ["Pass/fail results", "Scored accounts", "Validated drafts", "Regression evidence"],
  },
  {
    id: "orchestrate",
    number: "05",
    title: "Agent orchestration & human approval",
    summary:
      "Controllers own state transitions; sensitive mutations wait for a person.",
    activities: [
      "Typed tool contracts and authority flags (ORBIT)",
      "Approval queues before CRM or invoice export",
      "Read-back verification after writes",
      "Read-only MCP servers on this site",
    ],
    tools: ["MCP", "LangGraph (study)", "NestJS / FastAPI queues", "ORBIT controller"],
    outputs: ["Approved exports", "Verified tool results", "Audit trail entries"],
    approvalGate: true,
  },
  {
    id: "monitor",
    number: "06",
    title: "Monitoring & iteration",
    summary:
      "Measure quality, inspect failures, and improve the harness without inventing production claims.",
    activities: [
      "Wilson intervals and paired comparisons (EVALFORGE)",
      "Retrieval help/hurt analysis (Harbor Meter)",
      "427+ automated tests across referenced repos",
      "Document limitations on the data dossier",
    ],
    tools: ["Vitest", "pytest", "Logs / fixtures", "POW labs"],
    outputs: ["Eval reports", "Failure notes", "Regression suites", "Public limitations"],
  },
] as const;

/** AI Engineering Skills & Tools directory (GTM ToolCatalog card shape). */
export const aiEngToolGroups: readonly GtmToolGroup[] = [
  {
    id: "programming",
    title: "Programming & Software Engineering",
    description: "Languages and frameworks behind scoring engines, APIs, and product UIs.",
    items: [
      { name: "Python", domain: "python.org", status: "shipped", note: "Scoring engines, extractors, FastAPI workers, pytest suites." },
      { name: "JavaScript", domain: "javascript.com", status: "shipped", note: "Client apps, extensions, and product scripts." },
      { name: "TypeScript", domain: "typescriptlang.org", status: "shipped", note: "This site, POW labs, MedVoice admin, RevenueRoles." },
      { name: "SQL", domain: "postgresql.org", status: "shipped", note: "Product stores, filters, and local workbench queries." },
      { name: "FastAPI", domain: "fastapi.tiangolo.com", status: "shipped", note: "RIE backend and classification-style API workers." },
      { name: "NestJS", domain: "nestjs.com", status: "shipped", note: "MedVoice modular monolith and invoice state machine." },
      { name: "Next.js", domain: "nextjs.org", status: "shipped", note: "Product consoles and waitlist UIs." },
      { name: "React", domain: "react.dev", status: "shipped", note: "Portfolio and product interfaces." },
    ],
  },
  {
    id: "llm-eval",
    title: "LLM Engineering & Evaluation",
    description: "How model outputs get checked before they are trusted.",
    items: [
      { name: "PyTorch", domain: "pytorch.org", status: "explored", note: "ML lifecycle lab patterns and deep-learning study." },
      { name: "Hugging Face", domain: "huggingface.co", status: "explored", note: "Model cards and evaluation references; not a production trainer claim." },
      { name: "pytest", domain: "docs.pytest.org", status: "shipped", note: "48 GTM-Strato + 40 RIE tests; grounding and scoring suites." },
      { name: "unittest", domain: "docs.python.org", status: "used", note: "Contract evaluation and coding-task checks." },
      { name: "Pydantic", domain: "pydantic.dev", status: "shipped", note: "Structured extraction and schema enforcement." },
      { name: "EVALFORGE", domain: "ayushrai.site", status: "shipped", note: "Browser lab for rubric, exact-match, and Wilson scoring." },
    ],
  },
  {
    id: "agents",
    title: "AI Agents & Orchestration",
    description: "Tool permissions, state machines, and human gates.",
    items: [
      { name: "LangGraph", domain: "langchain.com", status: "explored", note: "Studying stateful multi-step agent graphs." },
      { name: "MCP", domain: "modelcontextprotocol.io", status: "shipped", note: "Live read-only portfolio and docs MCP on this site." },
      { name: "Zod", domain: "zod.dev", status: "shipped", note: "ORBIT tool contracts and payload validation." },
      { name: "ORBIT", domain: "ayushrai.site", status: "shipped", note: "Deterministic agent controller lab with approval gates." },
    ],
  },
  {
    id: "retrieval",
    title: "Retrieval & RAG",
    description: "Embeddings, vector stores, and retrieval evaluation.",
    items: [
      { name: "ChromaDB", domain: "trychroma.com", status: "used", note: "Local MailU Gmail RAG experiments." },
      { name: "pgvector", domain: "github.com", status: "shipped", note: "Vector columns in Supabase-backed products." },
      { name: "Ollama", domain: "ollama.com", status: "used", note: "Local embeddings and generation for MailU." },
      { name: "Harbor Meter", domain: "ayushrai.site", status: "shipped", note: "Prepared retrieval A/B with exact match and recall." },
    ],
  },
  {
    id: "data-ml",
    title: "Data Science & Machine Learning",
    description: "Data prep, experimentation, and synthetic lifecycle labs.",
    items: [
      { name: "NumPy", domain: "numpy.org", status: "explored", note: "Numeric work in ML and data-science labs." },
      { name: "Pandas", domain: "pandas.pydata.org", status: "explored", note: "Tabular prep in ML Lifecycle and Insight Lab." },
      { name: "PyTorch", domain: "pytorch.org", status: "explored", note: "Deep-learning study; labs stay labeled as simulations." },
    ],
  },
  {
    id: "backend",
    title: "Backend & Infrastructure",
    description: "Stores, hosting, and deploy surfaces for AI-shaped products.",
    items: [
      { name: "PostgreSQL", domain: "postgresql.org", status: "shipped", note: "Primary store with RLS where applicable." },
      { name: "Supabase", domain: "supabase.com", status: "shipped", note: "Auth, Postgres, and pgvector hosting." },
      { name: "SQLAlchemy", domain: "sqlalchemy.org", status: "shipped", note: "RIE ORM and persistence layer." },
      { name: "Vercel", domain: "vercel.com", status: "shipped", note: "Product and site deploys." },
      { name: "REST APIs", domain: "openapis.org", status: "shipped", note: "Public portfolio API and product backends." },
    ],
  },
  {
    id: "testing",
    title: "Testing & Quality Engineering",
    description: "Automated checks that keep AI systems auditable.",
    items: [
      { name: "pytest", domain: "docs.pytest.org", status: "shipped", note: "Grounding, scoring, and security suites in Python repos." },
      { name: "Vitest", domain: "vitest.dev", status: "shipped", note: "POW labs and this site’s unit coverage." },
      { name: "unittest", domain: "docs.python.org", status: "used", note: "Contract evaluation task checks." },
      { name: "Zod", domain: "zod.dev", status: "shipped", note: "Reject malformed tool payloads before handlers run." },
    ],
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

/** Experience entries for the AI engineering homepage / about timelines. */
export const aiEngExperience = experience.filter((role) =>
  ["caudal-snorkel", "wootzapp-benchmark", "outlier-genai", "focdot-sde-ai"].includes(
    role.slug,
  ),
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
    "My paid experience spans AI engineering at FoCDoT, Generative AI / evaluation contracts at Outlier, benchmark and RL infrastructure at WootzApp, and AI Evaluation Engineer & Senior Reviewer work on Caudal AI / Snorkel projects. Public repositories and interactive labs on this site show how I turn those habits into systems other people can inspect. Full role detail: /ai-engineering/experience.",
  ],
  journey: [
    {
      heading: "Software foundation",
      body: "B.Tech in Computer Science (LNCTS, Bhopal). Full-stack and backend work taught me schemas, tests, and deployable services before I specialized in AI-shaped systems.",
    },
    {
      heading: "Evaluation as the job",
      body: "At FoCDoT I owned LLM evaluation, RLHF data, and quality workflows alongside product AI work. At Outlier I delivered thousands of LLM training and evaluation tasks with senior review. At WootzApp I built browser-based RL benchmarking. On Caudal / Snorkel projects I serve as AI Evaluation Engineer and senior reviewer. Frontier labs and Snorkel are not presented as direct employers. I do not publish private harness dumps or agreement statistics.",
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
