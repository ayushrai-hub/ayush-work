/**
 * Centralized registry and structured content for the 13 Personal Knowledge Universes under POW.
 *
 * Purpose: power a scalable personal intellectual ecosystem ("Other Universes" under POW)
 * from one typed data source rather than 13 hardcoded page components. Adding a new universe,
 * research note, experiment, deep dive, or reading-list item requires editing only data here.
 *
 * Epistemic discipline: every universe and entry carries an explicit posture badge
 * (`experience`, `project`, `research`, `learning`, `opinion`, `hypothesis`, `future`) so
 * real work, active learning, and open speculation stay visibly separated. Professional
 * experience cites only verified roles in `src/content/experience.ts` and user-supplied facts.
 *
 * Connects to:
 * - `src/components/site/SiteHeader.tsx` (POW -> "Other Universes" categorized dropdown)
 * - `src/pages/PowIndexPage.tsx` (lists Other Universes below existing POW role pages)
 * - `src/pages/KnowledgeUniversePage.tsx` (single reusable template for all 13 universes)
 * - `src/App.tsx`, `src/lib/publicRoutes.ts`, `src/content/searchIndex.ts`, `src/lib/agent/markdown.ts`
 */

/** Category grouping used in the "Other Universes" navigation dropdown and index. */
export type UniverseCategoryId =
  | "ai-systems"
  | "product-design"
  | "policy-strategy"
  | "emerging-tech";

/** Metadata for one navigation category. */
export interface UniverseCategory {
  id: UniverseCategoryId;
  label: string;
  description: string;
}

/** Explicit epistemic label distinguishing experience from learning, research, and hypotheses. */
export type EpistemicTag =
  | "experience"
  | "project"
  | "research"
  | "learning"
  | "opinion"
  | "hypothesis"
  | "future";

/** Subtle visual tone matching existing editorial band classes (`domainSurfaces.ts`). */
export type UniverseTone =
  | "discovery"
  | "intel"
  | "agents"
  | "outbound"
  | "business"
  | "measure"
  | "slate";

/** Icon key resolved to a Lucide icon in UI components. */
export type UniverseIconKey =
  | "check-circle"
  | "cpu"
  | "network"
  | "layers"
  | "server"
  | "code"
  | "palette"
  | "shield"
  | "landmark"
  | "briefcase"
  | "rocket"
  | "blocks"
  | "globe";

/** One organized topic group inside a universe's Core Topics section. */
export interface UniverseTopicGroup {
  id: string;
  title: string;
  summary: string;
  topics: readonly string[];
}

/** One stage in a universe's architecture or mental-model diagram. */
export interface UniverseDiagramStage {
  id: string;
  step: string;
  title: string;
  detail: string;
  mechanisms: readonly string[];
}

/** One structured note, journal entry, or opinion piece inside a universe. */
export interface UniverseNoteEntry {
  slug: string;
  title: string;
  summary: string;
  epistemic: EpistemicTag;
  tags: readonly string[];
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  body: readonly string[];
}

/** One project, experiment, or technical breakdown tied to a universe. */
export interface UniverseProjectEntry {
  id: string;
  title: string;
  summary: string;
  epistemic: EpistemicTag;
  status: string;
  tags: readonly string[];
  href?: string;
  externalUrl?: string;
}

/** One deep dive entry (long-form technical or strategic breakdown). */
export interface UniverseDeepDive {
  slug: string;
  title: string;
  summary: string;
  epistemic: EpistemicTag;
  tags: readonly string[];
  updatedAt: string;
  readingMinutes: number;
  href?: string;
  takeaways: readonly string[];
}

/** One curated reading-list resource (book, paper, spec, or documentation). */
export interface UniverseResource {
  title: string;
  authorOrOrg: string;
  kind: "Paper" | "Book" | "Documentation" | "Framework" | "Spec" | "Essay";
  note: string;
  url?: string;
}

/** Grounded professional experience item (used where verified career evidence exists). */
export interface UniverseExperienceHighlight {
  role: string;
  organization: string;
  period: string;
  scope: string;
  bullets: readonly string[];
}

/** Complete definition of one Personal Knowledge Universe. */
export interface KnowledgeUniverse {
  /** Numbered index ("01" .. "13"). */
  number: string;
  /** URL slug under `/pow/:slug` (with `/pov/:slug` redirect). */
  slug: string;
  /** Canonical path `/pow/<slug>`. */
  path: string;
  /** Full universe title. */
  title: string;
  /** Compact nav label. */
  short: string;
  /** Category for the "Other Universes" dropdown. */
  category: UniverseCategoryId;
  /** Lucide icon identifier. */
  icon: UniverseIconKey;
  /** Editorial surface tone. */
  tone: UniverseTone;
  /** Honest top-level posture badge. */
  postureLabel: string;
  /** Epistemic classification of the universe overall. */
  posture: EpistemicTag;
  /** One-line description for menus, SEO, and cards. */
  tagline: string;
  /** Last content update ISO date. */
  updatedAt: string;
  /** 1. Introduction: what this universe explores and why it matters. */
  introduction: readonly string[];
  /** Explicit honesty note framing what this page is and is not. */
  honestyNote: string;
  /** 2. My Perspective: current understanding, viewpoints, and open questions. */
  perspective: {
    summary: string;
    points: readonly {
      label: string;
      epistemic: EpistemicTag;
      body: string;
    }[];
  };
  /** Optional verified professional experience & contributions section. */
  experienceHighlights?: readonly UniverseExperienceHighlight[];
  /** Optional domain-specific methodology / evaluation types section. */
  methodologyBlocks?: readonly {
    title: string;
    detail: string;
  }[];
  /** 3. Core Topics: organized subdomains. */
  coreTopics: readonly UniverseTopicGroup[];
  /** Optional architecture or lifecycle diagram. */
  diagram?: {
    title: string;
    caption: string;
    stages: readonly UniverseDiagramStage[];
  };
  /** 4. Research & Notes (scalable collection). */
  researchNotes: readonly UniverseNoteEntry[];
  /** 5. Projects & Experiments (real work or honest planned experiments). */
  projectsAndExperiments: readonly UniverseProjectEntry[];
  /** 6. Deep Dives (long-form technical or strategic breakdowns). */
  deepDives: readonly UniverseDeepDive[];
  /** 7. Reading List (books, papers, docs, specs). */
  readingList: readonly UniverseResource[];
  /** 8. Currently Exploring. */
  currentlyExploring: readonly string[];
  /** 9. Future Directions. */
  futureDirections: readonly string[];
  /** Related universe slugs and internal paths for ecosystem navigation. */
  relatedSlugs: readonly string[];
  /** Optional links to existing POW/site routes connected to this universe. */
  relatedSiteLinks?: readonly { label: string; to: string; note: string }[];
}

/** Human-readable labels for epistemic badges. */
export const EPISTEMIC_LABELS: Record<EpistemicTag, string> = {
  experience: "Professional experience",
  project: "Built project",
  research: "Research & analysis",
  learning: "Active learning",
  opinion: "Personal perspective",
  hypothesis: "Hypothesis",
  future: "Future direction",
};

/** Ordered navigation categories for the "Other Universes" dropdown. */
export const universeCategories: readonly UniverseCategory[] = [
  {
    id: "ai-systems",
    label: "AI & Systems Engineering",
    description: "Evaluation, inference, distributed computing, system design, and AI infrastructure.",
  },
  {
    id: "product-design",
    label: "Product & Design",
    description: "Product engineering, architecture trade-offs, UX systems, and design craft.",
  },
  {
    id: "policy-strategy",
    label: "Governance, Policy & Strategy",
    description: "AI governance, public policy, consulting frameworks, and startup ecosystems.",
  },
  {
    id: "emerging-tech",
    label: "Decentralized & Emerging Tech",
    description: "Blockchain engineering, Web3 protocols, and exploratory Web4 internet architectures.",
  },
];

/** All 13 Personal Knowledge Universes, in canonical order. */
export const knowledgeUniverses: readonly KnowledgeUniverse[] = [
  /* ================================================================ 01 AI EVALS */
  {
    number: "01",
    slug: "ai-evals",
    path: "/pov/ai-evals",
    title: "AI Evaluation Engineering",
    short: "AI Evals",
    category: "ai-systems",
    icon: "check-circle",
    tone: "intel",
    postureLabel: "Active practice & professional experience",
    posture: "experience",
    tagline:
      "End-to-end AI evaluation engineering: benchmark design, browser and agentic evals, RLHF, rubrics, judge reliability, and evaluation infrastructure.",
    updatedAt: "2026-12-23",
    introduction: [
      "AI Evaluation Engineering is the discipline that turns model capability claims into falsifiable, reproducible evidence. As models move from single-turn chat into multi-step coding, browser automation, tool use, and autonomous workflows, evaluation stops being a post-hoc leaderboard check and becomes core engineering infrastructure.",
      "My work in this domain spans the full evaluation lifecycle—not just RLHF preference ranking, but task specification, rubric engineering, browser and DOM-based agent benchmarks, terminal and coding evaluation environments, reviewer calibration, automated scoring pipelines, and failure-mode taxonomy.",
    ],
    honestyNote:
      "Experience below reflects verified roles in this portfolio (Caudal AI / Snorkel programs, WootzApp, Outlier AI, FoCDoT / Turing programs) plus direct workflow experience with Harbor and Terminal Bench. Contract and program volumes are labeled as program work, not direct frontier-lab employment.",
    perspective: {
      summary:
        "Most model failures in production are evaluation failures first: underspecified rubrics, leaky test harnesses, or metrics that reward style over verifiable state transitions.",
      points: [
        {
          label: "Evaluation is software engineering, not just annotation",
          epistemic: "experience",
          body: "A reliable benchmark needs deterministic environments, isolated execution state, verifiable assertions, and versioned rubrics. If two reviewers or two harness runs disagree on what counts as a pass, the score measures noise rather than capability.",
        },
        {
          label: "Verify outcomes, not eloquent transcripts",
          epistemic: "experience",
          body: "In coding, terminal, and browser-agent evaluations, an agent's final message frequently claims success when the DOM state, file diff, or test suite says otherwise. Ground-truth verification must inspect environment state directly.",
        },
        {
          label: "LLM-as-a-judge needs calibration like any human panel",
          epistemic: "opinion",
          body: "Automated judge models scale coverage, but they inherit position bias, verbosity bias, and domain blind spots. Judges belong inside calibrated pipelines anchored by human gold sets and deterministic checks wherever exact assertions exist.",
        },
        {
          label: "Open question: long-horizon agent evals under realistic noise",
          epistemic: "hypothesis",
          body: "How do we design compact, reproducible browser and SWE benchmarks that capture recovery from flaky APIs, partial specs, and permission boundaries without becoming non-deterministic?",
        },
      ],
    },
    experienceHighlights: [
      {
        role: "AI Evaluation Engineer & Senior Reviewer",
        organization: "Caudal AI / Snorkel AI Projects",
        period: "2026-01 – present · Contract",
        scope: "Coding, reasoning, LLM evaluation, and structured data-quality programs (contract work via Caudal AI, not direct Snorkel employment).",
        bullets: [
          "1,500+ evaluation and training tasks delivered and reviewed across engineering stacks.",
          "Senior reviewer ownership on ambiguous edge cases, rubric disputes, and reviewer calibration.",
          "Task specifications, preference judgments, dataset validation, and recurring error-pattern analysis.",
        ],
      },
      {
        role: "Benchmark Engineer & RL Infrastructure Engineer",
        organization: "WootzApp",
        period: "2026-01 – 2026-04 · Full-time",
        scope: "Browser and DOM-based agent benchmarks and reinforcement-learning evaluation infrastructure.",
        bullets: [
          "Built browser-based and DOM-grounded RL benchmarking and evaluation workflows for agent behavior.",
          "Designed controlled execution environments, task specifications, and end-to-end completion checks.",
          "Integrated security-conscious evaluation considerations (including OWASP-related failure patterns).",
        ],
      },
      {
        role: "Generative AI Engineer",
        organization: "Outlier AI (Scale AI ecosystem)",
        period: "2025-08 – 2025-12 · Contract",
        scope: "Large-scale LLM training, RLHF/SFT execution, and senior evaluation review across Python and TypeScript.",
        bullets: [
          "5,000+ LLM training and evaluation tasks completed and reviewed across coding and reasoning.",
          "Senior reviewer and team-lead responsibilities focused on correctness, instruction adherence, and failure modes.",
        ],
      },
      {
        role: "AI Engineer — Evaluation & Benchmark Programs",
        organization: "FoCDoT Technologies (Turing-related client programs)",
        period: "2023-04 – 2025-09 · Full-time",
        scope: "Production AI engineering paired with LLM evaluation, RLHF data pipelines, and benchmark quality standards (client program work, not direct Turing employment).",
        bullets: [
          "2,000+ evaluation tasks and dataset units delivered on Turing-related research and benchmark programs.",
          "Authored evaluation rubrics, reference solutions, and quality-control workflows.",
          "Worked across coding, reasoning, terminal/agentic harnesses (including Harbor and Terminal Bench workflows), and SWE evaluation tasks.",
        ],
      },
    ],
    methodologyBlocks: [
      {
        title: "Task Specification & Difficulty Calibration",
        detail: "Defining unambiguous prompts, deterministic preconditions, explicit constraints, and verifiable exit criteria before a single model run happens.",
      },
      {
        title: "Rubric Engineering & Inter-Annotator Agreement",
        detail: "Decomposing subjective quality into binary or anchored criteria so senior reviewers and automated judges produce repeatable verdicts.",
      },
      {
        title: "Deterministic Harnesses & State Verification",
        detail: "Evaluating coding, terminal, and browser agents by inspecting test suites, DOM mutations, and side effects inside sandboxed containers.",
      },
      {
        title: "Failure Taxonomy & Regression Loops",
        detail: "Categorizing misses (planning error, tool misuse, hallucinated completion, safety drift) and feeding structured error slices back into dataset curation.",
      },
    ],
    coreTopics: [
      {
        id: "human-preference",
        title: "RLHF, Alignment & Human-in-the-Loop",
        summary: "Human preference pipelines, calibration, and alignment-focused evaluation.",
        topics: [
          "RLHF and human preference evaluation",
          "Rubric design and evaluation methodology",
          "Human-in-the-loop evaluation",
          "Model alignment and preference optimization",
          "Dataset creation and curation",
        ],
      },
      {
        id: "agentic-coding",
        title: "Agentic, Coding & Browser Benchmarks",
        summary: "Evaluating multi-step execution across terminals, repositories, tools, and live DOMs.",
        topics: [
          "Agentic AI evaluations",
          "Benchmark engineering",
          "Coding and software engineering benchmarks",
          "Browser and computer-use agent evaluations",
          "Tool-use and function-calling evaluations",
          "Multi-step reasoning evaluations",
        ],
      },
      {
        id: "infra-reliability",
        title: "Eval Infrastructure, Judges & Safety",
        summary: "Scaling evaluation reliably from research prototypes to production CI gates.",
        topics: [
          "LLM evaluation frameworks",
          "Automated evaluation pipelines",
          "Judge models and LLM-as-a-judge",
          "Evaluation reliability and reproducibility",
          "Error analysis and failure categorization",
          "Model capability assessment",
          "Safety and robustness evaluations",
          "Production evaluation infrastructure",
        ],
      },
    ],
    diagram: {
      title: "End-to-End AI Evaluation Lifecycle",
      caption: "How a raw capability question becomes a reproducible, regression-safe evaluation signal.",
      stages: [
        {
          id: "spec",
          step: "01",
          title: "Task & Rubric Spec",
          detail: "Translate a target capability into bounded tasks, reference solutions, and anchored scoring criteria.",
          mechanisms: ["Preconditions", "Binary & weighted rubrics", "Edge-case definitions"],
        },
        {
          id: "env",
          step: "02",
          title: "Sandboxed Harness",
          detail: "Execute models or agents inside reproducible code, terminal, or browser environments.",
          mechanisms: ["Container isolation", "DOM / repo fixtures", "Tool-call logging"],
        },
        {
          id: "score",
          step: "03",
          title: "Hybrid Scoring",
          detail: "Combine deterministic unit/state assertions with calibrated LLM judges and senior human review.",
          mechanisms: ["Pass/fail verifiers", "Judge calibration", "Adjudication queues"],
        },
        {
          id: "diagnose",
          step: "04",
          title: "Error Taxonomy",
          detail: "Cluster failures by root cause instead of stopping at a single aggregate percentage.",
          mechanisms: ["Failure slices", "Statistical confidence", "Contamination checks"],
        },
        {
          id: "iterate",
          step: "05",
          title: "Dataset & CI Loop",
          detail: "Promote high-signal failure modes into regression suites and next-round training datasets.",
          mechanisms: ["Versioned benchmarks", "CI eval gates", "Drift monitoring"],
        },
      ],
    },
    researchNotes: [
      {
        slug: "why-agent-evals-fail-on-state-verification",
        title: "Why agentic evaluations fail when they grade transcripts instead of environment state",
        summary: "Notes from browser, terminal, and coding benchmarks on separating plausible reasoning traces from verified task completion.",
        epistemic: "experience",
        tags: ["agentic-evals", "browser-benchmarks", "verification"],
        publishedAt: "2026-11-18",
        readingMinutes: 4,
        body: [
          "In single-turn QA, the model's output text is the entire artifact. In browser, terminal, and software engineering evaluations, the text is only a commentary on side effects.",
          "Across browser/DOM and coding tasks, the most common grading bug is trusting a model's summary or matching fragile intermediate steps instead of asserting final environment invariants.",
          "Robust harnesses treat the transcript as diagnostic telemetry and the resulting file diff, test exit code, or DOM state as the primary ground truth.",
        ],
      },
      {
        slug: "calibrating-rubrics-for-ambiguous-coding-tasks",
        title: "Calibrating evaluation rubrics when multiple implementations are valid",
        summary: "Practical lessons from senior review queues on reducing inter-reviewer variance without over-constraining creative solutions.",
        epistemic: "experience",
        tags: ["rubrics", "calibration", "coding-benchmarks"],
        publishedAt: "2026-12-02",
        readingMinutes: 3,
        body: [
          "Over-specified rubrics punish valid architectural choices; under-specified rubrics turn scoring into personal taste.",
          "The most reliable pattern separates hard invariants (correctness, edge cases, security, interface contract) from bounded quality dimensions, paired with concrete anchor examples for borderline scores.",
        ],
      },
    ],
    projectsAndExperiments: [
      {
        id: "evalforge-pow",
        title: "EVALFORGE — Benchmark Engineering Proof of Work",
        summary: "Interactive browser demonstration of task specification, dataset checks, rubric scoring, and small-sample reliability intervals.",
        epistemic: "project",
        status: "Interactive lab",
        tags: ["benchmarking", "statistics", "scoring"],
        href: "/pow/ai-benchmark",
      },
      {
        id: "openai-rlhf-work",
        title: "OpenAI-RLHF — Preference & Reward Modeling Exploration",
        summary: "Public repository and write-up exploring RLHF mechanics, reward modeling, and preference optimization.",
        epistemic: "project",
        status: "Public repo",
        tags: ["rlhf", "alignment", "python"],
        href: "/work/openai-rlhf",
      },
      {
        id: "ai-eval-dossier",
        title: "AI Engineering Evidence Dossier",
        summary: "Consolidated technical evidence across LLM evaluation, RLHF, agents, and retrieval work.",
        epistemic: "experience",
        status: "Published dossier",
        tags: ["evidence", "llm-evals", "agents"],
        href: "/ai-engineering/data",
      },
    ],
    deepDives: [
      {
        slug: "benchmark-reliability-and-small-sample-traps",
        title: "Small-sample traps in LLM evaluation and paired significance testing",
        summary: "Why comparing two models on a small slice without paired analysis or multiple-comparison discipline creates false leadership claims.",
        epistemic: "research",
        tags: ["statistics", "reproducibility", "benchmarks"],
        updatedAt: "2026-12-10",
        readingMinutes: 6,
        href: "/pow/ai-benchmark",
        takeaways: [
          "Use paired comparisons when both models see identical tasks rather than treating pass rates as independent samples.",
          "Report confidence intervals alongside point estimates, especially on specialized agent slices under 100 tasks.",
          "Track prompt/harness version and temperature alongside scores so runs remain reproducible.",
        ],
      },
    ],
    readingList: [
      {
        title: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?",
        authorOrOrg: "Jimenez et al. (Princeton NLP)",
        kind: "Paper",
        note: "Foundational benchmark design for repository-level software engineering evaluation with execution-based verification.",
      },
      {
        title: "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena",
        authorOrOrg: "Zheng et al. (LMSYS)",
        kind: "Paper",
        note: "Key analysis of position bias, verbosity bias, and agreement between LLM judges and human evaluators.",
      },
      {
        title: "Terminal-Bench & Harbor Evaluation Harnesses",
        authorOrOrg: "Terminal-Bench / Harbor Ecosystem",
        kind: "Framework",
        note: "Containerized task execution and verifier-driven evaluation patterns for terminal and agentic workflows.",
      },
      {
        title: "Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations",
        authorOrOrg: "Evan Miller (Anthropic)",
        kind: "Paper",
        note: "Clear practical guide to clustered standard errors and paired testing in LLM benchmarks.",
      },
    ],
    currentlyExploring: [
      "Deterministic sandboxing patterns for multi-step browser and computer-use agent benchmarks.",
      "Combining programmatic verifiers with calibrated rubric judges for open-ended software engineering tasks.",
      "Benchmark contamination detection and dynamic task-generation workflows.",
    ],
    futureDirections: [
      "Publishing an open, reproducible micro-benchmark harness for GTM / revenue-workflow tool-calling agents.",
      "Deeper study of reward hacking and specification gaming in RLVR / verifier-trained coding models.",
    ],
    relatedSlugs: ["inference-engineering", "ai-infrastructure", "ai-governance"],
    relatedSiteLinks: [
      { label: "RL Environment Engineer", to: "/rl-environment-engineer", note: "RL environment engineering command center, stages, benchmarks, and RLVR projects." },
      { label: "AI Benchmark POW", to: "/pow/ai-benchmark", note: "Interactive EVALFORGE demonstration." },
      { label: "AI Engineering Home", to: "/ai-engineering", note: "Hiring-focused AI engineering universe." },
      { label: "Agentic AI POW", to: "/pow/agentic-ai", note: "Deterministic agent-control lab." },
    ],
  },

  /* ======================================================== 02 INFERENCE ENG */
  {
    number: "02",
    slug: "inference-engineering",
    path: "/pov/inference-engineering",
    title: "Inference Engineering",
    short: "Inference",
    category: "ai-systems",
    icon: "cpu",
    tone: "discovery",
    postureLabel: "Public learning universe",
    posture: "learning",
    tagline:
      "A public learning and experimentation journal covering LLM serving, KV caching, PagedAttention, quantization, GPU memory, and latency/throughput trade-offs.",
    updatedAt: "2026-12-23",
    introduction: [
      "Inference Engineering sits at the hardware–systems boundary where trained weights become fast, affordable, predictable tokens in production. Understanding how prefill, decode, KV-cache memory, batching, and quantization behave is essential for anyone building serious AI systems.",
      "This universe is a public learning journal—not a claim of established inference-engineering expertise. It is where I document concepts as I internalize them, local serving experiments I run, bottlenecks I hit, papers I read, and benchmarks I reproduce over time.",
    ],
    honestyNote:
      "Explicit positioning: I am actively learning LLM inference engineering rather than presenting myself as a seasoned GPU/serving specialist. Every note, experiment, and observation here is tagged as active learning or reproduction work.",
    perspective: {
      summary:
        "Inference performance is rarely one number: TTFT, inter-token latency, batch throughput, and memory bandwidth pull against each other in ways you only appreciate once you profile them.",
      points: [
        {
          label: "Prefill is compute-bound; decode is memory-bandwidth-bound",
          epistemic: "learning",
          body: "One of the clearest mental models I have internalized so far: processing the input prompt parallelizes across tokens (compute-heavy), while autoregressive decoding reads weights and KV cache per token (bandwidth-heavy).",
        },
        {
          label: "KV-cache management decides real concurrency",
          epistemic: "learning",
          body: "Memory fragmentation in naive KV allocation caps batch size long before raw FLOPs run out—which is why PagedAttention and prefix caching matter so much in real serving engines.",
        },
        {
          label: "Open question: where does quantization hurt agentic tool-calling first?",
          epistemic: "hypothesis",
          body: "Perplexity barely moves under 4-bit quantization, yet structured JSON adherence and long-context tool selection can degrade earlier. I want to connect inference benchmarks directly with my AI Evals work.",
        },
      ],
    },
    coreTopics: [
      {
        id: "core-mechanics",
        title: "LLM Inference Mechanics",
        summary: "How tokens are generated and where latency and memory go.",
        topics: [
          "LLM inference architecture",
          "Prefill and decode",
          "KV caching",
          "Token generation",
          "GPU memory management",
        ],
      },
      {
        id: "optimization",
        title: "Batching, Attention & Optimization",
        summary: "Systems techniques that multiply throughput without breaking latency SLOs.",
        topics: [
          "Continuous batching",
          "PagedAttention",
          "Speculative decoding",
          "Quantization",
          "Throughput and latency optimization",
          "Cost and performance trade-offs",
        ],
      },
      {
        id: "serving-engines",
        title: "Serving Engines & Distributed Inference",
        summary: "Runtimes, parallelism strategies, and benchmarking harnesses.",
        topics: [
          "vLLM",
          "SGLang",
          "TensorRT-LLM",
          "llama.cpp",
          "OpenAI-compatible inference APIs",
          "Tensor and pipeline parallelism",
          "Distributed inference",
          "Model serving",
          "GPU scheduling",
          "Benchmarking inference performance",
        ],
      },
    ],
    diagram: {
      title: "LLM Serving Request Path (Study Model)",
      caption: "Mental model of where time and VRAM are spent from API ingress to streamed tokens.",
      stages: [
        {
          id: "ingress",
          step: "01",
          title: "Router & Scheduler",
          detail: "Accepts OpenAI-compatible requests and queues them into active continuous-batching iterations.",
          mechanisms: ["Queue admission", "Prefix-cache lookup", "SLA priority"],
        },
        {
          id: "prefill",
          step: "02",
          title: "Prefill Phase",
          detail: "Processes all prompt tokens in parallel to populate the initial KV cache (drives TTFT).",
          mechanisms: ["Compute-bound GEMMs", "Chunked prefill", "FlashAttention"],
        },
        {
          id: "kv",
          step: "03",
          title: "KV Cache & Paging",
          detail: "Stores key/value tensors in non-contiguous memory blocks to eliminate fragmentation.",
          mechanisms: ["PagedAttention blocks", "Copy-on-write prefixes", "Eviction / swap"],
        },
        {
          id: "decode",
          step: "04",
          title: "Decode & Sampling",
          detail: "Generates tokens step-by-step across the active batch (drives ITL / TPOT).",
          mechanisms: ["Memory-bandwidth bound", "Quantized weights", "Speculative draft/verify"],
        },
      ],
    },
    researchNotes: [
      {
        slug: "prefill-vs-decode-mental-model",
        title: "Study Note: Prefill vs. decode and why TTFT and TPOT behave differently",
        summary: "Working notes breaking down arithmetic intensity, KV-cache growth, and why batching helps decode throughput while risking tail latency.",
        epistemic: "learning",
        tags: ["prefill-decode", "kv-cache", "latency"],
        publishedAt: "2026-12-15",
        readingMinutes: 4,
        body: [
          "Prefill processes the entire prompt at once, keeping GPU tensor cores busy. Decode generates one token per sequence per forward pass, spending most of its time moving model weights and KV tensors from HBM into SRAM.",
          "That asymmetry explains why disaggregated prefill/decode architectures and chunked prefill exist: mixing long prefills into an active decode batch causes sudden inter-token latency spikes.",
        ],
      },
    ],
    projectsAndExperiments: [
      {
        id: "local-serving-journal",
        title: "Planned Experiment: Local llama.cpp & vLLM Latency/Throughput Benchmark Harness",
        summary: "Upcoming structured benchmark logging TTFT, TPOT, and VRAM footprint across context lengths and quantization levels.",
        epistemic: "learning",
        status: "Planned experiment",
        tags: ["llama.cpp", "vllm", "benchmarking"],
      },
    ],
    deepDives: [],
    readingList: [
      {
        title: "Efficient Memory Management for Large Language Model Serving with PagedAttention (vLLM)",
        authorOrOrg: "Kwon et al. (UC Berkeley, SOSP 2023)",
        kind: "Paper",
        note: "Core paper explaining virtual-memory-style KV cache paging and why naive allocation wastes VRAM.",
      },
      {
        title: "Fast Inference from Transformers via Speculative Decoding",
        authorOrOrg: "Leviathan et al. (Google Research)",
        kind: "Paper",
        note: "Draft-and-verify decoding that accelerates generation without changing the target distribution.",
      },
      {
        title: "SGLang: Efficient Execution of Structured Language Model Programs",
        authorOrOrg: "Zheng et al.",
        kind: "Paper",
        note: "RadixAttention prefix reuse and constrained decoding for multi-call agent workloads.",
      },
      {
        title: "Transformer Inference Arithmetic",
        authorOrOrg: "Kipply",
        kind: "Essay",
        note: "Practical back-of-the-envelope math for FLOPs, memory bandwidth, and KV cache sizing.",
      },
    ],
    currentlyExploring: [
      "Memory bandwidth math for KV-cache sizing across GQA, MQA, and MLA architectures.",
      "Comparing continuous batching and prefix caching behavior in vLLM vs. SGLang.",
      "Measuring how 4-bit and 8-bit quantization affect structured tool-calling accuracy.",
    ],
    futureDirections: [
      "Hands-on tensor parallelism and multi-GPU serving benchmarks.",
      "Disaggregated prefill/decode scheduling and cost-per-million-token modeling.",
    ],
    relatedSlugs: ["ai-evals", "ai-infrastructure", "distributed-systems"],
    relatedSiteLinks: [
      { label: "AI Evals Universe", to: "/pov/ai-evals", note: "Connecting serving trade-offs to eval quality." },
      { label: "AI Infrastructure", to: "/pov/ai-infrastructure", note: "GPU orchestration and deployment layer." },
    ],
  },

  /* ====================================================== 03 DISTRIBUTED SYS */
  {
    number: "03",
    slug: "distributed-systems",
    path: "/pov/distributed-systems",
    title: "Distributed Systems",
    short: "Distributed",
    category: "ai-systems",
    icon: "network",
    tone: "slate",
    postureLabel: "Systems study & architecture notes",
    posture: "learning",
    tagline:
      "Exploring distributed computing fundamentals: consensus, replication, sharding, event-driven messaging, consistency models, and fault tolerance.",
    updatedAt: "2026-12-23",
    introduction: [
      "Distributed systems are where clean single-machine assumptions break down: clocks drift, packets reorder, nodes pause mid-write, and partial failure is the default state rather than an edge case.",
      "This universe documents my ongoing study of distributed architecture—from consensus protocols and replication topologies to event logs, observability, and practical failure handling in modern services.",
    ],
    honestyNote:
      "Positioning: this is a technical study and architecture-breakdown space rather than a claim of having operated planet-scale consensus clusters. Hands-on production work lives in my software and cloud pages.",
    perspective: {
      summary:
        "Most distributed bugs come from hidden assumptions about ordering, idempotency, or retries—not from exotic protocol edge cases.",
      points: [
        {
          label: "Idempotency and explicit state machines beat blind retries",
          epistemic: "experience",
          body: "Even in small production APIs and webhook/enrichment pipelines, adding idempotency keys and durable state transitions prevents duplicate side effects far more reliably than hoping networks stay clean.",
        },
        {
          label: "Consistency is a product decision as much as a database setting",
          epistemic: "learning",
          body: "Choosing between linearizability, read-your-writes, and eventual consistency depends on what anomaly the user or downstream workflow can actually tolerate.",
        },
      ],
    },
    coreTopics: [
      {
        id: "consensus-consistency",
        title: "Consensus, Replication & Consistency",
        summary: "How multiple nodes agree on state when messages and machines fail.",
        topics: [
          "Distributed architecture",
          "Consensus algorithms",
          "Raft and Paxos",
          "Replication",
          "Sharding",
          "Consistency models",
          "CAP theorem",
          "Distributed databases",
        ],
      },
      {
        id: "messaging-state",
        title: "Event-Driven Systems & Queues",
        summary: "Decoupling producers and consumers with durable logs and fast state stores.",
        topics: [
          "Event-driven systems",
          "Message queues",
          "Kafka",
          "Redis",
          "Microservices",
          "Service discovery",
        ],
      },
      {
        id: "reliability",
        title: "Fault Tolerance & Observability",
        summary: "Keeping systems debuggable and available under partial failure.",
        topics: [
          "Fault tolerance",
          "Observability",
          "Reliability engineering",
          "Scalability and availability",
        ],
      },
    ],
    diagram: {
      title: "Failure & Consistency Trade-off Layers",
      caption: "Key checkpoints when reasoning about a multi-node write or event flow.",
      stages: [
        {
          id: "client",
          step: "01",
          title: "Client & Idempotency",
          detail: "Attach deterministic request keys and bounded timeouts before crossing the network.",
          mechanisms: ["Idempotency-Key", "Exponential backoff + jitter", "Circuit breakers"],
        },
        {
          id: "log",
          step: "02",
          title: "Transport & Event Log",
          detail: "Buffer and partition events with explicit delivery semantics.",
          mechanisms: ["At-least-once delivery", "Partition ordering", "Dead-letter queues"],
        },
        {
          id: "quorum",
          step: "03",
          title: "Replication & Quorum",
          detail: "Coordinate state across replicas via leader election or quorum read/write rules.",
          mechanisms: ["Raft log replication", "Read/write quorums", "Fencing tokens"],
        },
        {
          id: "observe",
          step: "04",
          title: "Observability & Recovery",
          detail: "Detect split-brain, lag, and silent drops with traces and invariants.",
          mechanisms: ["Distributed traces", "Consumer-lag alerts", "Replayable logs"],
        },
      ],
    },
    researchNotes: [],
    projectsAndExperiments: [
      {
        id: "api-idempotency-site",
        title: "Idempotency & Rate-Limit Mechanics on ayushrai.site",
        summary: "Concrete implementation of `Idempotency-Key` conflict handling and draft-ietf rate-limit headers in this repository's API layer.",
        epistemic: "project",
        status: "Shipped in repo",
        tags: ["idempotency", "rate-limiting", "http"],
        href: "/developers",
      },
    ],
    deepDives: [],
    readingList: [
      {
        title: "Designing Data-Intensive Applications",
        authorOrOrg: "Martin Kleppmann",
        kind: "Book",
        note: "The gold-standard reference on replication, partitioning, transactions, consensus, and stream processing.",
      },
      {
        title: "In Search of an Understandable Consensus Algorithm (Raft)",
        authorOrOrg: "Ongaro & Ousterhout",
        kind: "Paper",
        note: "Clear decomposition of leader election, log replication, and safety invariants.",
      },
      {
        title: "MIT 6.5840 (6.824) Distributed Systems",
        authorOrOrg: "MIT CSAIL",
        kind: "Documentation",
        note: "Classic paper syllabus covering MapReduce, Raft, Spanner, Dynamo, and ZooKeeper.",
      },
    ],
    currentlyExploring: [
      "Raft leader election, log compaction, and split-vote recovery mechanics.",
      "Kafka consumer-group rebalancing and outbox-pattern designs with PostgreSQL.",
    ],
    futureDirections: [
      "Implementing a small single-machine Raft simulator with deterministic network partitions.",
      "Comparing Redis Streams vs. Kafka for lightweight event-driven agent pipelines.",
    ],
    relatedSlugs: ["system-design", "ai-infrastructure", "inference-engineering"],
    relatedSiteLinks: [
      { label: "Cloud Engineering POW", to: "/pow/cloud-engineer", note: "Deployment and operations lab." },
      { label: "Software Engineering Dossier", to: "/software-engineering", note: "Shipped backend and API evidence." },
    ],
  },

  /* ======================================================== 04 SYSTEM DESIGN */
  {
    number: "04",
    slug: "system-design",
    path: "/pov/system-design",
    title: "System Design",
    short: "System Design",
    category: "ai-systems",
    icon: "layers",
    tone: "agents",
    postureLabel: "Architecture & decision records",
    posture: "research",
    tagline:
      "High-level and low-level system design, API and database architecture, caching, rate limiting, search infrastructure, and explicit trade-off records.",
    updatedAt: "2026-12-23",
    introduction: [
      "Good system design is rarely about drawing the most boxes on a whiteboard—it is about naming the bottleneck, quantifying the load profile, and choosing the simplest architecture whose failure modes you can live with.",
      "This universe collects my system architecture breakdowns, low-level design notes, and architecture decision records (ADRs) across APIs, storage, caching, search, and real-time systems.",
    ],
    honestyNote:
      "Case studies here distinguish between architectures I have actually built and shipped versus study breakdowns of well-known production systems.",
    perspective: {
      summary:
        "Every architectural choice buys one property by paying for another. If a design doc does not name what it gave up, the trade-off is still hidden.",
      points: [
        {
          label: "Start with data shape and access patterns before picking infrastructure",
          epistemic: "experience",
          body: "Across PostgreSQL-backed APIs and GTM data pipelines, schema boundaries and query paths determine 80% of downstream simplicity or pain.",
        },
        {
          label: "Design decision records prevent institutional amnesia",
          epistemic: "opinion",
          body: "Writing down rejected alternatives and explicit stop conditions keeps systems coherent as requirements evolve.",
        },
      ],
    },
    coreTopics: [
      {
        id: "hld-lld",
        title: "High-Level & Low-Level Architecture",
        summary: "Structuring boundaries from service topology down to module contracts.",
        topics: [
          "High-level system design",
          "Low-level system design",
          "API architecture",
          "Design trade-offs",
          "Security",
          "Reliability",
        ],
      },
      {
        id: "data-storage",
        title: "Storage, Caching & Search",
        summary: "Modeling relational, distributed, cached, and indexed read/write paths.",
        topics: [
          "Database design",
          "Caching strategies",
          "Search infrastructure",
          "Distributed storage",
        ],
      },
      {
        id: "traffic-realtime",
        title: "Traffic Control & Real-Time Flows",
        summary: "Handling bursty load, fan-out, and asynchronous processing.",
        topics: [
          "Rate limiting",
          "Load balancing",
          "Event-driven architecture",
          "Real-time systems",
          "Scalability",
        ],
      },
    ],
    diagram: {
      title: "Standard Request & Trade-off Spine",
      caption: "Checklist of layers evaluated in every architecture decision record.",
      stages: [
        {
          id: "edge",
          step: "01",
          title: "Edge & Traffic Control",
          detail: "Terminate TLS, route load, and enforce rate limits before expensive compute runs.",
          mechanisms: ["Load balancing", "Token-bucket rate limits", "Auth boundaries"],
        },
        {
          id: "api",
          step: "02",
          title: "API & Contract Layer",
          detail: "Validate inputs strictly, version payloads, and keep side effects idempotent.",
          mechanisms: ["Schema validation", "Cursor pagination", "Structured errors"],
        },
        {
          id: "cache",
          step: "03",
          title: "Cache & Search Layer",
          detail: "Absorb hot reads and lexical/vector lookup without overloading primary storage.",
          mechanisms: ["Cache-aside / TTL", "Invalidation rules", "Inverted & hybrid indexes"],
        },
        {
          id: "store",
          step: "04",
          title: "Primary Store & Async Jobs",
          detail: "Commit source-of-truth writes transactionally and offload slow work to queues.",
          mechanisms: ["Relational ACID writes", "Background workers", "Audit logs"],
        },
      ],
    },
    researchNotes: [],
    projectsAndExperiments: [
      {
        id: "portfolio-agent-arch",
        title: "Single-Source Content → HTML, Markdown, Search, OpenAPI & MCP",
        summary: "The architecture behind ayushrai.site: one typed `src/content/` graph powering prerendered HTML, `.md` twins, lexical search, and stateless MCP.",
        epistemic: "project",
        status: "Shipped in production",
        tags: ["api-design", "architecture", "mcp"],
        href: "/developers",
      },
    ],
    deepDives: [],
    readingList: [
      {
        title: "System Design Interview (Vol. 1 & 2)",
        authorOrOrg: "Alex Xu",
        kind: "Book",
        note: "Pragmatic visual breakdowns of rate limiters, notification pipelines, search, and distributed storage.",
      },
      {
        title: "A Philosophy of Software Design",
        authorOrOrg: "John Ousterhout",
        kind: "Book",
        note: "Deep modules, interface simplicity, and fighting complexity at the low-level design layer.",
      },
    ],
    currentlyExploring: [
      "Hybrid lexical + semantic search architectures with deterministic ranking fallbacks.",
      "Multi-tenant rate limiting and quota isolation patterns for AI APIs.",
    ],
    futureDirections: [
      "Publishing concrete ADR templates and teardown case studies for real-time agentic systems.",
    ],
    relatedSlugs: ["distributed-systems", "product-engineering", "ai-infrastructure"],
    relatedSiteLinks: [
      { label: "Developer API Docs", to: "/developers", note: "Live versioned API, errors, and rate limits." },
      { label: "Founding Engineer POW", to: "/pow/founding-engineer", note: "Zero-to-one system architecture." },
    ],
  },

  /* ==================================================== 05 AI INFRASTRUCTURE */
  {
    number: "05",
    slug: "ai-infrastructure",
    path: "/pov/ai-infrastructure",
    title: "AI Infrastructure Engineering",
    short: "AI Infra",
    category: "ai-systems",
    icon: "server",
    tone: "measure",
    postureLabel: "Infrastructure study & experiments",
    posture: "learning",
    tagline:
      "The operational layer for AI systems: GPU infrastructure, model serving, MLOps/LLMOps, vector databases, Kubernetes, observability, and cost control.",
    updatedAt: "2026-12-23",
    introduction: [
      "AI systems rarely fail because a notebook couldn't run once—they fail when models need reliable deployment, reproducible environments, GPU scheduling, vector indexing, latency monitoring, and predictable unit economics.",
      "This universe tracks my engineering notes, deployment experiments, and operational breakdowns across MLOps, LLMOps, container orchestration, and cost-efficient AI workloads.",
    ],
    honestyNote:
      "My production background includes Python/FastAPI AI services, Postgres, retrieval pipelines, and browser/RL evaluation environments. Large-scale GPU cluster orchestration and distributed training topics here are documented as active study and experiments.",
    perspective: {
      summary:
        "Treat AI workloads like real production infrastructure: version prompts and datasets like code, isolate flaky model calls, and measure cost per successful outcome rather than raw tokens.",
      points: [
        {
          label: "Observability for LLMs must trace both software and model behavior",
          epistemic: "experience",
          body: "Standard HTTP 200 status codes hide silent quality regressions. Tracing latency, token cost, retrieval hit quality, and schema validation together makes production debugging tractable.",
        },
        {
          label: "Right-sizing compute beats default frontier calls",
          epistemic: "opinion",
          body: "Routing deterministic steps to code and simpler tasks to smaller or quantized models often improves latency and cost by an order of magnitude without hurting accuracy.",
        },
      ],
    },
    coreTopics: [
      {
        id: "compute-orchestration",
        title: "Compute, Containers & GPU Orchestration",
        summary: "Packaging and scheduling AI workloads cleanly across cloud environments.",
        topics: [
          "GPU infrastructure",
          "GPU orchestration",
          "Kubernetes",
          "Docker",
          "Cloud infrastructure",
          "AI workloads",
          "Distributed training",
        ],
      },
      {
        id: "serving-ops",
        title: "Model Serving, MLOps & LLMOps",
        summary: "Deploying, monitoring, and optimizing models in production.",
        topics: [
          "Model deployment",
          "Model serving",
          "MLOps",
          "LLMOps",
          "Vector databases",
          "Training infrastructure",
          "Inference infrastructure",
          "Monitoring and observability",
          "Model optimization",
          "Cost-efficient infrastructure",
        ],
      },
    ],
    diagram: {
      title: "AI Infrastructure Stack",
      caption: "From application orchestration down to compute and observability.",
      stages: [
        {
          id: "app",
          step: "01",
          title: "Orchestration & Retrieval",
          detail: "Workflow routers, tool gateways, prompt registries, and vector/hybrid stores.",
          mechanisms: ["FastAPI / gateways", "Vector indexes", "Fallback routing"],
        },
        {
          id: "serve",
          step: "02",
          title: "Serving & Runtime",
          detail: "Model servers exposing batched, quantized endpoints with autoscaling.",
          mechanisms: ["vLLM / SGLang", "Container images", "Health & readiness probes"],
        },
        {
          id: "cluster",
          step: "03",
          title: "Compute & Scheduling",
          detail: "Cloud GPUs, Kubernetes scheduling, and isolated job runners.",
          mechanisms: ["Kubernetes / Docker", "GPU quotas", "Spot vs. reserved pools"],
        },
        {
          id: "ops",
          step: "04",
          title: "Observability & FinOps",
          detail: "End-to-end traces, eval gates, and cost-per-outcome dashboards.",
          mechanisms: ["Structured traces", "Latency SLOs", "Token/GPU cost tracking"],
        },
      ],
    },
    researchNotes: [],
    projectsAndExperiments: [
      {
        id: "adaptive-rag-infra",
        title: "Adaptive RAG — Retrieval & Verification Pipeline",
        summary: "Public project exploring adaptive retrieval routing and grounded generation.",
        epistemic: "project",
        status: "Public project",
        tags: ["rag", "retrieval", "python"],
        href: "/work/adaptive-rag",
      },
    ],
    deepDives: [],
    readingList: [
      {
        title: "AI Engineering: Building Applications with Foundation Models",
        authorOrOrg: "Chip Huyen",
        kind: "Book",
        note: "Practical systems view of evaluation, RAG, fine-tuning, inference optimization, and LLMOps.",
      },
      {
        title: "Kubernetes Documentation — Scheduling GPUs",
        authorOrOrg: "CNCF / Kubernetes",
        kind: "Documentation",
        note: "Device plugins, resource limits, and workload scheduling primitives for GPU nodes.",
      },
    ],
    currentlyExploring: [
      "Containerized evaluation and serving deployments with reproducible GPU environments.",
      "Cost and latency trade-offs between managed inference APIs and self-hosted open-weight models.",
    ],
    futureDirections: [
      "Building a reproducible Docker/Kubernetes template for running LLM eval suites alongside serving benchmarks.",
    ],
    relatedSlugs: ["inference-engineering", "ai-evals", "distributed-systems"],
    relatedSiteLinks: [
      { label: "DevOps POW", to: "/pow/devops-engineer", note: "Delivery and CI/CD simulation." },
      { label: "Cloud POW", to: "/pow/cloud-engineer", note: "Cloud architecture and ops lab." },
    ],
  },

  /* ==================================================== 06 PRODUCT ENG */
  {
    number: "06",
    slug: "product-engineering",
    path: "/pov/product-engineering",
    title: "Product Engineering",
    short: "Product Eng",
    category: "product-design",
    icon: "code",
    tone: "business",
    postureLabel: "Active practice & shipped products",
    posture: "experience",
    tagline:
      "The intersection of full-stack engineering, product architecture, shipping velocity, developer experience, and measurable business outcomes.",
    updatedAt: "2026-12-23",
    introduction: [
      "Product Engineering is software engineering anchored directly to user problems and business outcomes—owning the full loop from framing the problem and choosing the architecture to shipping, instrumenting, and iterating.",
      "This universe documents the products I build, technical product decisions I make, MVP scoping lessons, and full-stack patterns across SaaS, API integrations, and GTM software.",
    ],
    honestyNote:
      "Projects linked here are real public products and repositories documented on this site. Unmeasured commercial outcomes are explicitly left unmeasured rather than estimated.",
    perspective: {
      summary:
        "Speed comes from cutting scope cleanly and keeping architecture boring where it doesn't differentiate.",
      points: [
        {
          label: "Ship the smallest end-to-end vertical slice first",
          epistemic: "experience",
          body: "Building RevenueRoles, MailU, and GTM systems taught me that an ugly working vertical slice exposes real data and UX edge cases weeks faster than polishing isolated layers.",
        },
        {
          label: "Developer experience compounds product velocity",
          epistemic: "experience",
          body: "Strict TypeScript schemas, fast test feedback, and single-source content models keep iteration cheap long after launch day.",
        },
      ],
    },
    coreTopics: [
      {
        id: "fullstack-saas",
        title: "Full-Stack & SaaS Architecture",
        summary: "Building durable web applications, backends, and integrations.",
        topics: [
          "Full-stack engineering",
          "Product architecture",
          "MVP development",
          "SaaS infrastructure",
          "API integrations",
          "Backend architecture",
          "Frontend engineering",
        ],
      },
      {
        id: "velocity-growth",
        title: "Shipping, DX & Product-Led Growth",
        summary: "Turning engineering execution into user adoption and iteration speed.",
        topics: [
          "Product analytics",
          "Developer experience",
          "Engineering productivity",
          "Technical product decisions",
          "Shipping and iteration",
          "Product-led growth",
        ],
      },
    ],
    researchNotes: [],
    projectsAndExperiments: [
      {
        id: "revenueroles",
        title: "RevenueRoles",
        summary: "Public product for GTM and revenue role discovery and intelligence.",
        epistemic: "project",
        status: "Live product",
        tags: ["saas", "gtm", "full-stack"],
        href: "/products/revenueroles",
      },
      {
        id: "mailu",
        title: "MailU",
        summary: "Public email and workflow product built end-to-end.",
        epistemic: "project",
        status: "Public product",
        tags: ["product", "email", "full-stack"],
        href: "/products/mailu",
      },
      {
        id: "gtm-strato",
        title: "GTM-Strato & Revenue Intelligence Systems",
        summary: "Automated GTM research, enrichment, and qualification pipelines.",
        epistemic: "project",
        status: "Shipped system",
        tags: ["gtm", "automation", "apis"],
        href: "/gtm",
      },
    ],
    deepDives: [],
    readingList: [
      {
        title: "Shape Up: Stop Running in Circles and Ship Work that Matters",
        authorOrOrg: "Ryan Singer (37signals)",
        kind: "Book",
        note: "Appetite-based scoping, de-risking before building, and keeping small teams shipping.",
      },
      {
        title: "The Pragmatic Engineer — Product Engineers",
        authorOrOrg: "Gergely Orosz",
        kind: "Essay",
        note: "Sharp framing of how product-minded engineers operate across startups and scale-ups.",
      },
    ],
    currentlyExploring: [
      "Agent-native product interfaces (MCP, structured APIs, and human-in-the-loop approval UIs).",
      "Lightweight product analytics and funnel instrumentation for small SaaS builds.",
    ],
    futureDirections: [
      "Writing post-build engineering retrospectives for each product shipped in my portfolio.",
    ],
    relatedSlugs: ["product-design", "system-design", "startup-ecosystem"],
    relatedSiteLinks: [
      { label: "Products Directory", to: "/products", note: "All public products." },
      { label: "Product Management POW", to: "/pow/product-management", note: "RevenueRoles case study." },
      { label: "Founding Engineer POW", to: "/pow/founding-engineer", note: "Zero-to-one engineering." },
    ],
  },

  /* ====================================================== 07 PRODUCT DESIGN */
  {
    number: "07",
    slug: "product-design",
    path: "/pov/product-design",
    title: "Product Design",
    short: "Product Design",
    category: "product-design",
    icon: "palette",
    tone: "outbound",
    postureLabel: "Practice & design critique",
    posture: "learning",
    tagline:
      "UX research, design systems, interaction design, information architecture, accessibility, and design engineering observations.",
    updatedAt: "2026-12-23",
    introduction: [
      "Product design is how technical capability becomes legible, trustworthy, and effortless to use. Poor information architecture can bury a great engineering system; clear hierarchy and restrained visual craft make complex workflows feel obvious.",
      "This universe gathers my design systems work, UI teardowns, usability observations, and notes at the boundary of Figma, frontend code, and design engineering.",
    ],
    honestyNote:
      "I approach product design primarily as a design-minded engineer—building design systems, editorial interfaces, and product flows rather than claiming a formal staff-designer title.",
    perspective: {
      summary:
        "Clarity beats decoration. Good interfaces make state, hierarchy, and the next action unmistakable without visual noise.",
      points: [
        {
          label: "Information architecture does more heavy lifting than color palettes",
          epistemic: "experience",
          body: "Organizing a multi-universe portfolio or a dense technical workbench succeeds or fails on naming, grouping, and progressive disclosure before styling even starts.",
        },
        {
          label: "Accessibility and craft reinforce each other",
          epistemic: "experience",
          body: "Keyboard navigation, contrast ratios, semantic landmarks, and focus states consistently make interfaces cleaner and faster for every user.",
        },
      ],
    },
    coreTopics: [
      {
        id: "ux-ia",
        title: "UX Research, IA & Usability",
        summary: "Structuring flows around how real people think and decide.",
        topics: [
          "UX research",
          "Information architecture",
          "Design psychology",
          "Product usability",
          "Accessibility",
          "User journeys",
          "Product discovery",
        ],
      },
      {
        id: "ui-systems",
        title: "UI, Design Systems & Design Engineering",
        summary: "Translating visual language into reusable tokens and crisp interactions.",
        topics: [
          "UI design",
          "Design systems",
          "Interaction design",
          "Prototyping",
          "Figma",
          "Design engineering",
          "Visual storytelling",
        ],
      },
    ],
    researchNotes: [],
    projectsAndExperiments: [
      {
        id: "editorial-design-system",
        title: "ayushrai.site Editorial Design System",
        summary: "Living specimen of typography, light/dark tokens, reading surfaces, portrait frames, and accessible controls built for this site.",
        epistemic: "project",
        status: "Live specimen",
        tags: ["design-system", "accessibility", "css"],
        href: "/design-system",
      },
    ],
    deepDives: [],
    readingList: [
      {
        title: "The Design of Everyday Things",
        authorOrOrg: "Don Norman",
        kind: "Book",
        note: "Affordances, signifiers, conceptual models, and why user errors are usually design failures.",
      },
      {
        title: "Refactoring UI",
        authorOrOrg: "Adam Wathan & Steve Schoger",
        kind: "Book",
        note: "Tactical visual hierarchy, spacing, and typography patterns for engineers designing interfaces.",
      },
      {
        title: "WAI-ARIA Authoring Practices Guide (APG)",
        authorOrOrg: "W3C",
        kind: "Spec",
        note: "Canonical interaction and keyboard patterns for accessible web components.",
      },
    ],
    currentlyExploring: [
      "Designing trustworthy human-in-the-loop approval and inspection UIs for agentic workflows.",
      "Editorial information density: presenting deep technical evidence without overwhelming first-time readers.",
    ],
    futureDirections: [
      "Structured UX teardowns of developer tools, AI workbenches, and B2B SaaS onboarding flows.",
    ],
    relatedSlugs: ["product-engineering", "web4", "consulting"],
    relatedSiteLinks: [
      { label: "Live Design System", to: "/design-system", note: "Tokens, surfaces, and UI primitives." },
    ],
  },

  /* ====================================================== 08 AI GOVERNANCE */
  {
    number: "08",
    slug: "ai-governance",
    path: "/pov/ai-governance",
    title: "AI Governance",
    short: "AI Governance",
    category: "policy-strategy",
    icon: "shield",
    tone: "intel",
    postureLabel: "Research & policy analysis",
    posture: "research",
    tagline:
      "Research notes on AI regulation, model accountability, safety, audits, risk management, the EU AI Act, and NIST AI RMF.",
    updatedAt: "2026-12-23",
    introduction: [
      "AI Governance asks how society, enterprises, and engineering teams ensure powerful models remain accountable, auditable, safe, and aligned with legal and human norms.",
      "Because my engineering background is deeply rooted in AI evaluation, I approach governance from a technical lens: regulation only works when its requirements can be translated into concrete evaluations, audit trails, and risk controls.",
    ],
    honestyNote:
      "This is a research and personal-perspective space—not legal advice and not a claim of formal regulatory-counsel credentials.",
    perspective: {
      summary:
        "Governance without technical evaluation becomes paperwork; technical evaluation without governance lacks accountability.",
      points: [
        {
          label: "Evaluation is the operational bridge of AI governance",
          epistemic: "opinion",
          body: "Requirements around safety, robustness, bias, and frontier capability thresholds are only enforceable when backed by reproducible model audits and transparent reporting.",
        },
        {
          label: "Risk-tiered regulation is more durable than model-size rules alone",
          epistemic: "research",
          body: "Compute thresholds age quickly as algorithmic efficiency improves; deployment context, autonomy level, and blast radius remain stronger anchors for risk management.",
        },
      ],
    },
    coreTopics: [
      {
        id: "risk-safety",
        title: "Safety, Accountability & Risk Management",
        summary: "Operationalizing responsible AI inside organizations and model lifecycles.",
        topics: [
          "AI governance frameworks",
          "Responsible AI",
          "AI safety",
          "Model accountability",
          "AI risk management",
          "AI transparency",
          "Model audits",
          "Algorithmic bias",
          "Data privacy",
        ],
      },
      {
        id: "regulatory-landscape",
        title: "Regulation & International Frameworks",
        summary: "Tracking binding laws, voluntary standards, and frontier-model regimes.",
        topics: [
          "AI compliance",
          "Frontier model governance",
          "International AI regulations",
          "AI policy frameworks",
          "EU AI Act",
          "NIST AI Risk Management Framework",
        ],
      },
    ],
    researchNotes: [],
    projectsAndExperiments: [],
    deepDives: [],
    readingList: [
      {
        title: "NIST AI Risk Management Framework (AI RMF 1.0)",
        authorOrOrg: "NIST",
        kind: "Framework",
        note: "Govern, Map, Measure, Manage structure for enterprise and technical AI risk.",
      },
      {
        title: "Regulation (EU) 2024/1689 — EU Artificial Intelligence Act",
        authorOrOrg: "European Union",
        kind: "Spec",
        note: "Risk-tiered statutory framework covering prohibited practices, high-risk systems, and GPAI obligations.",
      },
      {
        title: "International AI Safety Report",
        authorOrOrg: "Yoshua Bengio et al.",
        kind: "Paper",
        note: "Broad scientific synthesis of general-purpose AI capabilities, risks, and technical mitigations.",
      },
    ],
    currentlyExploring: [
      "How third-party model audits and pre-deployment evaluations map onto EU AI Act GPAI obligations.",
      "Practical AI governance controls for enterprise agent deployments (approval gates, audit logs, least privilege).",
    ],
    futureDirections: [
      "Comparative briefs on EU, US, UK, and Indian AI governance approaches.",
    ],
    relatedSlugs: ["public-policy", "ai-evals", "web4"],
    relatedSiteLinks: [
      { label: "AI Evals Universe", to: "/pov/ai-evals", note: "Technical evaluation & safety foundations." },
    ],
  },

  /* ====================================================== 09 PUBLIC POLICY */
  {
    number: "09",
    slug: "public-policy",
    path: "/pov/public-policy",
    title: "Public Policy",
    short: "Public Policy",
    category: "policy-strategy",
    icon: "landmark",
    tone: "slate",
    postureLabel: "Research & commentary",
    posture: "research",
    tagline:
      "Exploring technology policy, digital public infrastructure, innovation economics, data governance, and India's technology ecosystem.",
    updatedAt: "2026-12-23",
    introduction: [
      "Technology never lands in a vacuum—its impact is shaped by institutions, market structure, public infrastructure, regulation, and geopolitical incentives.",
      "This universe is a space for policy briefs, research notes, and long-form essays examining how public institutions and technical ecosystems co-evolve, with particular attention to Digital Public Infrastructure (DPI) and India's technology trajectory.",
    ],
    honestyNote:
      "Content here represents independent reading, research summaries, and personal commentary rather than formal public-sector or think-tank employment.",
    perspective: {
      summary:
        "Digital public infrastructure shows that open protocols and thoughtful public-private boundaries can unlock scale that neither pure state monopolies nor closed private platforms achieve alone.",
      points: [
        {
          label: "Protocol-level public goods compound private innovation",
          epistemic: "opinion",
          body: "Open interoperable rails—such as identity, payments, and verifiable credentials—lower distribution friction for startups while raising baseline access across society.",
        },
        {
          label: "Good tech policy requires builders who understand institutional constraints",
          epistemic: "opinion",
          body: "Technologists often underestimate legal, fiscal, and implementation realities; policymakers often underestimate how quickly software architectures shift.",
        },
      ],
    },
    coreTopics: [
      {
        id: "tech-dpi",
        title: "Technology Policy & Digital Public Infrastructure",
        summary: "How governments design open digital rails and regulate emerging tech.",
        topics: [
          "Technology policy",
          "Digital public infrastructure",
          "AI policy",
          "Technology regulation",
          "Digital rights",
          "Data governance",
          "Public sector innovation",
        ],
      },
      {
        id: "econ-global",
        title: "Economics, Society & Global Competition",
        summary: "Macro incentives shaping innovation ecosystems and national capability.",
        topics: [
          "Economic policy",
          "Innovation policy",
          "Technology and society",
          "Global technology competition",
          "India's technology ecosystem",
        ],
      },
    ],
    researchNotes: [],
    projectsAndExperiments: [],
    deepDives: [],
    readingList: [
      {
        title: "Digital Public Infrastructure (DPI) Compendium",
        authorOrOrg: "G20 / UNDP",
        kind: "Framework",
        note: "Reference architecture and governance principles for population-scale open digital rails.",
      },
      {
        title: "The Entrepreneurial State",
        authorOrOrg: "Mariana Mazzucato",
        kind: "Book",
        note: "Examines the role of public R&D and mission-driven institutions in foundational technologies.",
      },
    ],
    currentlyExploring: [
      "Data governance trade-offs between sovereign AI compute, privacy protection, and startup velocity.",
      "How India's DPI stack (UPI, ONDC, Account Aggregator) informs open agentic commerce debates.",
    ],
    futureDirections: [
      "Publishing structured policy briefs pairing technical feasibility analysis with institutional trade-offs.",
    ],
    relatedSlugs: ["ai-governance", "startup-ecosystem", "consulting"],
  },

  /* ================================================= 10 CONSULTING & STRATEGY */
  {
    number: "10",
    slug: "consulting",
    path: "/pov/consulting",
    title: "Consulting & Strategy",
    short: "Consulting",
    category: "policy-strategy",
    icon: "briefcase",
    tone: "business",
    postureLabel: "Frameworks & applied GTM strategy",
    posture: "research",
    tagline:
      "Business strategy, technology consulting, GTM and revenue operations, AI adoption, competitive intelligence, and structured problem-solving.",
    updatedAt: "2026-12-23",
    introduction: [
      "Technical capability only creates durable enterprise value when it aligns with a company's business model, distribution channel, and operational bottlenecks.",
      "This universe brings together structured problem-solving frameworks, GTM and RevOps strategy, competitive intelligence teardowns, and practical playbooks for AI adoption inside real businesses.",
    ],
    honestyNote:
      "Applied work here connects directly to my GTM engineering and revenue-systems practice; broader strategy frameworks and market teardowns are clearly labeled as research and analysis.",
    perspective: {
      summary:
        "Most AI transformation initiatives stall because teams automate a broken process instead of redesigning the underlying decision and data flow.",
      points: [
        {
          label: "Map the revenue and decision loop before picking tools",
          epistemic: "experience",
          body: "In GTM and RevOps engagements, clarifying ICP signals, qualification rules, and CRM ownership unlocks far more leverage than stacking another SaaS seat.",
        },
        {
          label: "Consulting clarity is hypothesis-driven, not slide-driven",
          epistemic: "opinion",
          body: "Strong strategic analysis states the governing question, isolates the highest-leverage constraint, and specifies what evidence would overturn the recommendation.",
        },
      ],
    },
    coreTopics: [
      {
        id: "strategy-gtm",
        title: "Strategy, GTM & Revenue Operations",
        summary: "Connecting market positioning to repeatable revenue execution.",
        topics: [
          "Business strategy",
          "GTM strategy",
          "Revenue operations",
          "Market research",
          "Competitive intelligence",
          "Business models",
          "Strategic decision-making",
        ],
      },
      {
        id: "transformation-ai",
        title: "Technology Consulting & AI Adoption",
        summary: "Turning automation and AI into measurable operational efficiency.",
        topics: [
          "Technology consulting",
          "Digital transformation",
          "Business process automation",
          "Operational efficiency",
          "AI adoption",
        ],
      },
    ],
    researchNotes: [],
    projectsAndExperiments: [
      {
        id: "gtm-showcase-link",
        title: "GTM Engineering & Revenue Systems Showcase",
        summary: "Seven documented GTM and revenue systems covering research, enrichment, qualification, and outreach.",
        epistemic: "experience",
        status: "Published showcase",
        tags: ["gtm", "revops", "automation"],
        href: "/gtm",
      },
      {
        id: "revops-workbench-link",
        title: "REVFLOW — Revenue Operations Proof of Work",
        summary: "Interactive workbench demonstrating lifecycle governance, routing, and attribution hygiene.",
        epistemic: "project",
        status: "Interactive lab",
        tags: ["revops", "crm", "systems"],
        href: "/pow/revops-engineering",
      },
    ],
    deepDives: [],
    readingList: [
      {
        title: "Good Strategy Bad Strategy",
        authorOrOrg: "Richard Rumelt",
        kind: "Book",
        note: "The kernel of real strategy: diagnosis, guiding policy, and coherent action.",
      },
      {
        title: "7 Powers: The Foundations of Business Strategy",
        authorOrOrg: "Hamilton Helmer",
        kind: "Book",
        note: "Durable competitive moats (scale economies, network economies, counter-positioning, switching costs).",
      },
    ],
    currentlyExploring: [
      "ROI frameworks for enterprise AI agent adoption vs. deterministic workflow automation.",
      "Competitive intelligence pipelines combining public filings, hiring signals, and product changelogs.",
    ],
    futureDirections: [
      "Publishing structured consulting-style market breakdowns and GTM diagnostic teardowns.",
    ],
    relatedSlugs: ["startup-ecosystem", "product-engineering", "public-policy"],
    relatedSiteLinks: [
      { label: "GTM Engineering", to: "/gtm", note: "Flagship GTM & revenue systems showcase." },
      { label: "RevOps POW", to: "/pow/revops-engineering", note: "Interactive RevOps workbench." },
    ],
  },

  /* ============================================= 11 STARTUP & VC ECOSYSTEM */
  {
    number: "11",
    slug: "startup-ecosystem",
    path: "/pov/startup-ecosystem",
    title: "Startup & Venture Capital Ecosystem",
    short: "Startups & VC",
    category: "policy-strategy",
    icon: "rocket",
    tone: "outbound",
    postureLabel: "Ecosystem research & learning journal",
    posture: "learning",
    tagline:
      "A startup research journal and venture capital learning space exploring founders, PMF, VC mechanics, global & Indian ecosystems, and market analysis.",
    updatedAt: "2026-12-23",
    introduction: [
      "Understanding how enduring technology companies are formed, funded, and scaled makes you a sharper builder, operator, and strategist.",
      "This universe is my structured research journal into the startup and venture capital ecosystem—covering founder-market fit, product-market fit, VC fund mechanics, cap tables, term sheets, global and Indian startup ecosystems, and company breakdowns.",
    ],
    honestyNote:
      "Explicit positioning: I am not a venture capitalist or institutional investor. This universe is a public research journal and learning space—clearly separating independent study, market memos, and personal opinions from professional experience.",
    perspective: {
      summary:
        "Great startups usually combine an earned non-obvious insight about distribution or product with relentless execution velocity.",
      points: [
        {
          label: "Distribution is half the product in AI-era startups",
          epistemic: "opinion",
          body: "As building a first version gets faster, proprietary workflow lock-in, data loops, and sharp GTM execution increasingly separate durable companies from short-lived demos.",
        },
        {
          label: "Learning VC mechanics clarifies founder trade-offs",
          epistemic: "learning",
          body: "Studying fund math, ownership targets, dilution, and liquidation preferences explains why venture capital fits specific power-law business models and breaks others.",
        },
      ],
    },
    coreTopics: [
      {
        id: "startups-founders",
        title: "Startups & Founders",
        summary: "How early teams find truth, build conviction, and scale operations.",
        topics: [
          "Startup formation",
          "Founder-market fit",
          "Startup execution",
          "Product-market fit",
          "Business models",
          "Founder journeys",
          "Startup failures",
          "Scaling companies",
          "Startup operations",
        ],
      },
      {
        id: "venture-capital",
        title: "Venture Capital Fundamentals",
        summary: "How venture funds raise, evaluate, structure, and exit investments.",
        topics: [
          "VC fundamentals",
          "Investment thesis",
          "Fund structures",
          "Deal sourcing",
          "Due diligence",
          "Startup valuation",
          "Cap tables",
          "Term sheets",
          "Fundraising",
          "Portfolio construction",
          "Exit strategies",
        ],
      },
      {
        id: "ecosystems",
        title: "Global & Indian Startup Ecosystems",
        summary: "Accelerators, flagship firms, angels, and builder communities.",
        topics: [
          "Y Combinator",
          "Techstars",
          "Sequoia",
          "Andreessen Horowitz",
          "Global startup ecosystems",
          "Indian startup ecosystem",
          "Accelerator programs",
          "Angel investing",
          "Startup communities",
          "Emerging technology companies",
        ],
      },
      {
        id: "market-analysis",
        title: "Investment & Market Analysis",
        summary: "Sizing markets rigorously and writing structured company memos.",
        topics: [
          "Market sizing",
          "TAM, SAM, SOM",
          "Competitive landscapes",
          "Industry analysis",
          "Emerging technology trends",
          "Startup business models",
          "Investment memos",
          "Company breakdowns",
        ],
      },
    ],
    researchNotes: [],
    projectsAndExperiments: [],
    deepDives: [],
    readingList: [
      {
        title: "Venture Deals: Be Smarter Than Your Lawyer and Venture Capitalist",
        authorOrOrg: "Brad Feld & Jason Mendelson",
        kind: "Book",
        note: "Clear walkthrough of term sheets, economics, control provisions, and VC fund dynamics.",
      },
      {
        title: "Y Combinator Startup Library",
        authorOrOrg: "Y Combinator",
        kind: "Documentation",
        note: "Direct, tactical essays on talking to users, pricing, PMF, and early execution.",
      },
      {
        title: "The Power Law: Venture Capital and the Making of the New Future",
        authorOrOrg: "Sebastian Mallaby",
        kind: "Book",
        note: "History and economics of Silicon Valley venture capital and power-law portfolio math.",
      },
    ],
    currentlyExploring: [
      "Bottom-up TAM/SAM/SOM modeling vs. top-down market-sizing traps.",
      "How AI-native B2B startups in India and the US structure pricing (seat vs. usage vs. outcome).",
    ],
    futureDirections: [
      "Writing public practice investment memos and teardowns of AI infrastructure and GTM startups.",
    ],
    relatedSlugs: ["consulting", "product-engineering", "public-policy"],
    relatedSiteLinks: [
      { label: "GTM Engineering", to: "/gtm", note: "Applied GTM and revenue execution." },
      { label: "Founding Engineer POW", to: "/pow/founding-engineer", note: "Zero-to-one startup engineering." },
    ],
  },

  /* ============================================ 12 BLOCKCHAIN ENG & WEB3 */
  {
    number: "12",
    slug: "blockchain-engineering",
    path: "/pov/blockchain-engineering",
    title: "Blockchain Engineering & Web3",
    short: "Blockchain",
    category: "emerging-tech",
    icon: "blocks",
    tone: "measure",
    postureLabel: "Technical study & protocol notes",
    posture: "learning",
    tagline:
      "Technical study of distributed ledgers, Ethereum & EVM internals, Solidity, rollups, zero-knowledge proofs, security, and Web3 infrastructure.",
    updatedAt: "2026-12-23",
    introduction: [
      "Stripped of market hype, blockchain engineering is a fascinating branch of adversarial distributed systems: cryptographic state transitions, incentive-aligned consensus, verifiable execution, and programmable settlement.",
      "This universe documents my technical study of smart contracts, EVM architecture, Layer 2 rollups, zero-knowledge primitives, security invariants, and protocol design.",
    ],
    honestyNote:
      "Positioning: this is a technical study and protocol-analysis universe—not a claim of having audited or shipped mainnet DeFi protocols handling production TVL.",
    perspective: {
      summary:
        "Smart-contract engineering flips normal web assumptions: code is public, state is adversarial, and bugs are often irreversible.",
      points: [
        {
          label: "Security is an architectural primitive, not a pre-launch checklist",
          epistemic: "learning",
          body: "Reentrancy, oracle manipulation, and access-control bugs show why formal invariants, minimal attack surface, and strict state ordering matter so deeply on-chain.",
        },
        {
          label: "Zero-knowledge proofs extend far beyond crypto",
          epistemic: "hypothesis",
          body: "Verifiable computation and privacy-preserving credentials may end up being the most durable infrastructure contribution of the entire Web3 research wave.",
        },
      ],
    },
    coreTopics: [
      {
        id: "protocol-evm",
        title: "Protocol Fundamentals & EVM",
        summary: "How decentralized ledgers reach consensus and execute deterministic code.",
        topics: [
          "Blockchain fundamentals",
          "Distributed ledgers",
          "Smart contracts",
          "Ethereum",
          "Solidity",
          "EVM architecture",
          "Consensus mechanisms",
        ],
      },
      {
        id: "scaling-zk",
        title: "Scaling, Rollups & Zero-Knowledge",
        summary: "Expanding throughput while preserving cryptographic verifiability.",
        topics: [
          "Layer 1 and Layer 2",
          "Rollups",
          "Zero-knowledge proofs",
          "Web3 infrastructure",
          "Wallet architecture",
        ],
      },
      {
        id: "apps-security",
        title: "DeFi, Security & Token Economics",
        summary: "Mechanism design, decentralized applications, and adversarial security.",
        topics: [
          "DeFi",
          "Decentralized applications",
          "Blockchain security",
          "Token economics",
        ],
      },
    ],
    diagram: {
      title: "Modular Blockchain Stack (Study Model)",
      caption: "Separation of execution, settlement, consensus, and data availability in modern L1/L2 designs.",
      stages: [
        {
          id: "exec",
          step: "01",
          title: "Execution Layer",
          detail: "Runs smart-contract bytecode (EVM / L2 sequencers) and computes state diffs.",
          mechanisms: ["EVM opcodes", "Gas metering", "Rollup sequencers"],
        },
        {
          id: "prove",
          step: "02",
          title: "Proof & Settlement",
          detail: "Verifies state transitions via fraud proofs or validity (ZK) proofs on L1.",
          mechanisms: ["Optimistic challenges", "SNARK / STARK verifiers", "Bridge finality"],
        },
        {
          id: "consensus",
          step: "03",
          title: "Consensus & Data Availability",
          detail: "Orders transactions and guarantees state data remains retrievable for verification.",
          mechanisms: ["Proof of Stake", "Blob space / DA", "Fork-choice rules"],
        },
      ],
    },
    researchNotes: [],
    projectsAndExperiments: [],
    deepDives: [],
    readingList: [
      {
        title: "Mastering Ethereum",
        authorOrOrg: "Andreas M. Antonopoulos & Gavin Wood",
        kind: "Book",
        note: "Comprehensive technical foundation on EVM execution, cryptography, and smart contracts.",
      },
      {
        title: "Ethereum.org Developer Documentation",
        authorOrOrg: "Ethereum Foundation",
        kind: "Documentation",
        note: "Up-to-date specs on Proof of Stake, rollups, account abstraction, and EVM internals.",
      },
    ],
    currentlyExploring: [
      "How optimistic rollups vs. ZK rollups trade off latency, proof cost, and EVM equivalence.",
      "Account abstraction and programmable wallet architectures for autonomous agent payments.",
    ],
    futureDirections: [
      "Small Foundry-tested Solidity contract experiments focused on invariant testing and security.",
    ],
    relatedSlugs: ["distributed-systems", "web4", "system-design"],
  },

  /* ============================================ 13 WEB4 & EMERGING INTERNET */
  {
    number: "13",
    slug: "web4",
    path: "/pov/web4",
    title: "Web4 & Emerging Internet",
    short: "Web4",
    category: "emerging-tech",
    icon: "globe",
    tone: "discovery",
    postureLabel: "Exploratory thesis & hypotheses",
    posture: "hypothesis",
    tagline:
      "Exploring the emerging AI-native internet: autonomous agents, agent-to-agent protocols, trust infrastructure, and human-AI digital ecosystems.",
    updatedAt: "2026-12-23",
    introduction: [
      "\"Web4\" is not an established industry standard—different researchers, founders, and policy bodies use the label to describe overlapping shifts toward an AI-native, agent-mediated, ambient internet.",
      "This universe is an exploratory research space tracking the real building blocks emerging today (MCP, A2A, WebMCP, verifiable identity, machine-readable sites) alongside open hypotheses about machine-to-machine economies and human-AI collaboration.",
    ],
    honestyNote:
      "Important epistemic disclaimer: Web4 is an evolving and inconsistently defined concept, not an agreed specification. Everything here explicitly distinguishes existing protocols, active research, hypotheses, and personal predictions.",
    perspective: {
      summary:
        "Whether or not the \"Web4\" label sticks, websites are already shifting from purely human-rendered pages to dual-surface systems consumed by both people and autonomous agents.",
      points: [
        {
          label: "Existing reality: dual-surface agent-readable web",
          epistemic: "project",
          body: "Standards and conventions like Markdown twins, OpenAPI, llms.txt, MCP, and A2A already work today—this portfolio itself ships those surfaces live.",
        },
        {
          label: "Emerging research: identity, delegation, and trust for agents",
          epistemic: "research",
          body: "When an agent acts on a user's behalf across services, classic cookie sessions break down. Scoped delegation, cryptographic provenance, and verifiable audit trails are active unsolved problems.",
        },
        {
          label: "Hypothesis: machine-to-machine micro-settlement",
          epistemic: "hypothesis",
          body: "If agents routinely discover, verify, and pay for specialized tools or data feeds, lightweight programmatic settlement rails could bridge AI workflows and decentralized infrastructure.",
        },
      ],
    },
    coreTopics: [
      {
        id: "agent-native-web",
        title: "AI-Native & Agentic Internet",
        summary: "How software agents discover, negotiate, and act across web services.",
        topics: [
          "AI-native internet",
          "Autonomous agents",
          "Agent-to-agent communication",
          "Intelligent digital ecosystems",
          "Emerging internet architectures",
        ],
      },
      {
        id: "trust-economies",
        title: "Trust, Identity & Machine Economies",
        summary: "Verification, decentralized AI, and autonomous coordination.",
        topics: [
          "Identity and trust infrastructure",
          "Decentralized AI",
          "Machine-to-machine economies",
          "Autonomous organizations",
        ],
      },
      {
        id: "human-spatial",
        title: "Human-AI Collaboration & Spatial Computing",
        summary: "New interaction surfaces beyond flat browser tabs.",
        topics: [
          "Human-AI collaboration",
          "Spatial and immersive computing",
        ],
      },
    ],
    researchNotes: [],
    projectsAndExperiments: [
      {
        id: "agent-ready-portfolio",
        title: "Agent-Readable Portfolio Surfaces (MCP, A2A, WebMCP, Markdown Twins)",
        summary: "Concrete live implementation of dual human/agent surfaces on ayushrai.site: `.md` twins, `/api/mcp`, `/api/a2a`, `/.well-known/agent-card.json`, and `/webmcp.js`.",
        epistemic: "project",
        status: "Shipped in production",
        tags: ["mcp", "a2a", "webmcp", "agent-web"],
        href: "/developers",
      },
    ],
    deepDives: [],
    readingList: [
      {
        title: "Model Context Protocol (MCP) Specification",
        authorOrOrg: "Anthropic / Open Source",
        kind: "Spec",
        note: "Standardized protocol for connecting LLM applications to tools, resources, and structured context.",
      },
      {
        title: "Agent2Agent (A2A) Protocol Specification",
        authorOrOrg: "Google / Open Source",
        kind: "Spec",
        note: "Interoperability specification for discovery (Agent Cards) and task exchange between autonomous agents.",
      },
    ],
    currentlyExploring: [
      "Practical patterns for agent discovery (`/.well-known/ard.json`, Agent Cards, Server Cards, WebMCP).",
      "Where cryptographic identity and scoped OAuth delegation intersect for autonomous web agents.",
    ],
    futureDirections: [
      "Documenting concrete experiments in agent-to-agent discovery and verified tool delegation.",
    ],
    relatedSlugs: ["blockchain-engineering", "ai-governance", "ai-evals"],
    relatedSiteLinks: [
      { label: "Developer & Agent API", to: "/developers", note: "Live MCP, A2A, and Markdown twin specs." },
      { label: "Agentic AI POW", to: "/pow/agentic-ai", note: "Deterministic agent-control lab." },
    ],
  },
];

/** Look up a knowledge universe by its URL slug. */
export function getKnowledgeUniverse(slug: string): KnowledgeUniverse | undefined {
  return knowledgeUniverses.find((u) => u.slug === slug);
}

/** Cached category groupings so nav menus and indexes do not re-filter on every render. */
const CACHED_UNIVERSES_BY_CATEGORY: readonly {
  category: UniverseCategory;
  universes: readonly KnowledgeUniverse[];
}[] = universeCategories.map((category) => ({
  category,
  universes: knowledgeUniverses.filter((u) => u.category === category.id),
}));

/** Group knowledge universes by navigation category in display order. */
export function knowledgeUniversesByCategory(): readonly {
  category: UniverseCategory;
  universes: readonly KnowledgeUniverse[];
}[] {
  return CACHED_UNIVERSES_BY_CATEGORY;
}

/** Render a clean Markdown twin body for one knowledge universe (for `.md` and `?agent=1`). */
export function renderKnowledgeUniverseMarkdown(universe: KnowledgeUniverse): string {
  const lines: string[] = [
    `> **Posture:** ${universe.postureLabel} (${EPISTEMIC_LABELS[universe.posture]})`,
    `> ${universe.honestyNote}`,
    "",
    "## Introduction",
    "",
    ...universe.introduction.flatMap((p) => [p, ""]),
    "## My Perspective",
    "",
    universe.perspective.summary,
    "",
    ...universe.perspective.points.map(
      (pt) => `- **${pt.label}** _(${EPISTEMIC_LABELS[pt.epistemic]})_: ${pt.body}`,
    ),
    "",
  ];

  if (universe.experienceHighlights && universe.experienceHighlights.length > 0) {
    lines.push("## Experience & Contributions", "");
    for (const exp of universe.experienceHighlights) {
      lines.push(`### ${exp.role} — ${exp.organization} (${exp.period})`, "", exp.scope, "");
      for (const b of exp.bullets) {
        lines.push(`- ${b}`);
      }
      lines.push("");
    }
  }

  lines.push("## Core Topics", "");
  for (const group of universe.coreTopics) {
    lines.push(`### ${group.title}`, "", group.summary, "");
    for (const topic of group.topics) {
      lines.push(`- ${topic}`);
    }
    lines.push("");
  }

  if (universe.researchNotes.length > 0) {
    lines.push("## Research & Notes", "");
    for (const note of universe.researchNotes) {
      lines.push(
        `### ${note.title} (${note.publishedAt} · ${note.readingMinutes} min · ${EPISTEMIC_LABELS[note.epistemic]})`,
        "",
        note.summary,
        "",
        ...note.body.flatMap((p) => [p, ""]),
      );
    }
  }

  if (universe.projectsAndExperiments.length > 0) {
    lines.push("## Projects & Experiments", "");
    for (const item of universe.projectsAndExperiments) {
      const link = item.href ? ` ([link](${item.href}))` : "";
      lines.push(`- **${item.title}** (${item.status}): ${item.summary}${link}`);
    }
    lines.push("");
  }

  if (universe.readingList.length > 0) {
    lines.push("## Reading List", "");
    for (const res of universe.readingList) {
      lines.push(`- **${res.title}** — ${res.authorOrOrg} (${res.kind}): ${res.note}`);
    }
    lines.push("");
  }

  lines.push("## Currently Exploring", "");
  for (const item of universe.currentlyExploring) {
    lines.push(`- ${item}`);
  }
  lines.push("", "## Future Directions", "");
  for (const item of universe.futureDirections) {
    lines.push(`- ${item}`);
  }

  return lines.join("\n").trim();
}
