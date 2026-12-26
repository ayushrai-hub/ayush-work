/**
 * Personalized 24-week execution roadmap and initial skills assessment.
 *
 * Purpose: establish Ayush's actual starting point from verified experience (Python,
 * AI evaluation, RLHF workflows, WootzApp browser/DOM benchmarks, Harbor/Terminal-Bench)
 * without restarting from absolute beginner OR assuming deep RL algorithm / distributed
 * RL infrastructure mastery.
 *
 * Connects to:
 * - `src/content/rl-env/types.ts` (`AssessmentItem`, `RoadmapWeek`)
 * - `src/contexts/RlEnvContext.tsx` (status updates & automatic dependent milestone shifting)
 * - `src/pages/rl-env/RlEnvRoadmapPage.tsx`
 */
import type { AssessmentItem, RoadmapWeek } from "./types";

/** Initial skills assessment grounded in verified portfolio background. */
export const initialSkillsAssessment: readonly AssessmentItem[] = [
  {
    area: "Python, APIs & Testing Discipline",
    verifiedStartingPoint: "Strong — FastAPI, Pydantic, SQLite/Postgres, 40–48+ pytest suites across shipped repos.",
    gapToClose: "Profiling tight simulation loops, asyncio/multiprocessing throughput, and PyTorch tensor fluency.",
    evidenceSource: "FoCDoT services, GTM-Strato, Revenue Intelligence Engine",
    priorityStageId: "stage-01",
  },
  {
    area: "Evaluation, Rubrics & Browser/Terminal Benchmarks",
    verifiedStartingPoint: "Strong — WootzApp DOM/browser RL benchmarks, Harbor & Terminal-Bench workflows, senior review.",
    gapToClose: "Open-source clean-room benchmark packaging, paired statistical testing, and automated reward-hacking probes.",
    evidenceSource: "WootzApp, Caudal/Snorkel, Outlier, FoCDoT/Turing, EVALFORGE",
    priorityStageId: "stage-04",
  },
  {
    area: "Mathematical & RL Algorithm Foundations",
    verifiedStartingPoint: "Early / Gap — RLHF evaluation familiarity, NOT yet deep MDP math or PPO/GRPO from scratch.",
    gapToClose: "Derive Bellman/GAE/PPO, implement CleanRL-style PPO from scratch, and understand reward-shaping theory.",
    evidenceSource: "OpenAI-RLHF README explicitly notes no PPO/DPO trainer implemented yet",
    priorityStageId: "stage-01",
  },
  {
    area: "Gymnasium & Formal Environment Architecture",
    verifiedStartingPoint: "Early / Gap — Experience with eval harnesses, not yet versioned Gymnasium/PettingZoo APIs.",
    gapToClose: "Master Gymnasium spaces, wrappers, deterministic seeding, state serialization, and PettingZoo multi-agent APIs.",
    evidenceSource: "Planned Stage 02 foundational projects",
    priorityStageId: "stage-02",
  },
  {
    area: "Distributed RL Infrastructure (Ray, K8s, Queues, Obs)",
    verifiedStartingPoint: "Early / Gap — Docker & local Postgres/Redis basics; no Ray rollout pools or Prometheus/OTel yet.",
    gapToClose: "Build Ray actor rollout pools, Redis Streams/Kafka pipelines, K8s sandbox pods, and Grafana telemetry.",
    evidenceSource: "SpiderWeb local Docker/Redis; Cloud/DevOps portfolio pages",
    priorityStageId: "stage-05",
  },
  {
    area: "LLM Post-Training Environments (RLVR, GRPO, verl, vLLM)",
    verifiedStartingPoint: "Early / Gap — Active Inference Engineering study journal; no hands-on GRPO/verl runs yet.",
    gapToClose: "Connect vLLM/SGLang multi-turn rollouts, assistant token masking, and verifiable rewards to TRL/verl.",
    evidenceSource: "/pov/inference-engineering & /ai-engineering/rlhf",
    priorityStageId: "stage-06",
  },
];

/** 24-week execution-oriented roadmap with explicit dependencies between weeks. */
export const initialRoadmapWeeks: RoadmapWeek[] = [
  /* ── Weeks 1–4: Mathematical & RL Foundations (Stage 01) ──────────────── */
  {
    week: 1,
    phase: "Phase 1 · Math & RL Foundations",
    stageId: "stage-01",
    title: "MDPs, Bellman Equations & Tabular Control",
    status: "in-progress",
    dependsOnWeeks: [],
    objectives: [
      "Formalize MDPs and POMDPs mathematically and connect them to agent-environment loops.",
      "Implement Value Iteration, Policy Iteration, and Tabular Q-learning / SARSA.",
    ],
    concepts: ["MDP tuple", "Discount factor gamma", "Bellman expectation & optimality", "TD(0) vs. Monte Carlo"],
    readings: [
      { title: "Sutton & Barto — RL: An Introduction (Ch. 3, 4, 6)", url: "http://incompleteideas.net/book/the-book-2nd.html" },
      { title: "Spinning Up in Deep RL — Key Concepts", url: "https://spinningup.openai.com/en/latest/spinningup/rl_intro.html" },
    ],
    tools: ["Python", "NumPy", "Gymnasium"],
    codingExercises: [
      "Implement a deterministic & stochastic GridWorld from scratch without Gymnasium first.",
      "Run Q-learning and SARSA across 5 seeds and plot episodic returns.",
    ],
    deliverables: ["Tabular RL notebook/script with 5-seed learning curves", "Bellman & POMDP study note"],
    completionCriteria: ["Q-learning converges to optimal policy across 5/5 seeds", "Can derive Bellman optimality equation cleanly"],
    notes: "Skip basic Python syntax; focus strictly on RL math and implementation clarity.",
  },
  {
    week: 2,
    phase: "Phase 1 · Math & RL Foundations",
    stageId: "stage-01",
    title: "Policy Gradients, Actor-Critic & GAE in PyTorch",
    status: "not-started",
    dependsOnWeeks: [1],
    objectives: [
      "Derive the Policy Gradient Theorem and variance-reduction baselines.",
      "Implement REINFORCE, A2C, and Generalized Advantage Estimation (GAE) in PyTorch.",
    ],
    concepts: ["Log-derivative trick", "Reward-to-go", "Value baselines", "GAE (lambda, gamma)", "Truncation bootstrapping"],
    readings: [
      { title: "Schulman et al. — High-Dimensional Continuous Control Using GAE", url: "https://arxiv.org/abs/1506.02438" },
    ],
    tools: ["PyTorch", "Gymnasium"],
    codingExercises: [
      "Write unit test verifying GAE output against hand-calculated 3-step trajectory.",
      "Implement REINFORCE + baseline and A2C solving CartPole-v1.",
    ],
    deliverables: ["PyTorch GAE + A2C implementation with unit tests"],
    completionCriteria: ["A2C solves CartPole-v1 across 3 seeds", "Unit test proves truncated episodes bootstrap V(s_next)"],
    notes: "",
  },
  {
    week: 3,
    phase: "Phase 1 · Math & RL Foundations",
    stageId: "stage-01",
    title: "PPO from Scratch (CleanRL Style)",
    status: "not-started",
    dependsOnWeeks: [2],
    objectives: [
      "Implement full PPO with clipped surrogate objective, value clipping, entropy bonus, and KL logging.",
      "Diagnose common PPO instability modes (advantage norm, learning rate annealing, clip fraction).",
    ],
    concepts: ["Importance sampling ratio", "PPO clipped objective", "Approx KL divergence", "Explained variance"],
    readings: [
      { title: "Schulman et al. — Proximal Policy Optimization Algorithms", url: "https://arxiv.org/abs/1707.06347" },
      { title: "The 37 Implementation Details of PPO (ICLR Blog Track)", url: "https://iclr-blog-track.github.io/2022/03/25/ppo-implementation-details/" },
    ],
    tools: ["PyTorch", "CleanRL", "Gymnasium"],
    codingExercises: [
      "Implement single-file PPO from scratch and validate on CartPole-v1 and LunarLander-v3.",
      "Log clip fraction, approx KL, entropy, and explained variance.",
    ],
    deliverables: ["ppo-from-scratch repository with multi-seed benchmark plots"],
    completionCriteria: ["Matches CleanRL reference convergence curves across 5 seeds"],
    notes: "",
  },
  {
    week: 4,
    phase: "Phase 1 · Math & RL Foundations",
    stageId: "stage-01",
    title: "Exploration, Reward Shaping & Potential-Based Invariance",
    status: "not-started",
    dependsOnWeeks: [3],
    objectives: [
      "Understand exploration-exploitation failure modes and reward shaping invariants.",
      "Run controlled ablations comparing sparse vs. shaped vs. broken proxy rewards.",
    ],
    concepts: ["Potential-based reward shaping (Ng et al.)", "Specification gaming", "Entropy regularization", "POMDP belief states"],
    readings: [
      { title: "Ng, Harada, Russell — Policy Invariance Under Reward Transformations", url: "https://people.eecs.berkeley.edu/~pabbeel/cs287-fa09/readings/NgHaradaRussell-shaping-ICML1999.pdf" },
    ],
    tools: ["PyTorch", "Stable-Baselines3", "Gymnasium"],
    codingExercises: [
      "Build an intentional reward-hacking demo where naive shaping fails and potential-based shaping succeeds.",
    ],
    deliverables: ["Reward shaping ablation experiment note + reproducible script"],
    completionCriteria: ["Demonstrates reward hack failure and potential-based fix with logged trajectories"],
    notes: "",
  },

  /* ── Weeks 5–7: Environment Engineering (Stage 02) ────────────────────── */
  {
    week: 5,
    phase: "Phase 2 · Environment Engineering",
    stageId: "stage-02",
    title: "Gymnasium Architecture, Spaces & Deterministic Serialization",
    status: "not-started",
    dependsOnWeeks: [4],
    objectives: [
      "Design a production-clean custom Gymnasium environment with Dict spaces and action masking.",
      "Implement PRNG isolation and exact get_state()/set_state() serialization.",
    ],
    concepts: ["Gymnasium Env API", "Action masking", "np.random.Generator isolation", "Snapshot replay"],
    readings: [
      { title: "Gymnasium Official Docs — Making Your Own Custom Environment", url: "https://gymnasium.farama.org/introduction/create_custom_env/" },
    ],
    tools: ["Gymnasium", "pytest-ci"],
    codingExercises: [
      "Build custom-gymnasium-env passing gymnasium.utils.env_checker.check_env.",
      "Write pytest replay test verifying bit-identical trajectories from saved snapshots.",
    ],
    deliverables: ["custom-gymnasium-env v0.1 with CI determinism tests"],
    completionCriteria: ["check_env passes cleanly", "50-episode seed replay test is 100% deterministic"],
    notes: "",
  },
  {
    week: 6,
    phase: "Phase 2 · Environment Engineering",
    stageId: "stage-02",
    title: "Wrappers, Verifiable Rewards & Property-Based Testing",
    status: "not-started",
    dependsOnWeeks: [5],
    objectives: [
      "Build composable wrappers (normalization, masking, trajectory recording) and a programmatic reward verifier suite.",
      "Use Hypothesis fuzzing to harden environment boundaries.",
    ],
    concepts: ["Wrapper composition order", "Programmatic VerifierResult", "Property-based fuzzing"],
    readings: [
      { title: "Gymnasium Wrappers Documentation", url: "https://gymnasium.farama.org/api/wrappers/" },
    ],
    tools: ["Gymnasium", "pytest-ci", "Stable-Baselines3"],
    codingExercises: [
      "Implement reward-verifier-suite with unit tests rejecting 5 degenerate shortcut policies.",
      "Train SB3 PPO on custom-gymnasium-env to verify learnability.",
    ],
    deliverables: ["reward-verifier-suite + SB3 learnability report"],
    completionCriteria: ["Zero unhandled exceptions under Hypothesis fuzzing", "SB3 PPO beats random baseline significantly"],
    notes: "",
  },
  {
    week: 7,
    phase: "Phase 2 · Environment Engineering",
    stageId: "stage-02",
    title: "Multi-Agent Environments (PettingZoo) & Simulation Basics",
    status: "not-started",
    dependsOnWeeks: [6],
    objectives: [
      "Implement a PettingZoo ParallelEnv with partial observability and deterministic conflict resolution.",
      "Explore MuJoCo XML/MJCF basics for physics-simulation literacy.",
    ],
    concepts: ["AEC vs. Parallel API", "Non-stationarity", "Deterministic tie-breaking", "MJCF scenes"],
    readings: [
      { title: "PettingZoo Documentation & API Guide", url: "https://pettingzoo.farama.org/" },
    ],
    tools: ["PettingZoo", "MuJoCo", "pytest-ci"],
    codingExercises: [
      "Build multi-agent-env passing pettingzoo.test.parallel_api_test.",
    ],
    deliverables: ["multi-agent-env passing PettingZoo API & seed tests"],
    completionCriteria: ["parallel_api_test and seed_test pass with zero warnings"],
    notes: "",
  },

  /* ── Weeks 8–11: Agentic Environment Engineering (Stage 03) ───────────── */
  {
    week: 8,
    phase: "Phase 3 · Agentic Environments",
    stageId: "stage-03",
    title: "Containerized Terminal Environment & Sandbox Hardening",
    status: "not-started",
    dependsOnWeeks: [7],
    objectives: [
      "Build a Docker-isolated terminal RL environment with step(cmd), hard timeouts, and hidden post-episode verifiers.",
      "Apply non-root user, --network=none, and CPU/RAM/PID cgroup limits.",
    ],
    concepts: ["Container isolation", "Output truncation", "Post-episode verifier injection", "Orphan container cleanup"],
    readings: [
      { title: "Terminal-Bench Architecture & Task Spec", url: "https://www.tbench.ai/" },
    ],
    tools: ["Docker", "Terminal-Bench", "Harbor", "pytest-ci"],
    codingExercises: [
      "Implement containerized-terminal-env with 10 deterministic Linux/Python/Git tasks and oracle scripts.",
    ],
    deliverables: ["containerized-terminal-env with 10/10 oracle pass and zero container leaks"],
    completionCriteria: ["100% oracle pass, 0% empty pass, fork-bomb/sleep killed cleanly by timeout"],
    notes: "Directly leverages existing Harbor & Terminal-Bench workflow background.",
  },
  {
    week: 9,
    phase: "Phase 3 · Agentic Environments",
    stageId: "stage-03",
    title: "Browser-Based Agent Environment (BrowserGym + Playwright)",
    status: "not-started",
    dependsOnWeeks: [8],
    objectives: [
      "Build a self-hosted local web fixture with one-call /reset and BrowserGym-style AXTree observations.",
      "Verify task completion against DOM and backend state invariants.",
    ],
    concepts: ["Accessibility tree serialization", "Self-hosted resettable fixtures", "DOM/DB state verifiers"],
    readings: [
      { title: "BrowserGym & WorkArena Paper / Docs", url: "https://github.com/ServiceNow/BrowserGym" },
      { title: "WebArena: A Realistic Web Environment for Building Autonomous Agents", url: "https://arxiv.org/abs/2307.13854" },
    ],
    tools: ["BrowserGym", "WebArena", "Docker"],
    codingExercises: [
      "Implement browser-agent-env with 10 verifiable multi-step web tasks.",
    ],
    deliverables: ["browser-agent-env with deterministic scripted oracle passing 10/10"],
    completionCriteria: ["Episode reset < 500ms", "Zero browser state leakage across episodes"],
    notes: "Extends WootzApp browser/DOM RL benchmarking experience into an open reproducible artifact.",
  },
  {
    week: 10,
    phase: "Phase 3 · Agentic Environments",
    stageId: "stage-03",
    title: "Repository-Level Coding Agent Environment",
    status: "not-started",
    dependsOnWeeks: [8],
    objectives: [
      "Build a SWE-bench-inspired coding environment with structured read/search/patch/test tools.",
      "Evaluate final git diff against hidden fail-to-pass and pass-to-pass tests.",
    ],
    concepts: ["Git commit pinning", "Patch application & validation", "Fail-to-pass vs. pass-to-pass grading"],
    readings: [
      { title: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?", url: "https://arxiv.org/abs/2310.06770" },
    ],
    tools: ["SWE-bench", "Docker", "pytest-ci"],
    codingExercises: [
      "Implement repo-coding-env with 8 self-contained bug-fix tasks and hidden test patches.",
    ],
    deliverables: ["repo-coding-env with verified gold patches and base-commit failure checks"],
    completionCriteria: ["Gold patch passes 100%; base commit fails fail-to-pass on all tasks"],
    notes: "",
  },
  {
    week: 11,
    phase: "Phase 3 · Agentic Environments",
    stageId: "stage-03",
    title: "Stateful Tool-Use, Long-Horizon Tasks & Trajectory Logging",
    status: "not-started",
    dependsOnWeeks: [9, 10],
    objectives: [
      "Build a stateful multi-tool environment with seeded transient faults and strict Pydantic schemas.",
      "Standardize JSONL trajectory logging across all Stage 03 environments.",
    ],
    concepts: ["Seeded fault injection", "Milestone DAGs", "Canonical JSONL trajectory schema"],
    readings: [
      { title: "OSWorld Benchmark Paper", url: "https://arxiv.org/abs/2404.07972" },
    ],
    tools: ["Python", "Pydantic", "OpenTelemetry"],
    codingExercises: [
      "Build tool-use-env and unify trajectory JSONL logging across terminal, browser, and tool envs.",
    ],
    deliverables: ["tool-use-env + unified trajectory schema validator"],
    completionCriteria: ["All Stage 03 envs emit validated JSONL trajectories"],
    notes: "Connect AgentMail reliability patterns here once repo details are finalized.",
  },

  /* ── Weeks 12–14: Evaluation & Benchmark Engineering (Stage 04) ───────── */
  {
    week: 12,
    phase: "Phase 4 · Evaluation & Benchmarks",
    stageId: "stage-04",
    title: "Custom Agent Benchmark Suite & Statistical Scorecards",
    status: "not-started",
    dependsOnWeeks: [11],
    objectives: [
      "Package 25+ clean-room tasks across Easy/Medium/Hard tiers with canary strings and hidden verifiers.",
      "Implement pass@k, Wilson confidence intervals, and paired McNemar/bootstrap testing.",
    ],
    concepts: ["pass@k vs. pass^k", "Paired significance testing", "Canary contamination defense"],
    readings: [
      { title: "Adding Error Bars to Evals (Anthropic)", url: "https://arxiv.org/abs/2411.00640" },
    ],
    tools: ["Harbor", "Terminal-Bench", "PostgreSQL"],
    codingExercises: [
      "Assemble custom-agent-benchmark and generate statistical scorecard comparing >= 2 baselines.",
    ],
    deliverables: ["custom-agent-benchmark v1.0 with statistical scorecard CLI"],
    completionCriteria: ["25+ tasks pass 100% oracle / 0% null; CIs & paired tests emitted cleanly"],
    notes: "",
  },
  {
    week: 13,
    phase: "Phase 4 · Evaluation & Benchmarks",
    stageId: "stage-04",
    title: "Automated Grading & Trajectory Failure Analyzer",
    status: "not-started",
    dependsOnWeeks: [12],
    objectives: [
      "Build a modular grading framework combining deterministic checks with calibrated rubric fallbacks.",
      "Implement automated trajectory failure classification (loops, tool errors, timeouts, false completions).",
    ],
    concepts: ["Deterministic-first grading", "Cohen's kappa judge calibration", "Failure mode taxonomy"],
    readings: [
      { title: "Judging LLM-as-a-Judge with MT-Bench", url: "https://arxiv.org/abs/2306.05685" },
    ],
    tools: ["Python", "Pydantic", "Harbor"],
    codingExercises: [
      "Build trajectory-evaluator and run failure taxonomy analysis on baseline benchmark runs.",
    ],
    deliverables: ["automated-grading-framework + trajectory-evaluator"],
    completionCriteria: ["100% precision on synthetic failure fixtures; clear root-cause slices reported"],
    notes: "",
  },
  {
    week: 14,
    phase: "Phase 4 · Evaluation & Benchmarks",
    stageId: "stage-04",
    title: "Adversarial Environment Testing & Reward-Hacking Detection",
    status: "not-started",
    dependsOnWeeks: [13],
    objectives: [
      "Build red-team exploit agents probing for test leakage, network egress, and exit-code spoofing.",
      "Implement automated reward-hacking detectors over trajectory diffs and reward/length anomalies.",
    ],
    concepts: ["Reward hacking taxonomy", "Test-tampering detection", "Red-team CI gates"],
    readings: [
      { title: "DeepMind — Specification Gaming Examples in AI", url: "https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/" },
    ],
    tools: ["Docker", "pytest-ci"],
    codingExercises: [
      "Ship adversarial-env-testing and reward-hacking-detector and run them against all custom envs.",
    ],
    deliverables: ["Adversarial reliability CI gate + reward-hacking detection report"],
    completionCriteria: ["0/N exploit probes succeed; >= 95% recall on planted reward-hacking fixtures"],
    notes: "",
  },

  /* ── Weeks 15–18: Distributed RL Infrastructure (Stage 05) ────────────── */
  {
    week: 15,
    phase: "Phase 5 · Distributed RL Infra",
    stageId: "stage-05",
    title: "Ray Distributed Rollout Engine & Parallel Containers",
    status: "not-started",
    dependsOnWeeks: [14],
    objectives: [
      "Build a Ray actor pool running concurrent containerized environments.",
      "Profile scaling speedup (1, 2, 4, 8 workers) and warm-pool reset latency.",
    ],
    concepts: ["Ray actors & object store", "Warm container pools", "Sync vs. async rollouts"],
    readings: [
      { title: "Ray Core & RLlib EnvRunner Documentation", url: "https://docs.ray.io/en/latest/ray-core/walkthrough.html" },
    ],
    tools: ["Ray", "RLlib", "Docker"],
    codingExercises: [
      "Implement distributed-rollout-engine v0.1 scaling containerized-terminal-env across Ray actors.",
    ],
    deliverables: ["Ray rollout engine + measured throughput scaling curve"],
    completionCriteria: ["Demonstrated multi-worker speedup with zero orphaned containers"],
    notes: "",
  },
  {
    week: 16,
    phase: "Phase 5 · Distributed RL Infra",
    stageId: "stage-05",
    title: "Redis Streams Queues, Fault Tolerance & Chaos Recovery",
    status: "not-started",
    dependsOnWeeks: [15],
    objectives: [
      "Decouple task dispatch and worker execution with Redis Streams consumer groups and XAUTOCLAIM.",
      "Verify crash recovery by killing workers mid-episode.",
    ],
    concepts: ["Consumer groups & acks", "Heartbeats & leases", "Dead-letter queues", "Idempotent commits"],
    readings: [
      { title: "Redis Streams Introduction", url: "https://redis.io/docs/latest/develop/data-types/streams/" },
    ],
    tools: ["Redis", "Ray", "Docker"],
    codingExercises: [
      "Add Redis Streams broker + chaos test killing 25% of rollout workers mid-batch.",
    ],
    deliverables: ["Fault-tolerant rollout broker + chaos recovery report"],
    completionCriteria: ["100% of tasks complete cleanly after worker kills with zero duplicate commits"],
    notes: "",
  },
  {
    week: 17,
    phase: "Phase 5 · Distributed RL Infra",
    stageId: "stage-05",
    title: "Trajectory Storage Service (Kafka/Redpanda + Parquet + Postgres)",
    status: "not-started",
    dependsOnWeeks: [16],
    objectives: [
      "Build a decoupled trajectory ingestion pipeline writing partitioned Parquet blobs and Postgres metadata.",
      "Add content-hash deduplication and RLVR dataset export CLI.",
    ],
    concepts: ["Event streaming", "Columnar Parquet partitioning", "Metadata indexing", "Dataset lineage"],
    readings: [
      { title: "Apache Arrow / PyArrow Parquet Guide", url: "https://arrow.apache.org/docs/python/parquet.html" },
    ],
    tools: ["Kafka", "PostgreSQL", "Docker"],
    codingExercises: [
      "Build trajectory-storage-service and port provenance patterns from Job Intelligence Pipeline.",
    ],
    deliverables: ["trajectory-storage-service with ingest -> query -> export round-trip tests"],
    completionCriteria: ["Zero schema-invalid records stored; fast SQL slicing by env_version & reward"],
    notes: "",
  },
  {
    week: 18,
    phase: "Phase 5 · Distributed RL Infra",
    stageId: "stage-05",
    title: "Kubernetes Sandbox Orchestration & Observability Stack",
    status: "not-started",
    dependsOnWeeks: [17],
    objectives: [
      "Deploy ephemeral sandbox pods on local kind/k3s with default-deny NetworkPolicies and ResourceQuotas.",
      "Instrument Prometheus, Grafana, and OpenTelemetry across rollout workers and verifiers.",
    ],
    concepts: ["K8s NetworkPolicy & PodSecurity", "TTL pod reaping", "Prometheus histograms", "OTel episode spans"],
    readings: [
      { title: "Kubernetes Network Policies & Pod Security Standards", url: "https://kubernetes.io/docs/concepts/services-networking/network-policies/" },
    ],
    tools: ["Kubernetes", "Prometheus", "Grafana", "OpenTelemetry"],
    codingExercises: [
      "Ship env-orchestration-platform (local kind) + env-observability-dashboard (Docker Compose).",
    ],
    deliverables: ["K8s sandbox manifests + provisioned Grafana dashboard JSON"],
    completionCriteria: ["Pod egress blocked; Prometheus/Grafana shows live latency, throughput, and errors"],
    notes: "",
  },

  /* ── Weeks 19–21: LLM Post-Training Environments (Stage 06) ───────────── */
  {
    week: 19,
    phase: "Phase 6 · LLM Post-Training Envs",
    stageId: "stage-06",
    title: "Multi-Turn Rollouts with vLLM/SGLang & Token Loss Masking",
    status: "not-started",
    dependsOnWeeks: [18],
    objectives: [
      "Connect containerized coding/terminal environments to vLLM/SGLang with prefix caching.",
      "Implement and unit-test assistant-only token loss masks for multi-turn agent trajectories.",
    ],
    concepts: ["Multi-turn observation token masking", "Automatic prefix caching", "RadixAttention", "Tokenizer round-trip"],
    readings: [
      { title: "vLLM Automatic Prefix Caching Docs", url: "https://docs.vllm.ai/" },
      { title: "SGLang Paper — Efficient Execution of Structured LM Programs", url: "https://arxiv.org/abs/2312.07104" },
    ],
    tools: ["vLLM", "SGLang", "PyTorch"],
    codingExercises: [
      "Build llm-post-training-env multi-turn rollout client with strict observation-mask unit tests.",
    ],
    deliverables: ["llm-post-training-env adapter + verified token-masking test suite"],
    completionCriteria: ["0% environment tokens receive policy gradient mask", "Prefix caching benchmarked"],
    notes: "",
  },
  {
    week: 20,
    phase: "Phase 6 · LLM Post-Training Envs",
    stageId: "stage-06",
    title: "RLVR, GRPO & OpenAI-RLHF Archive Extension",
    status: "not-started",
    dependsOnWeeks: [19],
    objectives: [
      "Understand GRPO group-relative advantages vs. PPO critic architectures.",
      "Convert 20+ coding tasks from OpenAI-RLHF into verifiable Dockerized RLVR tasks and test with TRL.",
    ],
    concepts: ["GRPO objective", "Verifiable outcome vs. process rewards", "Trajectory filtering", "KL & entropy control"],
    readings: [
      { title: "DeepSeekMath (GRPO) & DeepSeek-R1 Technical Reports", url: "https://arxiv.org/abs/2501.12948" },
      { title: "TRL GRPOTrainer Documentation", url: "https://huggingface.co/docs/trl/main/en/grpo_trainer" },
    ],
    tools: ["TRL", "verl", "OpenRLHF", "PyTorch"],
    codingExercises: [
      "Build OpenAI-RLHF RLVR wrapper and run a small-scale GRPO training experiment (0.5B–3B model).",
    ],
    deliverables: ["OpenAI-RLHF RLVR extension + reproducible GRPO experiment log"],
    completionCriteria: ["End-to-end rollout -> verify -> GRPO update runs cleanly with held-out eval"],
    notes: "",
  },
  {
    week: 21,
    phase: "Phase 6 · LLM Post-Training Envs",
    stageId: "stage-06",
    title: "verl / OpenRLHF Integration & Reward-Hacking Audit",
    status: "not-started",
    dependsOnWeeks: [20],
    objectives: [
      "Integrate a decoupled HTTP verifiable reward server with verl or OpenRLHF.",
      "Audit training rollouts for length inflation, format gaming, and held-out generalization.",
    ],
    concepts: ["Remote reward servers", "Actor/rollout/ref placement", "Length hacking", "Held-out generalization"],
    readings: [
      { title: "HybridFlow (verl) Paper — A Flexible and Efficient RLHF Framework", url: "https://arxiv.org/abs/2409.19256" },
    ],
    tools: ["verl", "OpenRLHF", "NeMo RL"],
    codingExercises: [
      "Expose remote verifiable reward HTTP server and document verl vs. OpenRLHF vs. TRL trade-offs.",
    ],
    deliverables: ["rlvr-experiment-platform + Post-Training Integration ADR"],
    completionCriteria: ["Remote verifier server passes load & accuracy tests; held-out delta documented honestly"],
    notes: "",
  },

  /* ── Weeks 22–24: Production Capstone & Frontier Interviews (Stage 07) ── */
  {
    week: 22,
    phase: "Phase 7 · Production & Frontier Readiness",
    stageId: "stage-07",
    title: "End-to-End Agent Training & Evaluation Platform Integration",
    status: "not-started",
    dependsOnWeeks: [21],
    objectives: [
      "Unify environments, Ray/K8s rollouts, verifiers, Parquet/Postgres store, Grafana, and RLVR export.",
      "Harden security sandboxing (seccomp, read-only rootfs, egress deny).",
    ],
    concepts: ["End-to-end platform architecture", "Defense-in-depth sandboxing", "Hermetic env registries"],
    readings: [
      { title: "Docker Security & Seccomp Profiles", url: "https://docs.docker.com/engine/security/seccomp/" },
    ],
    tools: ["Kubernetes", "Ray", "Docker", "Prometheus", "Grafana", "verl"],
    codingExercises: [
      "Assemble end-to-end-agent-platform with single-command local demo and CI gates.",
    ],
    deliverables: ["end-to-end-agent-platform repository (v1.0 RC)"],
    completionCriteria: ["Full rollout -> verify -> store -> RLVR export smoke test passes in CI"],
    notes: "",
  },
  {
    week: 23,
    phase: "Phase 7 · Production & Frontier Readiness",
    stageId: "stage-07",
    title: "Load Testing, Reliability Certification & Public Documentation",
    status: "not-started",
    dependsOnWeeks: [22],
    objectives: [
      "Run burst load tests, chaos kills, and adversarial sweeps against the unified platform.",
      "Publish clear architecture docs, diagrams, and real measured performance numbers.",
    ],
    concepts: ["Tail latency (p95/p99)", "Cost-per-1k-rollouts modeling", "Reliability certification"],
    readings: [],
    tools: ["Prometheus", "Grafana", "pytest-ci"],
    codingExercises: [
      "Run 2x saturation load test and publish honest latency, scaling, and failure-recovery report.",
    ],
    deliverables: ["Published capstone platform + measured benchmark & reliability report"],
    completionCriteria: ["All reliability, security, and documentation gates green"],
    notes: "",
  },
  {
    week: 24,
    phase: "Phase 7 · Production & Frontier Readiness",
    stageId: "stage-07",
    title: "Frontier Lab System Design & Technical Interview Execution",
    status: "not-started",
    dependsOnWeeks: [23],
    objectives: [
      "Complete 4 full system design write-ups for RL Environment & Post-Training Infrastructure interviews.",
      "Audit Career Readiness Matrix, polish GitHub evidence links, and launch targeted applications.",
    ],
    concepts: [
      "Design a 10,000-sandbox coding RLVR platform",
      "Debug silent reward hacking in agentic RL",
      "Design deterministic browser evals at scale",
      "Optimize multi-turn vLLM rollout + CPU env bottlenecks",
    ],
    readings: [],
    tools: ["Technical Notes", "Career Readiness Matrix"],
    codingExercises: [
      "Timed 45-minute mock implementations: Gymnasium env debugging, GAE/PPO bug hunt, verifier design.",
    ],
    deliverables: ["4 system design interview ADRs", "Updated evidence-backed applications pipeline"],
    completionCriteria: ["Target roles backed by public repos, measured benchmarks, and verified skills"],
    notes: "",
  },
];
