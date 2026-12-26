/**
 * Barrel export and universe metadata for the RL Environment Engineer universe.
 *
 * Purpose: single entry point for universe identity, routes, navigation, and seed
 * datasets consumed by the layout, context store, pages, search index, and Markdown twins.
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx`
 * - `src/components/rl-env/RlEnvLayout.tsx`
 * - `src/content/domains/engineeringDomains.ts`, `src/lib/publicRoutes.ts`, `src/lib/agent/markdown.ts`
 */

export * from "./types";
export { initialDevelopmentStages } from "./stages";
export { initialRlSkills } from "./skills";
export { initialRlTools } from "./tools";
export { initialRlProjects } from "./projects";
export { engineeringWorkflows } from "./workflows";
export { initialSkillsAssessment, initialRoadmapWeeks } from "./roadmap";
export { targetCompanies, targetRoles, initialJobApplications } from "./career";
export { initialTechnicalNotes } from "./notes";

/** Canonical root path for the RL Environment Engineer universe. */
export const RL_ENV_BASE_PATH = "/rl-environment-engineer";

/** Core universe positioning metadata. */
export const rlEnvMeta = {
  name: "RL Environment Engineer",
  short: "RL Env",
  brand: "Ayush Rai / RL Environment Engineer",
  path: RL_ENV_BASE_PATH,
  updatedAt: "2026-12-27",
  tagline:
    "Personal engineering command center for mastering reinforcement learning environments, agentic sandboxes, verifiable benchmarks, distributed rollout infrastructure, and LLM post-training systems.",
  description:
    "An execution-oriented engineering system turning RL Environment Engineering from an area of focus into tracked stages, verifiable skills, containerized environments, distributed rollout pipelines, and interview-ready proof of work.",
  careerObjective:
    "Become a production-grade RL Environment Engineer capable of designing, hardening, scaling, and instrumenting verifiable agent and LLM post-training environments for frontier AI labs and agentic AI teams.",
  coreDisciplines: [
    "MDP & RL Foundations",
    "Environment Architecture & Determinism",
    "Agentic Tool, Terminal & Browser Sandboxes",
    "Verifiable Benchmarks & Anti-Reward-Hacking",
    "Distributed Rollout Infrastructure (Ray / K8s)",
    "LLM Post-Training (RLVR / GRPO / vLLM)",
  ],
  relatedUniverses: [
    { label: "AI Engineering", to: "/ai-engineering", note: "LLM evaluation, agents, RAG, and hiring dossier." },
    { label: "AI Evals Universe", to: "/pov/ai-evals", note: "Verified evaluation experience, rubrics, and Harbor/Terminal-Bench." },
    { label: "Inference Engineering", to: "/pov/inference-engineering", note: "vLLM, SGLang, KV caching, and rollout serving notes." },
    { label: "Distributed Systems", to: "/pov/distributed-systems", note: "Queues, consensus, fault tolerance, and observability." },
    { label: "AI Benchmark POW", to: "/pow/ai-benchmark", note: "EVALFORGE statistical evaluation lab." },
    { label: "Agentic AI POW", to: "/pow/agentic-ai", note: "ORBIT deterministic agent-control simulation." },
    { label: "ML Engineering POW", to: "/pow/ml-engineer", note: "ML lifecycle simulation and project links." },
  ],
} as const;

/** Navigation items for the RL Environment Engineer microsite header. */
export const rlEnvNavItems = [
  { to: RL_ENV_BASE_PATH, label: "Overview", end: true },
  { to: `${RL_ENV_BASE_PATH}/stages`, label: "Stages", end: false },
  { to: `${RL_ENV_BASE_PATH}/skills`, label: "Skills", end: false },
  { to: `${RL_ENV_BASE_PATH}/tools`, label: "Tools", end: false },
  { to: `${RL_ENV_BASE_PATH}/projects`, label: "Projects", end: false },
  { to: `${RL_ENV_BASE_PATH}/workflows`, label: "Workflows", end: false },
  { to: `${RL_ENV_BASE_PATH}/roadmap`, label: "Roadmap", end: false },
  { to: `${RL_ENV_BASE_PATH}/workspace`, label: "Daily", end: false },
  { to: `${RL_ENV_BASE_PATH}/career`, label: "Career", end: false },
  { to: `${RL_ENV_BASE_PATH}/notes`, label: "Notes", end: false },
] as const;

/** Static sub-routes of this universe for prerendering and sitemap generation. */
export const rlEnvStaticRoutes: readonly string[] = [
  RL_ENV_BASE_PATH,
  `${RL_ENV_BASE_PATH}/stages`,
  `${RL_ENV_BASE_PATH}/skills`,
  `${RL_ENV_BASE_PATH}/tools`,
  `${RL_ENV_BASE_PATH}/projects`,
  `${RL_ENV_BASE_PATH}/workflows`,
  `${RL_ENV_BASE_PATH}/roadmap`,
  `${RL_ENV_BASE_PATH}/workspace`,
  `${RL_ENV_BASE_PATH}/career`,
  `${RL_ENV_BASE_PATH}/notes`,
];
