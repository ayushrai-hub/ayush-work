/**
 * AI Engineering Professional Experience page content (`/ai-engineering/experience`).
 *
 * Roles, highlights, capability groups, and proof pointers for the AI Engineering
 * microsite. Task-volume figures are role-attributed and must not be summed as if
 * they were independent production deployments. Education GPA comes from education.ts.
 *
 * Connects to:
 * - AiEngineeringExperiencePage; aiEngineeringNav
 * - experience.ts (site-wide roles); UniversalProjectShowcase for OpenAI-RLHF
 * - Markdown twin via renderAiEngineeringExperienceBody
 */
import { education } from "../portfolio/education";
import { person } from "../core/person";
import type { UniversalProjectCard } from "../core/universalProject";

/** One professional highlight chip under the hero. */
export interface AiExpHighlight {
  value: string;
  label: string;
  attribution: string;
}

/** One expandable role on the experience timeline. */
export interface AiExpRole {
  id: string;
  number: string;
  organization: string;
  title: string;
  duration: string;
  category: string;
  tone: string;
  summary: string;
  contributions: readonly string[];
  capabilities: readonly string[];
  tools: readonly string[];
  evidenceLinks: readonly { href: string; label: string; external?: boolean }[];
  /** Clarifies employment vs contract vs client program. */
  relationshipNote: string;
}

/** Colored contribution theme card. */
export interface AiExpThemeCard {
  title: string;
  summary: string;
  tone: string;
  href: string;
  linkLabel: string;
}

/** Capability category on the experience page. */
export interface AiExpCapabilityGroup {
  title: string;
  items: readonly string[];
}

/** Hero + timeline + supporting sections for /ai-engineering/experience. */
export const aiEngineeringExperience = {
  path: "/ai-engineering/experience",
  title: "Professional Experience",
  eyebrow: "AI Engineering",
  dek:
    "Building, evaluating, and improving AI systems across LLM evaluation, RLHF, benchmark engineering, agentic workflows, and applied AI infrastructure.",
  positioning:
    "AI Evaluation Engineer with hands-on experience across frontier LLM programs, coding and agentic benchmarks, post-training workflows, evaluation infrastructure, and reviewer quality leadership.",
  highlights: [
    {
      value: "6,500+",
      label: "Combined evaluation and training tasks",
      attribution: "Across Outlier and Caudal AI / Snorkel programs (role-attributed totals; not double-counted production deploys).",
    },
    {
      value: "1,500+",
      label: "Tasks delivered and reviewed",
      attribution: "Caudal AI / Snorkel AI projects.",
    },
    {
      value: "5,000+",
      label: "LLM training and evaluation tasks",
      attribution: "Outlier AI contract programs.",
    },
    {
      value: "193",
      label: "Automated unittest-backed evaluation tasks",
      attribution: "OpenAI-RLHF public archive.",
    },
    {
      value: "65",
      label: "Multi-turn preference comparison tasks",
      attribution: "OpenAI-RLHF public archive.",
    },
    {
      value: "260+",
      label: "Indexed evaluation tasks",
      attribution: "OpenAI-RLHF public archive.",
    },
  ] as const satisfies readonly AiExpHighlight[],
  roles: [
    {
      id: "caudal-snorkel",
      number: "01",
      organization: "Caudal AI / Snorkel AI Projects",
      title: "AI Evaluation Engineer & Senior Reviewer",
      duration: "2026 – Present",
      category: "AI evaluation · Reviewer leadership",
      tone: "gtm-stage--intel",
      summary:
        "Working on AI evaluation and training programs across coding, reasoning, LLM evaluation, and structured data-quality workflows.",
      contributions: [
        "Delivered and reviewed 1,500+ evaluation and training tasks across multiple projects and technology stacks.",
        "Served in senior reviewer and leadership responsibilities, reviewing contributor work and resolving ambiguous evaluation cases.",
        "Worked with task specifications, evaluation criteria, reviewer guidelines, preference judgments, quality checks, and dataset validation.",
        "Translated ambiguous requirements into actionable review standards.",
        "Supported reviewer calibration and quality control.",
        "Identified recurring error patterns and edge cases to improve consistency before task delivery.",
      ],
      capabilities: [
        "LLM Evaluation",
        "RLHF",
        "Preference Ranking",
        "Dataset Quality",
        "Reviewer Calibration",
        "Quality Control",
        "Python",
      ],
      tools: ["Python", "Evaluation rubrics", "Preference panels", "QC workflows"],
      evidenceLinks: [
        { href: "/ai-engineering/llm-evaluation", label: "LLM evaluation dossier" },
        { href: "/ai-engineering/rlhf", label: "RLHF evidence" },
        { href: "/pow/ai-benchmark", label: "EVALFORGE lab" },
      ],
      relationshipNote:
        "Contract / program work on Snorkel-related evaluation projects through Caudal AI. Not presented as direct employment by Snorkel AI.",
    },
    {
      id: "wootzapp",
      number: "02",
      organization: "WootzApp",
      title: "Benchmark Engineer & RL Infrastructure Engineer",
      duration: "January 2026 – April 2026",
      category: "Benchmark · RL infrastructure",
      tone: "gtm-stage--discovery",
      summary:
        "Worked on benchmarking and evaluation infrastructure for Slack-based reinforcement learning workflows, using controlled browser-based environments to assess agent behavior and end-to-end task completion.",
      contributions: [
        "Built benchmarking and evaluation workflows for browser-based RL tasks.",
        "Worked across task specifications, execution environments, expected behavior, validation, and structured assessment.",
        "Contributed to benchmark engineering, agent evaluation, browser automation, and RL data infrastructure.",
        "Worked on technical systems used to generate and evaluate agent trajectories.",
        "Contributed to security-conscious evaluation workflows, including OWASP-related considerations.",
      ],
      capabilities: [
        "Benchmark Engineering",
        "Agent Evaluation",
        "Browser Automation",
        "RL Infrastructure",
        "Task Validation",
        "Security",
      ],
      tools: ["Browser automation", "Task specs", "Validation harnesses", "RL data pipelines"],
      evidenceLinks: [
        { href: "/pow/ai-benchmark", label: "Benchmark engineering POW" },
        { href: "/ai-engineering/agents", label: "Agent evaluation dossier" },
        { href: "/pow/agentic-ai", label: "ORBIT agent lab" },
      ],
      relationshipNote: "Employment at WootzApp for benchmark and RL infrastructure engineering.",
    },
    {
      id: "outlier-genai",
      number: "03",
      organization: "Outlier AI",
      title: "Generative AI Engineer",
      duration: "August 2025 – December 2025",
      category: "Contract LLM evaluation",
      tone: "gtm-stage--outbound",
      summary:
        "Worked on LLM training and evaluation programs across coding, reasoning, and AI-assistance workflows.",
      contributions: [
        "Completed and reviewed 5,000+ LLM training and evaluation tasks.",
        "Worked extensively with Python and JavaScript/TypeScript.",
        "Executed RLHF and SFT workflows.",
        "Evaluated model outputs for correctness, reasoning quality, instruction adherence, code quality, and failure modes.",
        "Performed senior reviewer and team-lead responsibilities.",
        "Used structured evaluation criteria to maintain quality and consistency.",
      ],
      capabilities: [
        "Generative AI",
        "RLHF",
        "SFT",
        "LLM Evaluation",
        "Python",
        "JavaScript",
        "TypeScript",
        "Reviewer Leadership",
      ],
      tools: ["Python", "JavaScript", "TypeScript", "Prompting", "Preference review"],
      evidenceLinks: [
        { href: "/experience#outlier-genai", label: "Site experience record" },
        { href: "/ai-engineering/rlhf", label: "RLHF dossier" },
        { href: "https://github.com/ayushrai-hub/OpenAI-RLHF", label: "OpenAI-RLHF archive", external: true },
      ],
      relationshipNote:
        "Contract evaluation contributor through Outlier. Frontier labs are not the employer.",
    },
    {
      id: "focdot-sde-ai",
      number: "04",
      organization: "FoCDoT Technologies Pvt. Ltd.",
      title: "AI Engineer",
      duration: "April 2023 – September 2025",
      category: "Full-time AI engineering",
      tone: "gtm-stage--business",
      summary:
        "Built AI systems while contributing to LLM evaluation, RLHF data, benchmark development, and quality workflows for client programs.",
      contributions: [
        "Built AI systems and contributed to production-oriented engineering projects.",
        "Owned and supported LLM evaluation, RLHF data, benchmark, and quality workflows.",
        "Worked on client programs, including 2,000+ tasks and dataset units for Turing-related work.",
        "Designed and maintained evaluation rubrics, task specifications, reference solutions, and review workflows.",
        "Developed quality-control processes and evaluation standards.",
      ],
      capabilities: [
        "AI Engineering",
        "LLM Evaluation",
        "RLHF",
        "Benchmark Development",
        "Python",
        "Machine Learning",
        "Quality Engineering",
      ],
      tools: ["Python", "ML tooling", "Rubrics", "QC processes"],
      evidenceLinks: [
        { href: "/experience#focdot-sde-ai", label: "Site experience record" },
        { href: "/ai-engineering/llm-evaluation", label: "Evaluation dossier" },
        { href: "/ai-engineering/data", label: "Data & Projects" },
      ],
      relationshipNote:
        "Full-time SDE / AI Engineer at FoCDoT. Turing-related volumes refer to client program work, not direct Turing employment.",
    },
  ] as const satisfies readonly AiExpRole[],
  themes: [
    {
      title: "LLM Evaluation & Quality Engineering",
      summary:
        "Rubric grading, failure taxonomy, and quality gates for fluent model outputs that still break under real checks.",
      tone: "gtm-stage--intel",
      href: "/ai-engineering/llm-evaluation",
      linkLabel: "Evaluation dossier",
    },
    {
      title: "RLHF & Preference Optimization",
      summary:
        "Pairwise preference, tie adjudication, and preference-shaped review loops with explicit criteria.",
      tone: "gtm-stage--agents",
      href: "/ai-engineering/rlhf",
      linkLabel: "RLHF evidence",
    },
    {
      title: "Benchmark & Evaluation Infrastructure",
      summary:
        "Task design, reference solutions, test harnesses, and scoring labs such as EVALFORGE.",
      tone: "gtm-stage--discovery",
      href: "/pow/ai-benchmark",
      linkLabel: "Benchmark lab",
    },
    {
      title: "Agentic AI Evaluation",
      summary:
        "Typed tools, approval boundaries, and deterministic failure labs for agent controllers.",
      tone: "gtm-stage--outbound",
      href: "/ai-engineering/agents",
      linkLabel: "Agents dossier",
    },
    {
      title: "Dataset Development & Validation",
      summary:
        "Task specs, planted-defect thinking, schema checks, and dataset quality review.",
      tone: "gtm-stage--measure",
      href: "/ai-engineering/data",
      linkLabel: "Data & Projects",
    },
    {
      title: "Reviewer Calibration & Quality Leadership",
      summary:
        "Senior review, ambiguous-case resolution, and calibration habits that keep contributors consistent.",
      tone: "gtm-stage--slate",
      href: "/ai-engineering/skills",
      linkLabel: "Skills & Tools",
    },
    {
      title: "Applied AI Engineering",
      summary:
        "Grounded extraction, scoring engines, and product backends where models propose and software decides.",
      tone: "gtm-stage--business",
      href: "/ai-engineering/llm-systems",
      linkLabel: "LLM systems",
    },
    {
      title: "AI Systems & Infrastructure",
      summary:
        "APIs, vector stores, MCP surfaces, and deployable services around evaluation and product work.",
      tone: "gtm-stage--slate",
      href: "/ai-engineering/skills",
      linkLabel: "Infrastructure skills",
    },
  ] as const satisfies readonly AiExpThemeCard[],
  capabilityGroups: [
    {
      title: "LLM Evaluation",
      items: [
        "RLHF",
        "SFT",
        "Preference Ranking",
        "Pairwise Evaluation",
        "Model Evaluation",
        "Agent Evaluation",
        "Error Analysis",
        "Human Feedback",
      ],
    },
    {
      title: "Benchmark Engineering",
      items: [
        "Coding and Agentic Benchmarks",
        "Task Design",
        "Reference Solutions",
        "Test Harnesses",
        "Evaluation Infrastructure",
        "Automated Validation",
      ],
    },
    {
      title: "Quality & Leadership",
      items: [
        "QC",
        "Reviewer Calibration",
        "Senior Review",
        "Team Leadership",
        "Reviewer Coaching",
        "Quality Metrics",
        "Escalations",
      ],
    },
    {
      title: "AI / LLM Engineering",
      items: [
        "LLMs",
        "RAG",
        "LangGraph",
        "LangChain",
        "OpenAI API",
        "Anthropic API",
        "Prompt Engineering",
        "Sentence-Transformers",
      ],
    },
    {
      title: "Programming",
      items: ["Python", "JavaScript", "TypeScript", "SQL", "PyTorch", "unittest"],
    },
    {
      title: "Engineering & Infrastructure",
      items: [
        "FastAPI",
        "Docker",
        "PostgreSQL",
        "MongoDB",
        "Qdrant",
        "React",
        "Next.js",
        "Node.js",
        "Git",
        "MCP",
      ],
    },
  ] as const satisfies readonly AiExpCapabilityGroup[],
  cta: {
    heading: "Let's build and evaluate better AI systems.",
    description:
      "I'm interested in working with teams building reliable LLM systems, evaluation infrastructure, benchmarks, agentic systems, and applied AI products.",
    resumeUrl: person.resumeUrl,
    linkedinUrl: person.primaryProfiles.linkedin,
    projectsHref: "/ai-engineering/data",
    contactHref: "/contact",
  },
  /** Verified OpenAI-RLHF archive figures (repository-stated; not production deploys). */
  rlhfProofPoints: [
    "Organized a 1,400+ file LLM evaluation repository.",
    "Built 193 automated unittest-backed evaluation tasks.",
    "Developed 65 multi-turn preference comparison tasks.",
    "Created task manifests, batch execution, structure validation, automated test runners, and JSONL export workflows.",
    "Indexed 260+ evaluation tasks.",
  ] as const,
} as const;

/** Education card sourced from the published education record (GPA unchanged). */
export function aiExpEducation() {
  const degree = education.find((item) => item.slug === "lncts-btech-cse");
  return {
    institution: degree?.institution ?? "Lakshmi Narain College of Technology and Science",
    location: degree?.location ?? "Bhopal, India",
    degree: degree?.degree ?? "B.Tech Computer Science Engineering",
    duration: "September 2020 – July 2024",
    grade: degree?.grade ?? "8.44/10.0 CGPA",
  };
}

/** OpenAI-RLHF proof card for UniversalProjectShowcase (canonical public archive). */
export const openaiRlhfShowcaseCard: UniversalProjectCard = {
  id: "openai-rlhf",
  title: "OpenAI-RLHF — LLM Code Evaluation & Benchmark Infrastructure",
  categoryLabel: "Evaluation archive",
  status: "Local repo",
  problem:
    "Coding tasks and A/B completions need checkable structure before preference or scoring work can be trusted.",
  solution:
    "Public archive organizing evaluation tasks with unittest-backed checks, multi-turn preference comparisons, manifests, batch runners, structure validation, and JSONL export. Not a reward-model trainer or PPO/DPO loop.",
  technologies: ["Python", "unittest", "Selenium", "PyTorch", "OpenAI API"],
  href: "/ai-engineering/rlhf",
  githubUrl: "https://github.com/ayushrai-hub/OpenAI-RLHF",
  imageAlt: "No product screenshot is bundled for OpenAI-RLHF; open the repository for artifacts.",
  workflowSlug: undefined,
  tone: "gtm-stage--intel",
  secondaryHref: "/pow/ai-benchmark",
  secondaryLabel: "EVALFORGE lab",
};

/** Markdown twin body for /ai-engineering/experience.md. */
export function renderAiEngineeringExperienceBody(): string {
  const edu = aiExpEducation();
  const lines: string[] = [
    aiEngineeringExperience.dek,
    "",
    aiEngineeringExperience.positioning,
    "",
    "## Highlights",
    "",
    ...aiEngineeringExperience.highlights.map(
      (item) => `- **${item.value}** — ${item.label} (${item.attribution})`,
    ),
    "",
    "## Professional experience",
    "",
  ];
  for (const role of aiEngineeringExperience.roles) {
    lines.push(
      `### ${role.number} ${role.organization} — ${role.title}`,
      "",
      `*${role.duration} · ${role.category}*`,
      "",
      role.summary,
      "",
      role.relationshipNote,
      "",
      "**Contributions**",
      "",
      ...role.contributions.map((item) => `- ${item}`),
      "",
      `**Capabilities:** ${role.capabilities.join(", ")}`,
      "",
    );
  }
  lines.push(
    "## What I've worked on across these roles",
    "",
    ...aiEngineeringExperience.themes.map(
      (theme) => `- **[${theme.title}](${theme.href})** — ${theme.summary}`,
    ),
    "",
    "## Proof of engineering work",
    "",
    `### ${openaiRlhfShowcaseCard.title}`,
    "",
    openaiRlhfShowcaseCard.problem,
    "",
    openaiRlhfShowcaseCard.solution,
    "",
    `- Repository: ${openaiRlhfShowcaseCard.githubUrl}`,
    "",
    "## Education",
    "",
    `**${edu.institution}** — ${edu.degree}`,
    "",
    `${edu.duration} · ${edu.grade}`,
    "",
    "## Engineering capabilities",
    "",
  );
  for (const group of aiEngineeringExperience.capabilityGroups) {
    lines.push(`### ${group.title}`, "", ...group.items.map((item) => `- ${item}`), "");
  }
  return lines.join("\n").trimEnd();
}
