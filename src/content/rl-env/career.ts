/**
 * Seed data for the Company & Career Readiness Workspace.
 *
 * Purpose: organize target companies across 6 sectors, define 9 target role profiles
 * for the evidence-driven Role-Readiness Matrix, and initialize a clean job application
 * tracker (no fabricated applications or fake readiness scores).
 *
 * Connects to:
 * - `src/content/rl-env/types.ts` (`TargetCompany`, `TargetRole`, `JobApplication`)
 * - `src/pages/rl-env/RlEnvCareerPage.tsx`
 */
import type { JobApplication, TargetCompany, TargetRole } from "./types";

/** Target companies grouped by the 6 required categories. */
export const targetCompanies: readonly TargetCompany[] = [
  /* ── Frontier AI Labs ─────────────────────────────────────────────────── */
  {
    id: "anthropic",
    name: "Anthropic",
    category: "frontier-labs",
    focus: "Frontier models, computer-use & coding RL environments, alignment & evaluation infrastructure.",
    careersUrl: "https://www.anthropic.com/careers",
    relevantRoles: ["RL Environment Engineer", "Research Engineer", "Post-training Engineer", "AI Evaluation Engineer"],
    environmentStack: ["Python", "Docker", "Kubernetes", "Sandboxed Coding/OS Envs", "RLVR"],
  },
  {
    id: "openai",
    name: "OpenAI",
    category: "frontier-labs",
    focus: "Reasoning & agentic post-training, verifiable coding/terminal environments, large-scale evals.",
    careersUrl: "https://openai.com/careers",
    relevantRoles: ["RL Environment Engineer", "RL Infrastructure Engineer", "Post-training Engineer", "Benchmark Engineer"],
    environmentStack: ["Python", "Ray", "Kubernetes", "PyTorch", "Container Sandboxes"],
  },
  {
    id: "deepmind",
    name: "Google DeepMind",
    category: "frontier-labs",
    focus: "RL foundations, Gemini post-training environments, MuJoCo/simulation, and capability evaluations.",
    careersUrl: "https://deepmind.google/about/careers/",
    relevantRoles: ["Research Engineer", "RL Engineer", "Simulation Engineer", "AI Evaluation Engineer"],
    environmentStack: ["Python", "C++", "MuJoCo", "JAX/PyTorch", "Distributed Rollouts"],
  },
  {
    id: "xai",
    name: "xAI",
    category: "frontier-labs",
    focus: "High-throughput RL post-training, coding/reasoning verifiable environments, and cluster infra.",
    careersUrl: "https://x.ai/careers",
    relevantRoles: ["RL Environment Engineer", "RL Infrastructure Engineer", "Post-training Engineer"],
    environmentStack: ["Python", "Rust", "Kubernetes", "Distributed RL", "Sandboxing"],
  },

  /* ── AI Infrastructure ────────────────────────────────────────────────── */
  {
    id: "anyscale",
    name: "Anyscale",
    category: "ai-infrastructure",
    focus: "Ray ecosystem, RLlib, distributed rollout compute, and scalable post-training infrastructure.",
    careersUrl: "https://www.anyscale.com/careers",
    relevantRoles: ["RL Infrastructure Engineer", "Research Engineer"],
    environmentStack: ["Ray", "RLlib", "Kubernetes", "Python", "vLLM"],
  },
  {
    id: "modal",
    name: "Modal",
    category: "ai-infrastructure",
    focus: "Sub-second serverless container sandboxes heavily used for RL code execution and agent evals.",
    careersUrl: "https://modal.com/careers",
    relevantRoles: ["RL Infrastructure Engineer", "Agent Environment Engineer"],
    environmentStack: ["Containers", "Sandboxing", "Rust", "Python", "Observability"],
  },
  {
    id: "e2b",
    name: "E2B",
    category: "ai-infrastructure",
    focus: "Firecracker microVM sandboxes built specifically for AI agent code execution and RL environments.",
    careersUrl: "https://e2b.dev/careers",
    relevantRoles: ["Agent Environment Engineer", "RL Infrastructure Engineer"],
    environmentStack: ["Firecracker", "Docker", "Sandboxing", "Python", "TypeScript"],
  },

  /* ── Robotics & Simulation ────────────────────────────────────────────── */
  {
    id: "nvidia-isaac",
    name: "NVIDIA (Isaac Lab / NeMo RL)",
    category: "robotics-simulation",
    focus: "GPU-accelerated robotics simulation (Isaac Lab) and scalable LLM post-training (NeMo RL).",
    careersUrl: "https://www.nvidia.com/en-us/about-nvidia/careers/",
    relevantRoles: ["Simulation Engineer", "RL Infrastructure Engineer", "Post-training Engineer"],
    environmentStack: ["Isaac Lab", "NeMo RL", "PyTorch", "C++", "CUDA"],
  },
  {
    id: "physical-intelligence",
    name: "Physical Intelligence (pi)",
    category: "robotics-simulation",
    focus: "General-purpose robot foundation models, simulation environments, and evaluation infrastructure.",
    careersUrl: "https://www.physicalintelligence.company/careers",
    relevantRoles: ["Simulation Engineer", "RL Engineer", "Research Engineer"],
    environmentStack: ["MuJoCo", "Python", "PyTorch", "Robotics Eval"],
  },

  /* ── Agentic AI ───────────────────────────────────────────────────────── */
  {
    id: "cognition",
    name: "Cognition",
    category: "agentic-ai",
    focus: "Autonomous software engineering agents, repo-level coding environments, and long-horizon RL.",
    careersUrl: "https://cognition.ai/careers",
    relevantRoles: ["Agent Environment Engineer", "RL Environment Engineer", "AI Evaluation Engineer"],
    environmentStack: ["Docker", "SWE-bench", "Terminal Envs", "RLVR", "Python"],
  },
  {
    id: "cursor",
    name: "Anysphere (Cursor)",
    category: "agentic-ai",
    focus: "Applied coding models, fast repo-level eval harnesses, and RL post-training for code edits.",
    careersUrl: "https://anysphere.inc/",
    relevantRoles: ["RL Environment Engineer", "Post-training Engineer", "Benchmark Engineer"],
    environmentStack: ["Python", "Rust", "Coding Sandboxes", "vLLM", "RLVR"],
  },

  /* ── AI Evaluation ────────────────────────────────────────────────────── */
  {
    id: "scale-ai",
    name: "Scale AI (SEAL / Evaluation)",
    category: "ai-evaluation",
    focus: "Frontier model benchmarks, agentic evaluation environments, and RLHF/RLVR data pipelines.",
    careersUrl: "https://scale.com/careers",
    relevantRoles: ["AI Evaluation Engineer", "Benchmark Engineer", "RL Environment Engineer"],
    environmentStack: ["Benchmarks", "Docker", "BrowserGym", "Terminal-Bench", "Python"],
  },
  {
    id: "snorkel-ai",
    name: "Snorkel AI",
    category: "ai-evaluation",
    focus: "Programmatic data curation, enterprise evaluation pipelines, and specialized post-training data.",
    careersUrl: "https://snorkel.ai/careers/",
    relevantRoles: ["AI Evaluation Engineer", "Benchmark Engineer"],
    environmentStack: ["Python", "Evaluation Pipelines", "Rubrics", "Dataset Curation"],
  },
  {
    id: "metr",
    name: "METR",
    category: "ai-evaluation",
    focus: "Autonomous agent capability evaluations, long-horizon coding/cyber task environments, and safety evals.",
    careersUrl: "https://metr.org/careers",
    relevantRoles: ["AI Evaluation Engineer", "Benchmark Engineer", "Agent Environment Engineer"],
    environmentStack: ["Docker", "Inspect/Harbor", "Agent Sandboxes", "Statistical Eval"],
  },

  /* ── Research Engineering ─────────────────────────────────────────────── */
  {
    id: "prime-intellect",
    name: "Prime Intellect",
    category: "research-engineering",
    focus: "Open decentralized RL environments (Environments Hub / Verifiers) and distributed RLVR training.",
    careersUrl: "https://www.primeintellect.ai/",
    relevantRoles: ["RL Environment Engineer", "Research Engineer", "RL Infrastructure Engineer"],
    environmentStack: ["Python", "Verifiers", "verl", "vLLM", "Docker"],
  },
  {
    id: "allenai",
    name: "Allen Institute for AI (Ai2)",
    category: "research-engineering",
    focus: "Open post-training recipes (Tulu / Open-Instruct), open RLVR environments, and transparent benchmarks.",
    careersUrl: "https://allenai.org/careers",
    relevantRoles: ["Research Engineer", "Post-training Engineer", "Benchmark Engineer"],
    environmentStack: ["PyTorch", "vLLM", "Open-Instruct", "Python", "Docker"],
  },
];

/** All 9 target role profiles for the evidence-driven Role-Readiness Matrix. */
export const targetRoles: readonly TargetRole[] = [
  {
    id: "rl-environment-engineer",
    title: "RL Environment Engineer",
    summary: "Builds deterministic, sandboxed, verifiable environments powering agent evaluation and LLM RLVR post-training.",
    requiredSkillIds: [
      "python",
      "gymnasium-api",
      "state-management",
      "reward-functions",
      "terminal-execution",
      "docker",
      "sandboxing",
      "graders-verifiers",
      "rlvr",
      "ray",
    ],
    relevantProjectSlugs: [
      "custom-gymnasium-env",
      "containerized-terminal-env",
      "custom-agent-benchmark",
      "distributed-rollout-engine",
      "llm-post-training-env",
      "end-to-end-agent-platform",
    ],
    requiredToolIds: ["gymnasium", "docker", "terminal-bench", "harbor", "ray", "verl", "pytest-ci"],
    interviewTopics: [
      "Deterministic state reset & seeding in containerized environments",
      "Preventing reward hacking and hidden-test leakage",
      "Scaling parallel environment rollouts (warm pools, cgroups, queues)",
      "Multi-turn observation token masking for LLM post-training",
    ],
    evidenceRequired: [
      "Published Gymnasium-compliant environment with CI determinism tests",
      "Containerized terminal/browser/coding env with hidden verifiers & adversarial tests",
      "Distributed rollout engine with real measured scaling benchmarks",
      "RLVR multi-turn environment integrated with TRL/verl",
    ],
  },
  {
    id: "rl-engineer",
    title: "RL Engineer",
    summary: "Implements and debugs RL algorithms (PPO, GRPO, offline RL) alongside environment and reward interfaces.",
    requiredSkillIds: [
      "python",
      "probability-statistics",
      "linear-algebra",
      "optimization",
      "ppo",
      "grpo",
      "pytorch",
      "gymnasium-api",
      "reward-functions",
    ],
    relevantProjectSlugs: [
      "ppo-from-scratch",
      "custom-gymnasium-env",
      "reward-verifier-suite",
      "rlvr-experiment-platform",
    ],
    requiredToolIds: ["pytorch", "cleanrl", "gymnasium", "trl", "verl"],
    interviewTopics: [
      "Bellman equations, GAE derivation, and PPO clipped surrogate math",
      "Diagnosing value collapse, KL explosion, and entropy collapse",
      "GRPO vs. PPO critic trade-offs in LLM post-training",
      "Potential-based reward shaping and credit assignment",
    ],
    evidenceRequired: [
      "PPO implemented from scratch in PyTorch with multi-seed convergence curves",
      "Reproducible GRPO / RLVR experiment with held-out evaluation and ablations",
    ],
  },
  {
    id: "agent-environment-engineer",
    title: "Agent Environment Engineer",
    summary: "Designs realistic tool-use, browser, terminal, and repo-level environments for autonomous AI agents.",
    requiredSkillIds: [
      "python",
      "tool-calling",
      "browser-automation",
      "terminal-execution",
      "agent-orchestration",
      "docker",
      "sandboxing",
      "graders-verifiers",
    ],
    relevantProjectSlugs: [
      "containerized-terminal-env",
      "browser-agent-env",
      "repo-coding-env",
      "tool-use-env",
      "long-horizon-task-env",
      "existing-agentmail-reliability",
    ],
    requiredToolIds: ["docker", "browsergym", "webarena", "terminal-bench", "swe-bench", "harbor"],
    interviewTopics: [
      "Self-hosted resettable web & repository fixtures",
      "Accessibility tree vs. pixel observations for browser agents",
      "Long-horizon budget control, timeouts, and failure recovery",
      "Deterministic state verification vs. transcript grading",
    ],
    evidenceRequired: [
      "Containerized terminal or repo-coding environment with hidden tests",
      "Self-hosted browser agent environment with DOM/DB state verification",
      "Structured trajectory logging & failure analysis",
    ],
  },
  {
    id: "ai-evaluation-engineer",
    title: "AI Evaluation Engineer",
    summary: "Owns end-to-end model evaluation infrastructure, automated graders, statistical scorecards, and failure analysis.",
    requiredSkillIds: [
      "python",
      "benchmarks",
      "graders-verifiers",
      "trajectory-analysis",
      "statistical-testing",
      "adversarial-testing",
      "rlhf",
    ],
    relevantProjectSlugs: [
      "custom-agent-benchmark",
      "automated-grading-framework",
      "trajectory-evaluator",
      "existing-coding-agent-benchmarks",
      "existing-openai-rlhf",
    ],
    requiredToolIds: ["harbor", "terminal-bench", "swe-bench", "browsergym", "postgresql", "pytest-ci"],
    interviewTopics: [
      "Paired significance testing, clustered errors, and pass@k vs. pass^k",
      "Calibrating LLM-as-a-judge against human gold sets",
      "Contamination detection and dynamic benchmark refresh",
      "Failure-mode taxonomy driving model iteration",
    ],
    evidenceRequired: [
      "Open 25+ task agent benchmark with hidden verifiers and statistical scorecards",
      "Automated trajectory failure analyzer with root-cause slices",
    ],
  },
  {
    id: "benchmark-engineer",
    title: "Benchmark Engineer",
    summary: "Architects high-signal, contamination-resistant benchmarks with airtight execution harnesses and verifiers.",
    requiredSkillIds: [
      "python",
      "benchmarks",
      "graders-verifiers",
      "statistical-testing",
      "adversarial-testing",
      "docker",
      "terminal-execution",
      "browser-automation",
    ],
    relevantProjectSlugs: [
      "custom-agent-benchmark",
      "adversarial-env-testing",
      "reward-hacking-detector",
      "existing-coding-agent-benchmarks",
    ],
    requiredToolIds: ["swe-bench", "terminal-bench", "harbor", "browsergym", "docker"],
    interviewTopics: [
      "Task difficulty calibration and oracle verification",
      "Preventing test leakage and shortcut exploits",
      "Hermetic Docker image pinning and reproducibility",
    ],
    evidenceRequired: [
      "Published clean-room benchmark suite passing 100% oracle / 0% null",
      "Adversarial exploit test harness proving verifier integrity",
    ],
  },
  {
    id: "rl-infrastructure-engineer",
    title: "RL Infrastructure Engineer",
    summary: "Scales distributed rollout execution, container orchestration, trajectory storage, and observability.",
    requiredSkillIds: [
      "python",
      "docker",
      "kubernetes",
      "ray",
      "redis",
      "kafka",
      "trajectory-storage",
      "isolation",
      "gpu-execution",
    ],
    relevantProjectSlugs: [
      "distributed-rollout-engine",
      "env-orchestration-platform",
      "trajectory-storage-service",
      "env-observability-dashboard",
      "scalable-execution-infra",
    ],
    requiredToolIds: ["ray", "docker", "kubernetes", "redis", "kafka", "postgresql", "prometheus", "grafana", "opentelemetry"],
    interviewTopics: [
      "Designing a 1,000+ sandbox container orchestrator with warm pools",
      "Fault tolerance, heartbeats, and dead-letter queues in distributed rollouts",
      "Parquet + Postgres trajectory storage and backpressure handling",
      "Seccomp, cgroups, NetworkPolicies, and microVM isolation",
    ],
    evidenceRequired: [
      "Ray + Redis distributed rollout engine with chaos-recovery proof",
      "Kubernetes sandbox orchestrator with egress-deny NetworkPolicies",
      "Prometheus/Grafana observability stack with real load-test metrics",
    ],
  },
  {
    id: "research-engineer",
    title: "Research Engineer",
    summary: "Partners with researchers to turn algorithmic ideas into clean, fast, reproducible experimental systems.",
    requiredSkillIds: [
      "python",
      "pytorch",
      "ppo",
      "grpo",
      "probability-statistics",
      "gymnasium-api",
      "ray",
      "vllm",
    ],
    relevantProjectSlugs: [
      "ppo-from-scratch",
      "rlvr-experiment-platform",
      "llm-post-training-env",
      "distributed-rollout-engine",
    ],
    requiredToolIds: ["pytorch", "cleanrl", "verl", "vllm", "ray"],
    interviewTopics: [
      "Rapidly prototyping and debugging training loops in PyTorch",
      "Designing clean ablations and reproducible experiment harnesses",
      "Profiling CPU environment vs. GPU inference/learner bottlenecks",
    ],
    evidenceRequired: [
      "Clean single-file PPO implementation + ablations",
      "Reproducible RLVR / GRPO experimentation platform with documented findings",
    ],
  },
  {
    id: "simulation-engineer",
    title: "Simulation Engineer",
    summary: "Builds deterministic physics, multi-agent, and world simulations for control and robotics RL.",
    requiredSkillIds: [
      "python",
      "cpp",
      "linear-algebra",
      "gymnasium-api",
      "state-management",
      "simulation-design",
      "gpu-execution",
    ],
    relevantProjectSlugs: [
      "custom-gymnasium-env",
      "multi-agent-env",
      "multi-agent-sim-framework",
    ],
    requiredToolIds: ["gymnasium", "pettingzoo", "mujoco", "isaac-lab"],
    interviewTopics: [
      "Deterministic stepping, contact physics, and snapshot serialization",
      "Multi-agent conflict resolution and partial observability",
      "CPU vs. GPU vectorized simulation throughput",
    ],
    evidenceRequired: [
      "Deterministic custom Gymnasium + PettingZoo multi-agent environments",
      "Documented MuJoCo/physics or multi-agent simulation benchmark",
    ],
  },
  {
    id: "post-training-engineer",
    title: "Post-training Engineer",
    summary: "Owns RLHF, RLAIF, and RLVR post-training pipelines connecting model rollouts, verifiers, and policy updates.",
    requiredSkillIds: [
      "python",
      "pytorch",
      "ppo",
      "grpo",
      "rlhf",
      "rlvr",
      "vllm",
      "distributed-training",
      "dataset-pipelines",
    ],
    relevantProjectSlugs: [
      "llm-post-training-env",
      "rlvr-experiment-platform",
      "existing-openai-rlhf",
      "end-to-end-agent-platform",
    ],
    requiredToolIds: ["trl", "verl", "openrlhf", "nemo-rl", "vllm", "sglang", "pytorch"],
    interviewTopics: [
      "GRPO vs. PPO vs. DPO failure modes and compute trade-offs",
      "Multi-turn token loss masking and rollout/trainer weight synchronization",
      "Trajectory filtering, reward hacking mitigation, and held-out evaluation",
    ],
    evidenceRequired: [
      "Multi-turn RLVR environment with verified token masking",
      "Reproducible GRPO run with remote verifiable reward server and held-out eval",
    ],
  },
];

/** Start with an empty application list — never fabricate applications. */
export const initialJobApplications: JobApplication[] = [];
