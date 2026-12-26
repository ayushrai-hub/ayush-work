/**
 * Seed data for the Projects Lab (Categories A–E + Existing Portfolio Integrations).
 *
 * Purpose: complete engineering project catalog for the RL Environment Engineer universe.
 * Strictly separates existing portfolio work from proposed RL Environment Engineering
 * extensions, and never marks planned/backlog projects as completed.
 *
 * Connects to:
 * - `src/content/rl-env/types.ts` (`RlProject`)
 * - `src/contexts/RlEnvContext.tsx` (CRUD, status transitions, task completion)
 * - `src/pages/rl-env/RlEnvProjectsPage.tsx` & `RlEnvProjectDetailPage.tsx`
 */
import type { RlProject } from "./types";

/** Helper to keep project definitions concise while enforcing full detail fields. */
function makeProject(p: RlProject): RlProject {
  return p;
}

/** All 28 projects (23 RL roadmap projects across Categories A–E + 5 Existing Portfolio Integrations). */
export const initialRlProjects: RlProject[] = [
  /* ========================================================================
   * A. FOUNDATIONAL PROJECTS
   * ====================================================================== */
  makeProject({
    slug: "custom-gymnasium-env",
    title: "Custom Gymnasium Environment",
    category: "foundational",
    stageId: "stage-02",
    status: "planned",
    overview:
      "A deterministic, versioned Gymnasium environment modeling a resource-constrained task scheduler with Dict observation spaces, invalid-action masking, and exact state snapshotting.",
    problemStatement:
      "Most toy RL tutorials skip production environment invariants: strict space validation, terminated vs. truncated separation, PRNG isolation, and state serialization.",
    technicalObjectives: [
      "Pass gymnasium.utils.env_checker.check_env without warnings.",
      "Guarantee bit-identical episode replay from identical seeds and serialized snapshots.",
      "Provide composable wrappers for action masking, observation normalization, and JSONL episode logging.",
    ],
    architectureNodes: [
      { id: "n1", label: "Reset / Seed", role: "Init", details: "Isolated np.random.Generator seeded per episode." },
      { id: "n2", label: "Transition Engine", role: "Dynamics", details: "Pure deterministic state transition function." },
      { id: "n3", label: "Reward & Done", role: "Feedback", details: "Explicit terminated vs. truncated + sparse/shaped modes." },
      { id: "n4", label: "Snapshot API", role: "Serialization", details: "get_state() / set_state() for reproducible rollbacks." },
    ],
    systemComponents: [
      "Gymnasium Env subclass with typed Dict/Discrete spaces",
      "Deterministic PRNG & snapshot serializer",
      "ActionMaskWrapper & TrajectoryRecorderWrapper",
      "pytest + Hypothesis property test suite",
    ],
    technologies: ["Python", "Gymnasium", "NumPy", "pytest", "Hypothesis"],
    requiredSkillIds: ["python", "gymnasium-api", "state-management", "reward-functions"],
    dependencySlugs: [],
    phases: [
      { id: "p1", name: "Space & MDP Spec", summary: "Define state/action spaces, transition table, and termination rules.", completed: false },
      { id: "p2", name: "Core Implementation & Wrappers", summary: "Implement reset/step, wrappers, and snapshot API.", completed: false },
      { id: "p3", name: "Verification & Baseline", summary: "Run check_env, replay tests, and SB3 PPO learnability sanity check.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Write formal MDP specification (S, A, P, R, termination, truncation)", completed: false },
      { id: "t2", title: "Implement reset(), step(), render(), get_state(), set_state()", completed: false },
      { id: "t3", title: "Add Gymnasium check_env and determinism replay tests in pytest", completed: false },
      { id: "t4", title: "Verify policy learns above random baseline with Stable-Baselines3 PPO", completed: false },
    ],
    testingRequirements: [
      "gymnasium.utils.env_checker.check_env passes cleanly.",
      "Seed replay test proves identical obs/reward sequences across 50 random episodes.",
      "Hypothesis fuzz test confirms no unhandled exceptions on boundary actions.",
    ],
    performanceMetrics: [
      "Single-thread throughput >= 5,000 steps/sec.",
      "Snapshot serialize + restore latency < 1 ms.",
    ],
    knownLimitations: [
      "CPU-bound Python stepping; not GPU-vectorized.",
    ],
    documentationNotes: "Target Stage 01–02 foundational artifact proving environment API mastery.",
  }),

  makeProject({
    slug: "ppo-from-scratch",
    title: "PPO Implementation from Scratch",
    category: "foundational",
    stageId: "stage-01",
    status: "planned",
    overview:
      "CleanRL-inspired single-file PyTorch PPO implementation with Generalized Advantage Estimation (GAE), clipped surrogate loss, value clipping, entropy regularization, and multi-seed evaluation.",
    problemStatement:
      "Using high-level RL libraries hides subtle failure modes (advantage normalization bugs, improper truncation bootstrapping, KL explosion) that environment engineers must diagnose.",
    technicalObjectives: [
      "Implement PPO with GAE and orthogonal initialization in pure PyTorch.",
      "Log policy loss, value loss, approx KL, clip fraction, and explained variance.",
      "Reproduce convergence on CartPole-v1, LunarLander-v3, and the custom Gymnasium env.",
    ],
    architectureNodes: [
      { id: "n1", label: "VecEnv Rollout Buffer", role: "Collection", details: "Fixed-horizon rollout storage with truncation handling." },
      { id: "n2", label: "GAE Estimator", role: "Advantages", details: "TD-lambda advantage and return computation." },
      { id: "n3", label: "Actor-Critic Net", role: "Policy", details: "Shared/separate MLP with orthogonal init." },
      { id: "n4", label: "Clipped Update", role: "Optimization", details: "Minibatch epochs with gradient norm clipping and KL tracking." },
    ],
    systemComponents: [
      "RolloutBuffer with proper terminal vs. truncated bootstrapping",
      "ActorCritic PyTorch module",
      "PPO trainer with minibatch shuffling & diagnostics",
      "Multi-seed evaluation harness",
    ],
    technologies: ["Python", "PyTorch", "Gymnasium", "CleanRL", "NumPy"],
    requiredSkillIds: ["python", "probability-statistics", "linear-algebra", "optimization", "ppo", "pytorch"],
    dependencySlugs: ["custom-gymnasium-env"],
    phases: [
      { id: "p1", name: "REINFORCE & GAE", summary: "Verify policy gradient and advantage computation on CartPole.", completed: false },
      { id: "p2", name: "Full PPO Loop", summary: "Add clipping, value loss, entropy bonus, and diagnostics.", completed: false },
      { id: "p3", name: "Ablations", summary: "Run ablations on GAE lambda, clip epsilon, and reward scaling.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Implement RolloutBuffer with GAE and truncation value bootstrap", completed: false },
      { id: "t2", title: "Implement PPO clipped surrogate update and approx KL logging", completed: false },
      { id: "t3", title: "Benchmark across 5 random seeds and plot mean +/- std learning curves", completed: false },
    ],
    testingRequirements: [
      "Unit test verifying GAE values against hand-computed 3-step trajectory.",
      "Unit test confirming truncated episodes bootstrap V(s_next) while terminated episodes zero it.",
    ],
    performanceMetrics: [
      "Solves CartPole-v1 (return >= 475) in < 100k steps across 5/5 seeds.",
    ],
    knownLimitations: [
      "Designed for clarity and diagnostics on small/medium environments, not distributed multi-GPU training.",
    ],
    documentationNotes: "Core Stage 01 proof of algorithmic understanding.",
  }),

  makeProject({
    slug: "reward-verifier-suite",
    title: "Reward Function & Verifier Suite",
    category: "foundational",
    stageId: "stage-02",
    status: "backlog",
    overview:
      "A library of composable programmatic reward functions and deterministic verifiers with built-in potential-based shaping checks and reward-hacking regression tests.",
    problemStatement:
      "Ad-hoc reward functions frequently introduce unintended optima where agents maximize proxy signals without completing the intended task.",
    technicalObjectives: [
      "Implement sparse binary, milestone-based, and potential-based shaped reward wrappers.",
      "Verify policy-invariance property for potential-based reward shaping.",
      "Create adversarial test cases demonstrating and blocking common reward hacks.",
    ],
    architectureNodes: [
      { id: "n1", label: "State Inspector", role: "Extraction", details: "Reads ground-truth environment invariants." },
      { id: "n2", label: "Verifier Rules", role: "Assertions", details: "Deterministic pass/fail checks with reason codes." },
      { id: "n3", label: "Shaping Layer", role: "Potential", details: "F(s, s') = gamma * Phi(s') - Phi(s)." },
      { id: "n4", label: "Exploit Suite", role: "Guardrails", details: "Automated tests verifying degenerate policies score <= 0." },
    ],
    systemComponents: ["Verifier protocol interface", "Potential-based shaping wrapper", "Reward audit logger", "Exploit regression suite"],
    technologies: ["Python", "Gymnasium", "Pydantic", "pytest"],
    requiredSkillIds: ["python", "reward-functions", "graders-verifiers"],
    dependencySlugs: ["custom-gymnasium-env"],
    phases: [
      { id: "p1", name: "Verifier Interface", summary: "Define typed VerifierResult schema with score, passed, and diagnostics.", completed: false },
      { id: "p2", name: "Shaping & Guardrails", summary: "Implement shaping invariance tests and exploit cases.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Define typed VerifierResult schema and composable rule runner", completed: false },
      { id: "t2", title: "Write tests proving potential-based shaping sums to zero on cycles", completed: false },
      { id: "t3", title: "Add 5 adversarial dummy policies to verify zero exploit reward", completed: false },
    ],
    testingRequirements: [
      "100% pass rate on deterministic verifier unit tests.",
      "Zero positive reward on all adversarial shortcut policies.",
    ],
    performanceMetrics: ["Verifier evaluation latency < 5 ms per step for in-memory checks."],
    knownLimitations: ["Focused on deterministic programmatic verification; does not cover learned reward models."],
    documentationNotes: "Bridges Stage 02 environment engineering into Stage 04/06 verifiable rewards.",
  }),

  makeProject({
    slug: "multi-agent-env",
    title: "Multi-Agent Environment (PettingZoo)",
    category: "foundational",
    stageId: "stage-02",
    status: "backlog",
    overview:
      "A PettingZoo-compliant multi-agent coordination and resource-contention environment supporting both AEC (turn-based) and Parallel execution modes.",
    problemStatement:
      "Multi-agent environments introduce non-stationarity, partial observability, turn-ordering bugs, and dead-agent handling that single-agent Gymnasium APIs do not cover.",
    technicalObjectives: [
      "Implement a custom PettingZoo ParallelEnv and AEC conversion.",
      "Pass PettingZoo api_test and parallel_api_test.",
      "Support configurable cooperation vs. zero-sum reward structures.",
    ],
    architectureNodes: [
      { id: "n1", label: "Shared World State", role: "State", details: "Centralized grid/resource ledger." },
      { id: "n2", label: "Per-Agent Observers", role: "POMDP", details: "Scoped partial observations per agent ID." },
      { id: "n3", label: "Conflict Resolver", role: "Dynamics", details: "Deterministic tie-breaking for simultaneous actions." },
      { id: "n4", label: "PettingZoo API", role: "Interface", details: "AEC & Parallel compliance tests." },
    ],
    systemComponents: ["ParallelEnv implementation", "Partial-observation encoder", "Deterministic conflict resolver", "PettingZoo test harness"],
    technologies: ["Python", "PettingZoo", "Gymnasium", "NumPy", "pytest"],
    requiredSkillIds: ["python", "gymnasium-api", "simulation-design", "state-management"],
    dependencySlugs: ["custom-gymnasium-env"],
    phases: [
      { id: "p1", name: "Dynamics & POMDP Views", summary: "Design shared world and per-agent observation slices.", completed: false },
      { id: "p2", name: "API Compliance", summary: "Pass PettingZoo api_test and deterministic seed replay.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Implement ParallelEnv with 3+ agents and deterministic conflict resolution", completed: false },
      { id: "t2", title: "Verify compliance with pettingzoo.test.parallel_api_test", completed: false },
    ],
    testingRequirements: ["PettingZoo parallel_api_test and seed_test pass with zero errors."],
    performanceMetrics: ["Handles 8 concurrent agents at >= 1,000 steps/sec locally."],
    knownLimitations: ["Discrete action space only in v1."],
    documentationNotes: "Foundation for multi-agent simulation in Stage 07.",
  }),

  /* ========================================================================
   * B. AGENT ENVIRONMENT PROJECTS
   * ====================================================================== */
  makeProject({
    slug: "containerized-terminal-env",
    title: "Containerized Terminal Environment",
    category: "agent-environment",
    stageId: "stage-03",
    status: "planned",
    overview:
      "Docker-isolated Linux terminal environment exposing a clean step(command) -> (stdout, stderr, exit_code, reward, done) API with hidden pytest/filesystem verifiers and sub-second resets.",
    problemStatement:
      "Agents executing shell commands require strict filesystem, process, and network isolation so malicious or buggy commands cannot escape the sandbox or corrupt subsequent episodes.",
    technicalObjectives: [
      "Run each episode inside a hardened, network-disabled Docker container with CPU/RAM/PID limits.",
      "Capture bounded stdout/stderr, exit codes, and step latency with strict command timeouts.",
      "Grade outcomes via hidden verifier scripts mounted only after episode termination.",
    ],
    architectureNodes: [
      { id: "n1", label: "Env Controller", role: "Python API", details: "Gym-like reset/step wrapper over Docker SDK." },
      { id: "n2", label: "Hardened Container", role: "Sandbox", details: "Non-root user, --network=none, cgroups, timeout guard." },
      { id: "n3", label: "Task Fixture", role: "Setup", details: "Deterministic repo/files initialized on reset." },
      { id: "n4", label: "Post-Episode Verifier", role: "Grader", details: "Hidden test script injected after agent stops." },
    ],
    systemComponents: [
      "Docker container lifecycle manager (warm pool + forced teardown)",
      "Command executor with pty/timeout/output truncation",
      "Task manifest loader (YAML/JSON)",
      "Hidden post-episode verifier runner",
    ],
    technologies: ["Python", "Docker", "Terminal-Bench", "Harbor", "pytest"],
    requiredSkillIds: ["python", "docker", "terminal-execution", "sandboxing", "graders-verifiers"],
    dependencySlugs: ["custom-gymnasium-env"],
    phases: [
      { id: "p1", name: "Sandbox Runtime", summary: "Docker SDK controller with cgroups, no-network, and timeout enforcement.", completed: false },
      { id: "p2", name: "Task Pack & Verifiers", summary: "Author 10+ deterministic Linux/Python/Git tasks with oracle solutions.", completed: false },
      { id: "p3", name: "Security & Replay", summary: "Verify container cleanup, hidden test isolation, and trajectory logging.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Build Docker container pool with non-root user, --network=none, and memory/PID caps", completed: false },
      { id: "t2", title: "Implement step(cmd) with hard timeout, output byte truncation, and structured JSONL logs", completed: false },
      { id: "t3", title: "Author 10 verifiable shell/debugging tasks with oracle scripts passing 100%", completed: false },
      { id: "t4", title: "Verify hidden tests are inaccessible during agent execution", completed: false },
    ],
    testingRequirements: [
      "Oracle solutions pass 10/10 tasks; empty agent passes 0/10.",
      "Fork-bomb and infinite-sleep commands terminate cleanly within timeout without leaking containers.",
    ],
    performanceMetrics: [
      "Container reset latency < 1.5s with pre-warmed image.",
      "Zero orphaned containers after 100 episode stress test.",
    ],
    knownLimitations: ["Relies on host Docker daemon; Firecracker/gVisor isolation deferred to Stage 07."],
    documentationNotes: "Core flagship Stage 03 project directly extending Harbor/Terminal-Bench experience.",
  }),

  makeProject({
    slug: "browser-agent-env",
    title: "Browser-Based Agent Environment",
    category: "agent-environment",
    stageId: "stage-03",
    status: "backlog",
    overview:
      "Playwright and BrowserGym-compatible web agent environment running self-hosted local web app fixtures with accessibility-tree observations and deterministic DOM/database state verifiers.",
    problemStatement:
      "Evaluating web agents on live public websites is non-deterministic and brittle; reproducible browser RL requires self-hosted fixtures with resettable state and exact DOM/backend assertions.",
    technicalObjectives: [
      "Expose structured accessibility-tree + viewport observations and bounded click/type/navigate actions.",
      "Host deterministic local web fixtures reset cleanly between episodes.",
      "Verify completion against backend/DOM state rather than URL string matching alone.",
    ],
    architectureNodes: [
      { id: "n1", label: "Local Web Fixture", role: "App", details: "Self-hosted multi-page app with resettable DB state." },
      { id: "n2", label: "Playwright Driver", role: "Executor", details: "Headless Chromium with strict action timeouts." },
      { id: "n3", label: "AXTree Extractor", role: "Observation", details: "Compact DOM/accessibility tree serializer." },
      { id: "n4", label: "DOM/State Verifier", role: "Grader", details: "Checks exact mutated records and DOM invariants." },
    ],
    systemComponents: ["BrowserGym-style env wrapper", "Local fixture server", "AXTree observation serializer", "State verifier suite"],
    technologies: ["Python", "Playwright", "BrowserGym", "WebArena", "Docker"],
    requiredSkillIds: ["browser-automation", "gymnasium-api", "docker", "graders-verifiers"],
    dependencySlugs: ["custom-gymnasium-env"],
    phases: [
      { id: "p1", name: "Fixture & Driver", summary: "Self-hosted app fixture + Playwright action executor.", completed: false },
      { id: "p2", name: "Tasks & Verifiers", summary: "Build 10 multi-step form/workflow tasks with DB/DOM verifiers.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Build self-hosted multi-page web fixture with one-call /reset endpoint", completed: false },
      { id: "t2", title: "Implement AXTree observation extractor and click/type/select action space", completed: false },
      { id: "t3", title: "Write 10 verifiable tasks with deterministic state checks", completed: false },
    ],
    testingRequirements: [
      "Deterministic scripted oracle passes 100% of tasks across 3 consecutive runs.",
      "Browser context leaks zero cookies/storage across episodes.",
    ],
    performanceMetrics: ["Episode reset < 500 ms via fixture reset endpoint."],
    knownLimitations: ["Text/AXTree observations first; pixel screenshot multimodal support is optional."],
    documentationNotes: "Directly builds on WootzApp browser/DOM RL benchmarking experience.",
  }),

  makeProject({
    slug: "repo-coding-env",
    title: "Repository-Level Coding Agent Environment",
    category: "agent-environment",
    stageId: "stage-03",
    status: "backlog",
    overview:
      "SWE-bench-inspired containerized repository environment where agents search code, edit files, run local tests, and submit a git diff graded against hidden fail-to-pass and pass-to-pass tests.",
    problemStatement:
      "Single-function coding prompts fail to measure repository navigation, multi-file edits, dependency understanding, and regression safety.",
    technicalObjectives: [
      "Mount pinned git repository snapshots at exact base commits inside isolated containers.",
      "Provide structured file-read, grep, patch-edit, and test-run tools.",
      "Evaluate final git diff against hidden fail-to-pass and pass-to-pass pytest suites.",
    ],
    architectureNodes: [
      { id: "n1", label: "Repo Snapshot", role: "Fixture", details: "Pinned git commit in container image." },
      { id: "n2", label: "Code Tools", role: "Actions", details: "read_file, search_code, apply_patch, run_cmd." },
      { id: "n3", label: "Patch Extractor", role: "Artifact", details: "Captures clean git diff on episode end." },
      { id: "n4", label: "Hidden Test Runner", role: "Verifier", details: "Applies hidden test patch and runs pytest." },
    ],
    systemComponents: ["Git snapshot container builder", "Code editing tool API", "Diff validator", "Hidden fail-to-pass test grader"],
    technologies: ["Python", "Docker", "SWE-bench", "Git", "pytest"],
    requiredSkillIds: ["terminal-execution", "docker", "sandboxing", "benchmarks", "graders-verifiers"],
    dependencySlugs: ["containerized-terminal-env"],
    phases: [
      { id: "p1", name: "Tool API & Container", summary: "File/search/patch tools inside pinned repo container.", completed: false },
      { id: "p2", name: "Task Suite & Grading", summary: "Curate 8–12 self-contained bug-fix tasks with hidden tests.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Implement structured code-navigation and patch tools with line-range validation", completed: false },
      { id: "t2", title: "Build hidden test patch applicator and fail-to-pass / pass-to-pass grader", completed: false },
    ],
    testingRequirements: ["Gold patch passes all fail-to-pass and pass-to-pass tests; base commit fails fail-to-pass."],
    performanceMetrics: ["Grading run completes in < 15s per task."],
    knownLimitations: ["Python repositories only in v1."],
    documentationNotes: "Core coding-agent RLVR environment target.",
  }),

  makeProject({
    slug: "tool-use-env",
    title: "Stateful Tool-Use Environment",
    category: "agent-environment",
    stageId: "stage-03",
    status: "backlog",
    overview:
      "Multi-tool API interaction environment with stateful local mock services (CRM, ticketing, calendar, email), strict Pydantic tool schemas, injected transient errors, and database-state verification.",
    problemStatement:
      "Tool-calling agents must handle schema errors, rate limits, partial state updates, and multi-step dependencies across APIs without hallucinating success.",
    technicalObjectives: [
      "Implement 6+ stateful tools backed by an in-memory/SQLite state store.",
      "Inject configurable transient API failures (429/500) to test recovery behavior.",
      "Verify final database state and side-effect invariants deterministically.",
    ],
    architectureNodes: [
      { id: "n1", label: "Tool Registry", role: "Schema", details: "JSON Schema / Pydantic validated tool contracts." },
      { id: "n2", label: "Stateful Mock DB", role: "World", details: "SQLite snapshot reset per episode." },
      { id: "n3", label: "Fault Injector", role: "Noise", details: "Deterministic seeded 429/503 error injection." },
      { id: "n4", label: "Invariant Checker", role: "Verifier", details: "Asserts exact DB rows and forbidden side-effects." },
    ],
    systemComponents: ["Pydantic tool router", "SQLite world state", "Seeded fault injector", "State diff verifier"],
    technologies: ["Python", "Pydantic", "SQLite", "FastAPI", "pytest"],
    requiredSkillIds: ["python", "tool-calling", "state-management", "data-validation"],
    dependencySlugs: ["custom-gymnasium-env"],
    phases: [
      { id: "p1", name: "Stateful Tools", summary: "Build SQLite-backed mock tools and strict schema validation.", completed: false },
      { id: "p2", name: "Faults & Tasks", summary: "Add seeded fault injection and 15 verifiable multi-tool scenarios.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Define 6 stateful tools with Pydantic input/output schemas", completed: false },
      { id: "t2", title: "Add seeded fault injection and state-diff verifier assertions", completed: false },
    ],
    testingRequirements: ["Deterministic replay under identical seed produces identical fault schedule."],
    performanceMetrics: ["Episode reset < 10 ms via SQLite in-memory clone."],
    knownLimitations: ["Mocked local APIs rather than live SaaS integrations (intentional for reproducibility)."],
    documentationNotes: "Connects cleanly to AgentMail reliability patterns and GTM workflow domains.",
  }),

  makeProject({
    slug: "long-horizon-task-env",
    title: "Long-Horizon Multi-Step Task Environment",
    category: "agent-environment",
    stageId: "stage-03",
    status: "backlog",
    overview:
      "Environment designed for 20–50+ step agent episodes featuring sub-goal milestones, context-window budget pressure, memory/checkpoint tools, and failure-recovery evaluation.",
    problemStatement:
      "Short 3-step tasks miss compounding errors, state drift, and memory degradation that dominate real autonomous engineering work.",
    technicalObjectives: [
      "Support 30+ step episodes with explicit step/token budgets and intermediate checkpoints.",
      "Track milestone completion curves alongside final binary task success.",
      "Measure recovery rate after mid-episode state perturbations.",
    ],
    architectureNodes: [
      { id: "n1", label: "Horizon Manager", role: "Budgets", details: "Tracks step count, token budget, and wall-clock limit." },
      { id: "n2", label: "Checkpoint Store", role: "Memory", details: "Allows state inspection and rollback metrics." },
      { id: "n3", label: "Milestone Tracker", role: "Progress", details: "Records ordered sub-goal completion without leaking rewards." },
      { id: "n4", label: "Recovery Evaluator", role: "Metrics", details: "Measures recovery after injected mid-task setbacks." },
    ],
    systemComponents: ["Step/budget controller", "Milestone DAG tracker", "Checkpoint serializer", "Long-horizon trajectory logger"],
    technologies: ["Python", "Docker", "OSWorld", "Harbor"],
    requiredSkillIds: ["agent-orchestration", "state-management", "trajectory-analysis"],
    dependencySlugs: ["containerized-terminal-env", "tool-use-env"],
    phases: [
      { id: "p1", name: "Milestone DAG", summary: "Define multi-stage task specs with verifiable checkpoints.", completed: false },
      { id: "p2", name: "Recovery Testing", summary: "Add mid-episode perturbation hooks and recovery scoring.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Implement step/budget enforcement and milestone DAG logging", completed: false },
      { id: "t2", title: "Author 5 long-horizon tasks (20+ steps) with oracle scripts", completed: false },
    ],
    testingRequirements: ["Budget exhaustion triggers truncation cleanly with partial milestone report."],
    performanceMetrics: ["Captures full 50-step trajectory with < 2% controller overhead."],
    knownLimitations: ["Long-horizon episodes are slower to iterate on without distributed rollouts (Stage 05)."],
    documentationNotes: "Prepares for Stage 05 distributed execution and Stage 06 agentic post-training.",
  }),

  /* ========================================================================
   * C. EVALUATION PROJECTS
   * ====================================================================== */
  makeProject({
    slug: "custom-agent-benchmark",
    title: "Custom Agent Benchmark Suite",
    category: "evaluation",
    stageId: "stage-04",
    status: "planned",
    overview:
      "A versioned, open-source 25+ task benchmark spanning terminal, coding, and tool-use scenarios with 3 difficulty tiers, hidden verifiers, canary contamination markers, and statistical scorecards.",
    problemStatement:
      "Public leaderboards saturate quickly and suffer from contamination; an RL Environment Engineer must know how to design, calibrate, version, and defend a benchmark from scratch.",
    technicalObjectives: [
      "Publish 25+ tasks across Easy, Medium, and Hard tiers with oracle solutions.",
      "Isolate hidden verification tests from the agent container runtime.",
      "Report pass@1, pass@k, Wilson confidence intervals, and paired model comparisons.",
    ],
    architectureNodes: [
      { id: "n1", label: "Task Registry", role: "Spec", details: "Versioned task manifests with difficulty & canary IDs." },
      { id: "n2", label: "Harness Runner", role: "Execution", details: "Harbor/Docker isolated execution per task." },
      { id: "n3", label: "Hidden Verifiers", role: "Grading", details: "Deterministic state/test assertions." },
      { id: "n4", label: "Stat Scorecard", role: "Reporting", details: "pass@k, CIs, McNemar paired tests, failure slices." },
    ],
    systemComponents: ["Task specification schema", "Containerized runner", "Hidden verifier suite", "Statistical scorecard generator"],
    technologies: ["Python", "Docker", "Harbor", "Terminal-Bench", "PostgreSQL", "pytest"],
    requiredSkillIds: ["benchmarks", "graders-verifiers", "statistical-testing", "terminal-execution"],
    dependencySlugs: ["containerized-terminal-env"],
    phases: [
      { id: "p1", name: "Schema & Harness", summary: "Define task manifest, version tagging, and isolated runner.", completed: false },
      { id: "p2", name: "Task Authoring", summary: "Create 25+ calibrated tasks with oracle solutions.", completed: false },
      { id: "p3", name: "Statistical Reporting", summary: "Add paired testing, CIs, and contamination audit.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Define benchmark task schema with difficulty tier, timeout, and canary string", completed: false },
      { id: "t2", title: "Author 25+ tasks and verify 100% oracle pass rate in CI", completed: false },
      { id: "t3", title: "Implement paired bootstrap & Wilson CI report generator", completed: false },
    ],
    testingRequirements: [
      "100% oracle pass rate; 0% null-agent pass rate.",
      "Every task runs cleanly in < 60s inside an isolated container.",
    ],
    performanceMetrics: ["Full 25-task oracle suite verifies in < 5 minutes locally."],
    knownLimitations: ["Initial model baselines require API budget or local open-weights serving."],
    documentationNotes: "Flagship Stage 04 portfolio artifact proving benchmark engineering depth.",
  }),

  makeProject({
    slug: "automated-grading-framework",
    title: "Automated Grading & Verification Framework",
    category: "evaluation",
    stageId: "stage-04",
    status: "backlog",
    overview:
      "Modular grading engine combining deterministic programmatic assertions (unit tests, AST, DOM, DB state) with optional calibrated LLM-as-a-judge rubrics and human adjudication queues.",
    problemStatement:
      "Relying purely on LLM judges introduces position/verbosity bias, while naive regex checks reject valid alternative solutions.",
    technicalObjectives: [
      "Support pluggable deterministic graders (pytest, DOM, SQL, JSON diff).",
      "Add calibrated rubric-judge fallback with gold-set agreement tracking (Cohen's kappa).",
      "Emit structured per-criterion verdict logs for auditability.",
    ],
    architectureNodes: [
      { id: "n1", label: "Artifact Collector", role: "Input", details: "Collects diff, stdout, DOM, and DB snapshot." },
      { id: "n2", label: "Deterministic Tier", role: "Primary", details: "Exact programmatic invariants run first." },
      { id: "n3", label: "Rubric Judge Tier", role: "Secondary", details: "Anchored criteria calibrated against gold set." },
      { id: "n4", label: "Audit Verdict", role: "Output", details: "Structured JSON verdict with evidence pointers." },
    ],
    systemComponents: ["Grader plugin registry", "Deterministic verifier adapters", "Rubric calibration checker", "Verdict schema"],
    technologies: ["Python", "Pydantic", "Harbor", "pytest"],
    requiredSkillIds: ["graders-verifiers", "benchmarks", "statistical-testing", "data-validation"],
    dependencySlugs: ["reward-verifier-suite"],
    phases: [
      { id: "p1", name: "Deterministic Core", summary: "Plugin API for test, diff, and state graders.", completed: false },
      { id: "p2", name: "Calibration Layer", summary: "Gold-set agreement metrics and rubric anchor runner.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Build pluggable Grader interface with deterministic adapters", completed: false },
      { id: "t2", title: "Implement Cohen's kappa & confusion-matrix calibration check", completed: false },
    ],
    testingRequirements: ["Planted-defect fixtures catch 100% of injected regressions."],
    performanceMetrics: ["Deterministic grading < 2s per episode artifact."],
    knownLimitations: ["LLM judge tier requires external model endpoint when enabled."],
    documentationNotes: "Formalizes evaluation calibration habits from Caudal/Snorkel and FoCDoT work.",
  }),

  makeProject({
    slug: "trajectory-evaluator",
    title: "Trajectory Evaluator & Failure Analyzer",
    category: "evaluation",
    stageId: "stage-04",
    status: "backlog",
    overview:
      "Diagnostic tool for inspecting multi-turn agent trajectories, automatically tagging failure modes (planning loop, tool misuse, context overflow, hallucinated completion, env error) and comparing runs.",
    problemStatement:
      "Aggregate pass rates hide why agents fail; improving environments or policies requires structured trajectory-level root-cause analysis.",
    technicalObjectives: [
      "Parse standardized JSONL trajectories into step-level timelines.",
      "Classify failures into an explicit taxonomy with rule-based detectors.",
      "Generate side-by-side run diffs highlighting regressions and improvements.",
    ],
    architectureNodes: [
      { id: "n1", label: "JSONL Ingestor", role: "Parser", details: "Validates trajectory schema via Pydantic." },
      { id: "n2", label: "Loop & Error Detectors", role: "Analysis", details: "Detects repeated actions, schema errors, timeouts." },
      { id: "n3", label: "Taxonomy Tagger", role: "Classification", details: "Assigns primary and secondary failure labels." },
      { id: "n4", label: "Slice Reporter", role: "Output", details: "Markdown/JSON breakdown by task and failure class." },
    ],
    systemComponents: ["Trajectory parser", "Failure taxonomy rules", "Run diff comparator", "CLI/HTML summary report"],
    technologies: ["Python", "Pydantic", "PostgreSQL", "OpenTelemetry"],
    requiredSkillIds: ["trajectory-analysis", "data-validation", "benchmarks"],
    dependencySlugs: ["containerized-terminal-env"],
    phases: [
      { id: "p1", name: "Schema & Detectors", summary: "Parse trajectories and detect action loops/timeouts/tool errors.", completed: false },
      { id: "p2", name: "Diff & Slices", summary: "Build paired run comparison and failure slice tables.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Define canonical Trajectory JSONL schema and validator", completed: false },
      { id: "t2", title: "Implement automated detectors for action loops, tool schema errors, and false completion claims", completed: false },
    ],
    testingRequirements: ["Synthetic failure trajectories classified with 100% precision on unit fixtures."],
    performanceMetrics: ["Analyzes 1,000 trajectories (< 50 steps each) in < 3 seconds."],
    knownLimitations: ["Rule-based detectors catch structural failures; semantic reasoning flaws still need human/judge inspection."],
    documentationNotes: "Directly supports Stage 04 evaluation and Stage 06 trajectory filtering.",
  }),

  makeProject({
    slug: "adversarial-env-testing",
    title: "Adversarial Environment Testing Harness",
    category: "evaluation",
    stageId: "stage-04",
    status: "backlog",
    overview:
      "Red-team test suite that probes custom RL and agent environments for sandbox escapes, hidden-test leakage, nondeterminism, resource exhaustion, and edge-case crashes.",
    problemStatement:
      "RL policies are relentless optimizers: if an environment has a bug, leaky path, or timing exploit, an RL agent will discover and exploit it during training.",
    technicalObjectives: [
      "Automate probes for filesystem test leakage, env-var inspection, and network egress.",
      "Inject malformed actions, huge payloads, and boundary conditions.",
      "Produce a pass/fail environment reliability certification report.",
    ],
    architectureNodes: [
      { id: "n1", label: "Red-Team Agents", role: "Probes", details: "Scripted exploit policies (leak, egress, resource, fuzz)." },
      { id: "n2", label: "Target Env", role: "SUT", details: "Any Gymnasium or containerized agent env." },
      { id: "n3", label: "Invariant Monitor", role: "Audit", details: "Checks host isolation, container cleanup, and zero exploit reward." },
      { id: "n4", label: "Reliability Report", role: "Gate", details: "CI gate blocking release on any exploit success." },
    ],
    systemComponents: ["Exploit probe library", "Fuzz action generator", "Resource leak monitor", "CI reliability gate"],
    technologies: ["Python", "Docker", "pytest", "Hypothesis"],
    requiredSkillIds: ["adversarial-testing", "sandboxing", "graders-verifiers"],
    dependencySlugs: ["containerized-terminal-env", "custom-agent-benchmark"],
    phases: [
      { id: "p1", name: "Security & Leak Probes", summary: "Test egress denial, test-file isolation, and env-var scrubbing.", completed: false },
      { id: "p2", name: "Fuzz & Chaos", summary: "Boundary action fuzzing and resource exhaustion tests.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Write scripted probes attempting network egress, /proc inspection, and test tampering", completed: false },
      { id: "t2", title: "Integrate reliability certification suite as a reusable pytest plugin", completed: false },
    ],
    testingRequirements: ["All exploit probes must fail to earn reward or escape isolation."],
    performanceMetrics: ["Full red-team sweep finishes in < 2 minutes per environment."],
    knownLimitations: ["Covers common container/verifier attack surfaces; not a formal kernel security audit."],
    documentationNotes: "Implements Workflow E (Environment Reliability Testing) in executable code.",
  }),

  makeProject({
    slug: "reward-hacking-detector",
    title: "Reward Hacking Detection Suite",
    category: "evaluation",
    stageId: "stage-04",
    status: "backlog",
    overview:
      "Diagnostic pipeline that flags reward-hacking anomalies in training and evaluation rollouts by cross-checking proxy rewards against independent hidden invariants, action entropy, and trajectory length spikes.",
    problemStatement:
      "Reward hacking often looks like rapid progress on primary metrics until held-out evaluation collapses.",
    technicalObjectives: [
      "Detect divergence between training reward and independent held-out invariant checks.",
      "Flag suspicious trajectory length collapse/explosion, repetitive action loops, and test-modification diffs.",
      "Provide automated alerts in trajectory evaluation reports.",
    ],
    architectureNodes: [
      { id: "n1", label: "Rollout Stream", role: "Input", details: "Episode rewards, lengths, diffs, and actions." },
      { id: "n2", label: "Anomaly Detectors", role: "Checks", details: "Diff-tamper check, entropy drop, length outlier." },
      { id: "n3", label: "Proxy vs. True Audit", role: "Cross-check", details: "Samples episodes against strict secondary oracle." },
      { id: "n4", label: "Alert Report", role: "Output", details: "Ranked suspicious episodes for engineer review." },
    ],
    systemComponents: ["Diff-tamper detector", "Distribution shift monitor", "Suspicious episode ranker"],
    technologies: ["Python", "NumPy", "Pydantic", "pytest"],
    requiredSkillIds: ["reward-functions", "adversarial-testing", "trajectory-analysis"],
    dependencySlugs: ["trajectory-evaluator", "reward-verifier-suite"],
    phases: [
      { id: "p1", name: "Planted Hack Fixtures", summary: "Create synthetic reward-hacking trajectories for testing.", completed: false },
      { id: "p2", name: "Detectors", summary: "Implement diff-tamper, loop, and proxy-divergence detectors.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Build synthetic reward-hacking trajectory dataset (test deletion, exit-code spoofing, loop farming)", completed: false },
      { id: "t2", title: "Implement detectors achieving >= 95% recall on planted hacks", completed: false },
    ],
    testingRequirements: ["Detects all planted reward-hacking patterns with low false-positive rate on clean oracle runs."],
    performanceMetrics: ["Scans 10k trajectory summaries in < 5s."],
    knownLimitations: ["Novel semantic hacks require periodic human spot-checks alongside automated rules."],
    documentationNotes: "Directly answers frontier-lab interview questions on reward hacking.",
  }),

  /* ========================================================================
   * D. INFRASTRUCTURE PROJECTS
   * ====================================================================== */
  makeProject({
    slug: "distributed-rollout-engine",
    title: "Distributed Rollout Engine (Ray + Docker)",
    category: "infrastructure",
    stageId: "stage-05",
    status: "planned",
    overview:
      "Multi-worker distributed rollout system using Ray actors and Redis Streams to run concurrent containerized environments, collect validated trajectories, and recover automatically from worker crashes.",
    problemStatement:
      "Single-process environment loops cannot generate enough trajectories for benchmark sweeps or LLM RL post-training; engineers must orchestrate parallel workers with fault tolerance.",
    technicalObjectives: [
      "Scale environment rollouts across N concurrent Ray actor workers.",
      "Dispatch tasks via Redis Streams with consumer-group acks and dead-letter recovery.",
      "Measure throughput scaling (episodes/min, steps/sec) and p95 step latency across 1, 2, 4, 8 workers.",
    ],
    architectureNodes: [
      { id: "n1", label: "Task Producer", role: "Queue", details: "Enqueues rollout specs into Redis Streams." },
      { id: "n2", label: "Ray Actor Pool", role: "Workers", details: "Manages warm Docker containers and agent loops." },
      { id: "n3", label: "Trajectory Validator", role: "Quality", details: "Validates schema before sink commit." },
      { id: "n4", label: "Storage & Metrics", role: "Sink", details: "Writes Parquet + Postgres metadata; exposes Prometheus." },
    ],
    systemComponents: ["Ray rollout actor pool", "Redis Streams broker", "Container lifecycle pool", "Throughput benchmark harness"],
    technologies: ["Python", "Ray", "Docker", "Redis", "Prometheus", "PostgreSQL"],
    requiredSkillIds: ["ray", "docker", "redis", "trajectory-storage", "python"],
    dependencySlugs: ["containerized-terminal-env"],
    phases: [
      { id: "p1", name: "Ray Worker Pool", summary: "Parallelize local env execution with Ray actors.", completed: false },
      { id: "p2", name: "Queue & Fault Tolerance", summary: "Add Redis Streams, heartbeats, and crash reassignment.", completed: false },
      { id: "p3", name: "Scaling Benchmark", summary: "Profile scaling curves and container warm-pool speedups.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Build Ray actor pool managing containerized environment instances", completed: false },
      { id: "t2", title: "Add Redis Streams task queue with XAUTOCLAIM crash recovery", completed: false },
      { id: "t3", title: "Run chaos test killing 25% of workers mid-rollout and verify 100% task completion", completed: false },
    ],
    testingRequirements: [
      "Killing a worker mid-episode triggers clean reassignment with zero duplicate committed trajectories.",
    ],
    performanceMetrics: [
      "Measured scaling speedup from 1 to 4+ workers documented with real local benchmark numbers.",
    ],
    knownLimitations: ["Local host CPU/RAM caps max concurrent containers; cloud cluster deployment is Stage 07."],
    documentationNotes: "Core Stage 05 systems engineering centerpiece.",
  }),

  makeProject({
    slug: "env-orchestration-platform",
    title: "Environment Orchestration Platform (Kubernetes)",
    category: "infrastructure",
    stageId: "stage-05",
    status: "backlog",
    overview:
      "Kubernetes-based environment sandbox orchestrator using ephemeral pods, NetworkPolicies (zero egress), ResourceQuotas, and an HTTP control plane for provisioning and tearing down environments.",
    problemStatement:
      "Managing raw Docker sockets on a single host does not scale to multi-node clusters or untrusted multi-tenant agent execution.",
    technicalObjectives: [
      "Expose a FastAPI control plane that provisions/resets/destroys isolated Kubernetes sandbox pods.",
      "Enforce PodSecurityStandards, CPU/RAM limits, and default-deny NetworkPolicies.",
      "Reap stale or orphaned pods automatically via TTL controllers.",
    ],
    architectureNodes: [
      { id: "n1", label: "Control Plane API", role: "FastAPI", details: "Lease, step-proxy, and release endpoints." },
      { id: "n2", label: "K8s Scheduler", role: "Orchestration", details: "Creates ephemeral sandbox pods in isolated namespace." },
      { id: "n3", label: "NetworkPolicy", role: "Security", details: "Default-deny egress + restricted control-plane ingress." },
      { id: "n4", label: "TTL Reaper", role: "Reliability", details: "Garbage-collects leaked pods past lease expiry." },
    ],
    systemComponents: ["FastAPI lease manager", "Kubernetes manifests & Helm/Kustomize", "NetworkPolicy rules", "Pod reaper"],
    technologies: ["Python", "FastAPI", "Kubernetes", "Docker", "Redis"],
    requiredSkillIds: ["kubernetes", "docker", "isolation", "sandboxing", "redis"],
    dependencySlugs: ["distributed-rollout-engine"],
    phases: [
      { id: "p1", name: "Local kind Cluster", summary: "Deploy sandbox namespace with NetworkPolicy and ResourceQuota.", completed: false },
      { id: "p2", name: "Lease Control Plane", summary: "Build FastAPI pod lease manager and TTL reaper.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Write Kubernetes manifests with non-root securityContext and egress-deny NetworkPolicy", completed: false },
      { id: "t2", title: "Build lease API + TTL reaper and verify on local kind cluster", completed: false },
    ],
    testingRequirements: ["Pod egress test fails to reach external internet; expired leases are reaped within 30s."],
    performanceMetrics: ["Pod warm-pool lease acquisition < 1s."],
    knownLimitations: ["Tested on local kind/k3s cluster unless cloud GPU/CPU nodes are provisioned."],
    documentationNotes: "Directly demonstrates Kubernetes + sandbox isolation competence.",
  }),

  makeProject({
    slug: "trajectory-storage-service",
    title: "Trajectory Storage & Dataset Service",
    category: "infrastructure",
    stageId: "stage-05",
    status: "backlog",
    overview:
      "Hybrid Parquet + PostgreSQL trajectory ingestion and query service supporting Kafka/Redpanda event streams, strict schema validation, deduplication, and RLVR training dataset export.",
    problemStatement:
      "Dumping raw JSON logs to disk breaks down quickly once you have tens of thousands of multi-turn episodes that need fast filtering by env version, reward, and failure tag.",
    technicalObjectives: [
      "Ingest structured episode trajectories via batch API or Kafka/Redpanda topic.",
      "Store heavy step payloads in partitioned Parquet and queryable metadata in PostgreSQL.",
      "Export filtered, deduplicated training datasets with immutable lineage manifests.",
    ],
    architectureNodes: [
      { id: "n1", label: "Stream / Ingest API", role: "Ingress", details: "Kafka/Redpanda topic or HTTP batch endpoint." },
      { id: "n2", label: "Schema Validator", role: "Quality", details: "Pydantic/Arrow validation + DLQ for malformed rows." },
      { id: "n3", label: "Parquet Sink", role: "Blobs", details: "Partitioned by env_version and date." },
      { id: "n4", label: "Postgres Catalog", role: "Index", details: "Fast SQL filtering by task, reward, model, and tags." },
    ],
    systemComponents: ["Schema validator", "Kafka/Redpanda consumer", "Parquet writer", "Postgres metadata catalog", "Dataset exporter CLI"],
    technologies: ["Python", "PostgreSQL", "Kafka", "PyArrow", "Pydantic", "Docker"],
    requiredSkillIds: ["trajectory-storage", "dataset-pipelines", "data-validation", "sql", "kafka"],
    dependencySlugs: ["distributed-rollout-engine"],
    phases: [
      { id: "p1", name: "Schema & Catalog", summary: "Design Postgres tables and Parquet partitioning layout.", completed: false },
      { id: "p2", name: "Stream & Export", summary: "Add Redpanda consumer and RLVR JSONL/Parquet exporter.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Create Postgres schema with indexes on env_version, task_id, reward, and run_id", completed: false },
      { id: "t2", title: "Build Parquet writer + dataset export CLI with content-hash deduplication", completed: false },
    ],
    testingRequirements: ["Round-trip ingest -> query -> export preserves 100% of fields and drops duplicates."],
    performanceMetrics: ["Ingests 1,000 multi-turn episodes in < 5s locally."],
    knownLimitations: ["Local filesystem / MinIO object store instead of cloud S3 by default."],
    documentationNotes: "Bridges Stage 05 infrastructure with Stage 06 training data pipelines.",
  }),

  makeProject({
    slug: "env-observability-dashboard",
    title: "Environment Observability Dashboard",
    category: "infrastructure",
    stageId: "stage-05",
    status: "backlog",
    overview:
      "Prometheus, Grafana, and OpenTelemetry instrumentation stack tracking rollout throughput, reset/step latency histograms, container error rates, reward distributions, and estimated compute cost.",
    problemStatement:
      "Silent container OOMs, degrading reset times, and sudden reward-distribution shifts waste hours of compute unless surfaced in real time.",
    technicalObjectives: [
      "Instrument environment workers with Prometheus metrics and OpenTelemetry spans.",
      "Provision version-controlled Grafana dashboards for latency, throughput, failures, and rewards.",
      "Configure alert rules for elevated timeout rates and reward collapse.",
    ],
    architectureNodes: [
      { id: "n1", label: "OTel & Prom SDK", role: "Instrumentation", details: "Embedded in rollout workers and verifiers." },
      { id: "n2", label: "Prometheus", role: "Metrics", details: "Scrapes counters, gauges, and latency histograms." },
      { id: "n3", label: "OTel Collector", role: "Traces", details: "Captures episode -> step -> tool -> verifier spans." },
      { id: "n4", label: "Grafana", role: "Dashboards", details: "Versioned JSON dashboards & alert rules." },
    ],
    systemComponents: ["Python metrics/tracing middleware", "Docker Compose Prometheus+Grafana stack", "Provisioned dashboard JSON", "Alert rules"],
    technologies: ["Python", "Prometheus", "Grafana", "OpenTelemetry", "Docker"],
    requiredSkillIds: ["docker", "trajectory-analysis"],
    dependencySlugs: ["distributed-rollout-engine"],
    phases: [
      { id: "p1", name: "Instrumentation", summary: "Add counters, histograms, and OTel spans to rollout engine.", completed: false },
      { id: "p2", name: "Dashboards & Alerts", summary: "Export reproducible Grafana dashboards and alert configs.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Instrument reset_latency, step_latency, episodes_total, and verifier_errors metrics", completed: false },
      { id: "t2", title: "Create Docker Compose stack with provisioned Grafana dashboard JSON", completed: false },
    ],
    testingRequirements: ["Integration test verifies /metrics endpoint exposes all documented series."],
    performanceMetrics: ["Instrumentation overhead < 1% of step wall-clock time."],
    knownLimitations: ["Trace retention configured for local development windows."],
    documentationNotes: "Directly answers observability requirements in Stage 05 and Stage 07.",
  }),

  makeProject({
    slug: "scalable-execution-infra",
    title: "Scalable Execution Infrastructure Blueprint",
    category: "infrastructure",
    stageId: "stage-07",
    status: "backlog",
    overview:
      "Production reference architecture and load-testing harness combining Kubernetes worker pools, warm container caches, backpressure queues, and cost-per-rollout modeling.",
    problemStatement:
      "Moving from 10 parallel containers to 1,000+ requires solving image distribution, cold-start latency, I/O contention, and queue backpressure.",
    technicalObjectives: [
      "Benchmark warm-pool vs. cold-start container latencies under concurrent load.",
      "Document capacity planning and cost-per-1,000-rollouts calculations.",
      "Verify graceful degradation under queue saturation and node eviction.",
    ],
    architectureNodes: [
      { id: "n1", label: "Load Generator", role: "Stress", details: "Drives synthetic burst rollout demand." },
      { id: "n2", label: "Warm Pool", role: "Optimization", details: "Pre-initialized sandboxes ready for instant lease." },
      { id: "n3", label: "Backpressure Queue", role: "Stability", details: "Bounds in-flight episodes to protect host I/O." },
      { id: "n4", label: "Cost & SLA Report", role: "Output", details: "p50/p95/p99 latency and resource utilization." },
    ],
    systemComponents: ["Warm-pool controller", "Backpressure scheduler", "Load-test suite", "Capacity & cost model"],
    technologies: ["Kubernetes", "Ray", "Docker", "Redis", "Kafka", "Prometheus"],
    requiredSkillIds: ["kubernetes", "ray", "isolation", "gpu-execution", "kafka"],
    dependencySlugs: ["env-orchestration-platform", "env-observability-dashboard"],
    phases: [
      { id: "p1", name: "Warm Pool & Backpressure", summary: "Implement pre-warmed pool and bounded concurrency.", completed: false },
      { id: "p2", name: "Load & Cost Study", summary: "Run burst tests and publish measured latency/cost trade-offs.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Benchmark cold-start vs. warm-pool p95 reset latency under 10x burst", completed: false },
      { id: "t2", title: "Write architecture ADR detailing scaling bottlenecks and cost model", completed: false },
    ],
    testingRequirements: ["Zero OOM kills or dropped tasks under 2x saturation load test."],
    performanceMetrics: ["Warm-pool cuts p95 reset latency by >= 60% vs. cold container create."],
    knownLimitations: ["Multi-node GPU cluster measurements require rented cloud compute when run at scale."],
    documentationNotes: "Stage 07 production systems capstone component.",
  }),

  /* ========================================================================
   * E. ADVANCED PROJECTS
   * ====================================================================== */
  makeProject({
    slug: "llm-post-training-env",
    title: "LLM Post-Training Environment (Multi-Turn RLVR)",
    category: "advanced",
    stageId: "stage-06",
    status: "planned",
    overview:
      "Multi-turn coding and tool-use environment purpose-built for LLM post-training (TRL / verl / OpenRLHF) with vLLM rollout serving, strict observation token masking, and deterministic verifiable rewards.",
    problemStatement:
      "Standard Gymnasium envs assume fixed numeric vectors; LLM post-training environments must emit tokenized multi-turn transcripts, exact loss masks (so environment output tokens are not trained as policy actions), and fast verifiable rewards.",
    technicalObjectives: [
      "Connect multi-turn environment execution to an OpenAI-compatible vLLM/SGLang rollout engine.",
      "Produce exact assistant-vs-environment token loss masks verified by unit tests.",
      "Export rollouts directly in TRL/verl-compatible dataset schemas.",
    ],
    architectureNodes: [
      { id: "n1", label: "vLLM / SGLang", role: "Policy", details: "Batched multi-turn generation with prefix caching." },
      { id: "n2", label: "Tool Sandbox", role: "Environment", details: "Executes code/terminal actions and returns observations." },
      { id: "n3", label: "Token Masker", role: "Contract", details: "Marks assistant tokens=1, prompt/env tokens=0." },
      { id: "n4", label: "Verifiable Reward", role: "Signal", details: "Deterministic test/state reward + format checks." },
    ],
    systemComponents: ["Async vLLM rollout client", "Multi-turn env adapter", "Token-mask generator", "Verifiable reward endpoint"],
    technologies: ["Python", "PyTorch", "vLLM", "SGLang", "TRL", "verl", "Docker"],
    requiredSkillIds: ["rlvr", "grpo", "vllm", "terminal-execution", "pytorch"],
    dependencySlugs: ["containerized-terminal-env", "distributed-rollout-engine"],
    phases: [
      { id: "p1", name: "Rollout & Masking Contract", summary: "Implement multi-turn rollout loop and verified token masking.", completed: false },
      { id: "p2", name: "Trainer Integration", summary: "Validate dataset & remote reward server against TRL / verl.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Build multi-turn rollout loop with exact assistant/observation token mask unit tests", completed: false },
      { id: "t2", title: "Expose HTTP verifiable reward server compatible with OpenRLHF/verl", completed: false },
    ],
    testingRequirements: ["Unit test proves 0% of environment observation tokens have loss_mask == 1."],
    performanceMetrics: ["Prefix caching reduces multi-turn prefill latency measurably on 5+ turn episodes."],
    knownLimitations: ["Full model weight updates require GPU access (local 0.5B–3B model or rented GPU)."],
    documentationNotes: "Directly bridges Environment Engineering and Frontier LLM Post-Training.",
  }),

  makeProject({
    slug: "rlvr-experiment-platform",
    title: "RLVR Experimentation Platform (GRPO)",
    category: "advanced",
    stageId: "stage-06",
    status: "backlog",
    overview:
      "Reproducible experimentation harness for running small-model GRPO/PPO post-training with verifiable rewards, trajectory filtering, KL/entropy tracking, and held-out benchmark evaluation.",
    problemStatement:
      "Understanding post-training dynamics requires observing real reward curves, entropy collapse, length hacking, and generalization gaps firsthand on verifiable tasks.",
    technicalObjectives: [
      "Run GRPO on a small open-weights model (e.g. 0.5B–3B) over a verifiable coding/math task set.",
      "Compare raw binary reward vs. format+outcome reward and log response length & KL divergence.",
      "Evaluate checkpoints on a held-out test split to measure true generalization vs. reward hacking.",
    ],
    architectureNodes: [
      { id: "n1", label: "Task Split", role: "Data", details: "Train / validation / held-out verifiable tasks." },
      { id: "n2", label: "Group Rollouts", role: "GRPO", details: "Samples G completions per prompt via vLLM." },
      { id: "n3", label: "Verifier & Filter", role: "Scoring", details: "Computes group-relative advantages and filters degenerate runs." },
      { id: "n4", label: "Held-Out Eval", role: "Verification", details: "Tracks pass@1 and failure modes per checkpoint." },
    ],
    systemComponents: ["TRL/verl GRPO config", "Verifiable reward function", "Trajectory filter", "Checkpoint evaluation runner"],
    technologies: ["Python", "PyTorch", "TRL", "verl", "vLLM", "OpenRLHF"],
    requiredSkillIds: ["grpo", "rlvr", "ppo", "pytorch", "distributed-training", "dataset-pipelines"],
    dependencySlugs: ["llm-post-training-env", "reward-hacking-detector"],
    phases: [
      { id: "p1", name: "Small-Model GRPO Run", summary: "Run end-to-end GRPO on verifiable math/code tasks.", completed: false },
      { id: "p2", name: "Ablation & Held-Out Report", summary: "Document reward curves, KL, length trends, and held-out pass@1.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Configure reproducible GRPO run with TRL or verl on verifiable tasks", completed: false },
      { id: "t2", title: "Log reward, KL, entropy, mean response length, and held-out accuracy per step", completed: false },
    ],
    testingRequirements: ["Training config and seed reproduce logged metrics within expected variance."],
    performanceMetrics: ["Measurable held-out pass@1 improvement over base checkpoint with zero test leakage."],
    knownLimitations: ["Requires single/multi-GPU compute for training runs."],
    documentationNotes: "High-signal Stage 06 proof of post-training literacy.",
  }),

  makeProject({
    slug: "multi-agent-sim-framework",
    title: "Multi-Agent Simulation Framework",
    category: "advanced",
    stageId: "stage-07",
    status: "backlog",
    overview:
      "Extensible multi-agent simulation harness supporting mixed LLM + scripted agents, partial observability, structured communication channels, and deterministic replay for emergent behavior studies.",
    problemStatement:
      "Evaluating coordination, negotiation, and red-team/blue-team agent dynamics requires deterministic multi-agent orchestration beyond single-agent loops.",
    technicalObjectives: [
      "Support heterogeneous policies (LLM, heuristic, RL) inside one PettingZoo/Ray simulation.",
      "Record per-agent observations, messages, and world-state diffs deterministically.",
      "Measure coordination efficiency and adversarial robustness.",
    ],
    architectureNodes: [
      { id: "n1", label: "World Engine", role: "Sim", details: "Deterministic multi-agent transition kernel." },
      { id: "n2", label: "Policy Adapters", role: "Agents", details: "Pluggable scripted, RL, or LLM policies." },
      { id: "n3", label: "Comms Bus", role: "Messages", details: "Bounded message channel with audit logs." },
      { id: "n4", label: "Replay & Metrics", role: "Eval", details: "Deterministic replay and payoff matrix reporting." },
    ],
    systemComponents: ["Simulation kernel", "Policy adapter registry", "Message bus", "Replay viewer"],
    technologies: ["Python", "PettingZoo", "Ray", "PyTorch"],
    requiredSkillIds: ["simulation-design", "ray", "agent-orchestration"],
    dependencySlugs: ["multi-agent-env", "distributed-rollout-engine"],
    phases: [
      { id: "p1", name: "Kernel & Adapters", summary: "Build deterministic kernel with scripted + LLM adapters.", completed: false },
      { id: "p2", name: "Scenarios", summary: "Run red-team/blue-team and cooperative allocation scenarios.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Build pluggable policy adapter layer supporting heuristic and LLM agents", completed: false },
      { id: "t2", title: "Verify deterministic replay of multi-agent transcripts", completed: false },
    ],
    testingRequirements: ["Scripted policy runs reproduce identical trajectories across seeds."],
    performanceMetrics: ["Supports 10+ concurrent simulated rooms via Ray."],
    knownLimitations: ["LLM agent speed bounded by inference server throughput."],
    documentationNotes: "Optional Stage 07 specialization project.",
  }),

  makeProject({
    slug: "end-to-end-agent-platform",
    title: "End-to-End Agent Training & Evaluation Platform",
    category: "advanced",
    stageId: "stage-07",
    status: "backlog",
    overview:
      "Flagship capstone unifying containerized agent environments, distributed Ray rollouts, hidden verifiable graders, Parquet/Postgres trajectory storage, Prometheus/Grafana observability, and RLVR export.",
    problemStatement:
      "Frontier AI teams hire RL Environment Engineers who can own the entire loop from sandboxed task specification to distributed rollout collection, verification, observability, and trainer data handoff.",
    technicalObjectives: [
      "Integrate Stage 03 environments, Stage 04 benchmark/verifiers, Stage 05 distributed infra, and Stage 06 RLVR adapters into one cohesive repository.",
      "Enforce security sandboxing, deterministic versioning, and automated reliability CI gates.",
      "Publish comprehensive architecture docs, measured benchmarks, and reproducible local demo setup.",
    ],
    architectureNodes: [
      { id: "n1", label: "Versioned Envs", role: "Sandboxes", details: "Terminal, browser, and repo-coding containers." },
      { id: "n2", label: "Distributed Rollouts", role: "Execution", details: "Ray + Redis/K8s workers with fault tolerance." },
      { id: "n3", label: "Verifiers & Eval", role: "Grading", details: "Hidden tests, reward-hacking checks, paired stats." },
      { id: "n4", label: "Store & RLVR Export", role: "Data + Obs", details: "Parquet/Postgres + Grafana + TRL/verl export." },
    ],
    systemComponents: [
      "Unified environment registry",
      "Distributed rollout orchestrator",
      "Automated verification & adversarial test suite",
      "Trajectory store + RLVR exporter",
      "Prometheus/Grafana observability stack",
    ],
    technologies: ["Python", "Docker", "Kubernetes", "Ray", "Redis", "PostgreSQL", "vLLM", "verl", "Prometheus", "Grafana"],
    requiredSkillIds: [
      "python",
      "docker",
      "kubernetes",
      "ray",
      "terminal-execution",
      "benchmarks",
      "rlvr",
      "sandboxing",
      "trajectory-storage",
    ],
    dependencySlugs: [
      "custom-agent-benchmark",
      "distributed-rollout-engine",
      "trajectory-storage-service",
      "env-observability-dashboard",
      "llm-post-training-env",
    ],
    phases: [
      { id: "p1", name: "Unified Architecture", summary: "Connect env registry, rollout engine, and verifier service.", completed: false },
      { id: "p2", name: "Hardening & Observability", summary: "Add security checks, chaos tests, and Grafana dashboards.", completed: false },
      { id: "p3", name: "Capstone Release", summary: "Publish docs, architecture diagrams, and measured load/eval benchmarks.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Wire unified CLI launching envs, distributed rollouts, verifiers, and trajectory store", completed: false },
      { id: "t2", title: "Pass full adversarial, chaos, and end-to-end RLVR export CI gates", completed: false },
      { id: "t3", title: "Publish capstone architecture guide with real measured latency and throughput numbers", completed: false },
    ],
    testingRequirements: [
      "End-to-end smoke test runs rollout -> verification -> storage -> RLVR export cleanly in CI.",
      "All security and reward-hacking probes blocked.",
    ],
    performanceMetrics: [
      "Published p50/p95 step latency, worker scaling factor, and crash-recovery time.",
    ],
    knownLimitations: ["Local single-machine demo scales horizontally when pointed at a Kubernetes/Ray cluster."],
    documentationNotes: "Ultimate Stage 07 portfolio proof for frontier RL Environment Engineer roles.",
  }),

  /* ========================================================================
   * EXISTING PORTFOLIO INTEGRATIONS (SECTION 6 — HONESTLY SCOPED)
   * ====================================================================== */
  makeProject({
    slug: "existing-openai-rlhf",
    title: "OpenAI-RLHF (Existing Archive → RLVR Extension)",
    category: "existing-integration",
    stageId: "stage-06",
    status: "in-progress",
    isExistingPortfolioWork: true,
    existingScopeNote:
      "Existing public repository (`ayushrai-hub/OpenAI-RLHF`): an archive of coding-evaluation tasks with reference completions/tests (`Months`) and multi-turn A/B preference pairs (`Colosseum`, ~1,450 Python files). The repo explicitly states it does NOT contain an RLHF, PPO, or DPO trainer.",
    proposedExtensionNote:
      "Proposed extension: wrap a clean subset of verified coding tasks into a deterministic Dockerized RLVR environment, add automated unit-test verifiers, and export preference/verifiable trajectories consumable by TRL or verl.",
    overview:
      "Integrates Ayush's existing OpenAI-RLHF evaluation and preference archive into the RL Environment Engineer roadmap without misrepresenting it as a trained RLHF model or PPO trainer.",
    problemStatement:
      "Static preference and coding-task archives demonstrate evaluation literacy, but RL Environment Engineering requires turning static tasks into executable, resettable environments with verifiable rewards.",
    technicalObjectives: [
      "Audit reusable coding tasks and reference unit tests from the existing archive.",
      "Wrap selected tasks into isolated Docker containers with automated pass/fail verifiers.",
      "Export standardized RLVR / preference datasets ready for TRL or OpenRLHF ingestion.",
    ],
    architectureNodes: [
      { id: "n1", label: "Existing Archive", role: "Verified Input", details: "Coding tasks, reference solutions, and A/B pairs." },
      { id: "n2", label: "Task Normalizer", role: "Extension", details: "Converts raw Python files into structured task manifests." },
      { id: "n3", label: "Container Verifier", role: "Extension", details: "Runs unit tests in isolated Docker sandbox." },
      { id: "n4", label: "RLVR / DPO Export", role: "Extension", details: "Emits validated JSONL/Parquet for TRL/verl." },
    ],
    systemComponents: [
      "Existing OpenAI-RLHF archive (read-only source)",
      "Proposed task manifest converter",
      "Proposed sandboxed test-runner verifier",
      "Proposed TRL/verl dataset exporter",
    ],
    technologies: ["Python", "unittest", "Docker", "TRL", "verl"],
    requiredSkillIds: ["python", "rlhf", "rlvr", "graders-verifiers", "docker"],
    dependencySlugs: ["containerized-terminal-env"],
    phases: [
      { id: "p1", name: "Existing Baseline (Verified)", summary: "Public archive of coding tasks and A/B preference pairs on GitHub.", completed: true },
      { id: "p2", name: "Executable Task Wrapper (Proposed)", summary: "Package 20+ tasks into containerized verifiable RLVR specs.", completed: false },
      { id: "p3", name: "Trainer Export (Proposed)", summary: "Verify exported trajectories load cleanly in TRL GRPO/DPO.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Select 20 self-contained coding tasks with clean unit tests from OpenAI-RLHF", completed: false },
      { id: "t2", title: "Wrap selected tasks in Dockerized verifier runner and verify 100% oracle pass", completed: false },
      { id: "t3", title: "Export verifiable reward dataset and test loading in TRL", completed: false },
    ],
    testingRequirements: ["Reference completions pass 100% inside isolated containers; broken solutions fail."],
    performanceMetrics: ["Verification completes in < 5s per coding task."],
    knownLimitations: [
      "Existing repo is an evaluation archive only—no trainer, reward model, or RL environment loop exists yet.",
    ],
    githubUrl: "https://github.com/ayushrai-hub/OpenAI-RLHF",
    portfolioHref: "/ai-engineering/rlhf",
    documentationNotes: "Existing portfolio work clearly separated from proposed RLVR extensions.",
  }),

  makeProject({
    slug: "existing-agentmail-reliability",
    title: "AgentMail Agent Reliability Lab (Existing Work → Tool-Env Extension)",
    category: "existing-integration",
    stageId: "stage-03",
    status: "planned",
    isExistingPortfolioWork: true,
    existingScopeNote:
      "Existing reliability & evaluation experience covering scenario execution, tool invocation, evaluation criteria, latency tracking, and system observability. (Note: no public AgentMail repository URL is currently published in this portfolio's content files—attach the repo URL once published.)",
    proposedExtensionNote:
      "Proposed extension: formalize the scenario runner into a deterministic Gymnasium-style tool-use RL environment with seeded fault injection, structured JSONL trajectory export, and automated failure-mode classification.",
    overview:
      "Connects agent reliability testing, tool-invocation evaluation, latency measurement, and observability work to Stage 03 Agentic Environment Engineering and Stage 04 Trajectory Analysis.",
    problemStatement:
      "Ad-hoc agent reliability tests catch bugs during manual runs, but converting them into deterministic, resettable RL environments enables repeatable benchmarking and post-training.",
    technicalObjectives: [
      "Reuse scenario execution, tool-call logging, and latency measurement patterns.",
      "Add deterministic state reset and seeded fault injection between scenario runs.",
      "Connect emitted trajectories to the Trajectory Evaluator and Prometheus metrics.",
    ],
    architectureNodes: [
      { id: "n1", label: "Scenario Specs", role: "Existing Pattern", details: "Tool-use tasks, expected outcomes, and SLA bounds." },
      { id: "n2", label: "Env Wrapper", role: "Extension", details: "Adds reset()/step() contract and isolated state." },
      { id: "n3", label: "Telemetry Logger", role: "Existing + Ext", details: "Captures tool latency, retries, and error payloads." },
      { id: "n4", label: "Reliability Grader", role: "Extension", details: "Scores pass^k reliability across repeated seeded runs." },
    ],
    systemComponents: [
      "Scenario specification & tool-invocation runner",
      "Latency and error telemetry hooks",
      "Proposed deterministic reset wrapper",
      "Proposed pass^k reliability scorer",
    ],
    technologies: ["Python", "Pydantic", "OpenTelemetry", "pytest"],
    requiredSkillIds: ["tool-calling", "trajectory-analysis", "graders-verifiers", "state-management"],
    dependencySlugs: ["tool-use-env"],
    phases: [
      { id: "p1", name: "Existing Reliability Scope", summary: "Document verified scenario execution, tool invocation, and latency tracking patterns.", completed: true },
      { id: "p2", name: "RL Env Adapter (Proposed)", summary: "Wrap scenarios behind reset/step API with deterministic state reset.", completed: false },
      { id: "p3", name: "pass^k & Trajectory Export (Proposed)", summary: "Emit standardized JSONL trajectories and multi-run reliability metrics.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Attach verified GitHub repository URL once public/accessible", completed: false },
      { id: "t2", title: "Map scenario assertions to deterministic VerifierResult outputs", completed: false },
      { id: "t3", title: "Add pass^k multi-trial reliability scoring across seeded runs", completed: false },
    ],
    testingRequirements: ["Repeated runs on identical seed produce deterministic fault and state transitions."],
    performanceMetrics: ["Tracks p50/p95 tool-call latency and pass^k consistency."],
    knownLimitations: [
      "Repository URL is intentionally left blank until verified/published—no fabricated repo link.",
    ],
    documentationNotes: "Maps existing agent reliability experience directly into Stage 03/04.",
  }),

  makeProject({
    slug: "existing-coding-agent-benchmarks",
    title: "Coding & Agent Benchmarks (WootzApp, Harbor, Terminal-Bench)",
    category: "existing-integration",
    stageId: "stage-04",
    status: "in-progress",
    isExistingPortfolioWork: true,
    existingScopeNote:
      "Verified professional experience: browser/DOM-based RL benchmarking at WootzApp, coding/reasoning evaluation programs at FoCDoT/Turing, Outlier AI, and Caudal/Snorkel, plus direct workflow experience with Harbor and Terminal-Bench and the public EVALFORGE synthetic demo.",
    proposedExtensionNote:
      "Proposed extension: translate proprietary program habits (task specs, DOM/terminal state verification, rubric calibration, security checks) into an open, reproducible public benchmark suite with hidden verifiers and statistical scorecards.",
    overview:
      "Bridges verified professional benchmark engineering experience into public, inspectable RL Environment Engineering artifacts without exposing confidential client materials.",
    problemStatement:
      "Private client/program evaluation work cannot be shared as public code; building clean-room open benchmarks demonstrates the exact same engineering rigor publicly.",
    technicalObjectives: [
      "Codify browser/DOM and terminal task-specification templates in a public repository.",
      "Pair deterministic state verifiers with adversarial reward-hacking checks.",
      "Publish reproducible statistical evaluation reports (Wilson CIs, paired tests).",
    ],
    architectureNodes: [
      { id: "n1", label: "Verified Experience", role: "Foundation", details: "WootzApp DOM RL, Harbor/Terminal-Bench, rubric calibration." },
      { id: "n2", label: "Clean-Room Tasks", role: "Extension", details: "Public original terminal & browser tasks (zero client data)." },
      { id: "n3", label: "Isolated Harnesses", role: "Extension", details: "Docker + Playwright/BrowserGym sandboxes." },
      { id: "n4", label: "Public Scorecard", role: "Extension", details: "Reproducible pass@k and error taxonomy reports." },
    ],
    systemComponents: [
      "Verified evaluation & rubric methodology (/pov/ai-evals)",
      "EVALFORGE statistical evaluation lab (/pow/ai-benchmark)",
      "Proposed clean-room Harbor/Terminal-Bench task pack",
      "Proposed BrowserGym DOM benchmark pack",
    ],
    technologies: ["Python", "Docker", "Harbor", "Terminal-Bench", "BrowserGym", "Playwright"],
    requiredSkillIds: ["benchmarks", "browser-automation", "terminal-execution", "graders-verifiers", "statistical-testing"],
    dependencySlugs: ["custom-agent-benchmark", "browser-agent-env"],
    phases: [
      { id: "p1", name: "Verified Program Experience", summary: "WootzApp, FoCDoT/Turing, Outlier, Caudal/Snorkel + EVALFORGE.", completed: true },
      { id: "p2", name: "Clean-Room Public Suite (Proposed)", summary: "Publish original terminal + browser tasks with hidden verifiers.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Publish clean-room Harbor/Terminal-Bench compatible task pack (15+ tasks)", completed: false },
      { id: "t2", title: "Publish clean-room BrowserGym DOM benchmark (10+ tasks)", completed: false },
    ],
    testingRequirements: ["100% clean-room original tasks; 100% oracle pass; 0% null-agent pass."],
    performanceMetrics: ["Reproducible pass rates and confidence intervals across repeated runs."],
    knownLimitations: ["Client program tasks remain confidential and are never copied into public repos."],
    portfolioHref: "/pov/ai-evals",
    documentationNotes: "Strongest existing career bridge into RL Environment Engineer roles.",
  }),

  makeProject({
    slug: "existing-adaptive-rag",
    title: "Adaptive RAG (Existing LangGraph/Qdrant Study → Retrieval-Env Extension)",
    category: "existing-integration",
    stageId: "stage-03",
    status: "backlog",
    isExistingPortfolioWork: true,
    existingScopeNote:
      "Existing public repo (`ayushrai-hub/adaptive-rag`): a LangGraph routing demo. Per portfolio records (`agenticPow.ts`), commit history is primarily Dhruv Singhal's (12 commits to 1 on this account), so this site explicitly does NOT claim it as Ayush's sole production agent system.",
    proposedExtensionNote:
      "Proposed extension: reuse the conditional-routing and vector-retrieval architecture concepts to build an original, verifiable retrieval-augmented tool environment where an agent must query a pinned local corpus and cite exact evidence.",
    overview:
      "Honestly scopes the existing Adaptive RAG repository and maps only relevant graph-orchestration and retrieval concepts toward verifiable RAG-agent environments.",
    problemStatement:
      "Retrieval agents often hallucinate citations or over-query; wrapping a pinned corpus as a deterministic tool-use RL environment enables verifiable citation and recall scoring.",
    technicalObjectives: [
      "Separate original engineering work cleanly from the existing collaborative demo.",
      "Build an original pinned-corpus retrieval tool with deterministic recall and citation verifiers.",
      "Measure retrieval step efficiency vs. answer exact-match accuracy.",
    ],
    architectureNodes: [
      { id: "n1", label: "Pinned Corpus", role: "Fixture", details: "Deterministic local vector/BM25 index." },
      { id: "n2", label: "Search & Read Tools", role: "Actions", details: "Bounded top-k query and document-span read." },
      { id: "n3", label: "Routing Loop", role: "Orchestration", details: "Conditional retrieve -> verify -> answer graph." },
      { id: "n4", label: "Citation Verifier", role: "Grader", details: "Checks exact evidence span + answer correctness." },
    ],
    systemComponents: ["Pinned local corpus fixture", "Retrieval tool interface", "Citation & recall verifier"],
    technologies: ["Python", "LangGraph", "Qdrant", "ChromaDB", "pytest"],
    requiredSkillIds: ["agent-orchestration", "tool-calling", "graders-verifiers"],
    dependencySlugs: ["tool-use-env"],
    phases: [
      { id: "p1", name: "Existing Reference (Scoped Honestly)", summary: "Reference LangGraph routing patterns from adaptive-rag and Harbor Meter.", completed: true },
      { id: "p2", name: "Original Retrieval Env (Proposed)", summary: "Build original verifiable search/citation environment.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Build original pinned-corpus retrieval environment with deterministic citation checks", completed: false },
    ],
    testingRequirements: ["Identical queries return identical top-k documents across runs."],
    performanceMetrics: ["Tracks retrieval recall@k, citation precision, and tool-call count."],
    knownLimitations: ["Original adaptive-rag repo is a collaborative demo, not claimed as a solo production RAG system."],
    githubUrl: "https://github.com/ayushrai-hub/adaptive-rag",
    portfolioHref: "/ai-engineering/rag",
    documentationNotes: "Maintains strict epistemic honesty per portfolio rules.",
  }),

  makeProject({
    slug: "existing-job-intelligence",
    title: "AI-Powered Job Intelligence Pipeline (Infra & Data Patterns → Trajectory Pipelines)",
    category: "existing-integration",
    stageId: "stage-05",
    status: "in-progress",
    isExistingPortfolioWork: true,
    existingScopeNote:
      "Existing operating GTM data pipeline collecting postings from Greenhouse, Lever, Ashby, YC Jobs, and Himalayas with deterministic qualification, source provenance, last-verified timestamps, and prioritization. (Public repo not published; GTM product, NOT an RL environment.)",
    proposedExtensionNote:
      "Proposed extension: transfer only the reusable data-engineering, provenance-tracking, deduplication, and multi-source orchestration patterns into Stage 05 trajectory storage and Stage 06 training dataset pipelines.",
    overview:
      "Extracts the transferable infrastructure, data validation, provenance, and automation engineering skills from the Job Intelligence Pipeline without conflating a GTM pipeline with an RL system.",
    problemStatement:
      "Training dataset curation for RLVR shares core data-engineering challenges with GTM data pipelines: multi-source ingestion, strict provenance, deduplication, schema validation, and immutable run artifacts.",
    technicalObjectives: [
      "Apply provenance fields (source, timestamp, validation method) to trajectory dataset manifests.",
      "Apply deterministic pre-filtering before expensive compute/enrichment (filtering rollouts before training).",
      "Reuse automated verification and deduplication patterns in the Trajectory Storage Service.",
    ],
    architectureNodes: [
      { id: "n1", label: "Multi-Source Ingest", role: "Reusable Pattern", details: "Normalized ingestion from heterogeneous sources." },
      { id: "n2", label: "Deterministic Filter", role: "Reusable Pattern", details: "Cheap rule-based qualification before heavy stages." },
      { id: "n3", label: "Provenance Ledger", role: "Reusable Pattern", details: "Source, timestamp, and validation method per record." },
      { id: "n4", label: "Trajectory Pipeline", role: "RL Target", details: "Applied to Stage 05/06 trajectory storage & filtering." },
    ],
    systemComponents: [
      "Existing operating Job Intelligence Pipeline (GTM domain)",
      "Transferred provenance & deduplication schema patterns",
      "Target: Stage 05 Trajectory Storage & Stage 06 Dataset Filtering",
    ],
    technologies: ["Python", "Platform APIs", "SQL", "Pydantic", "PostgreSQL"],
    requiredSkillIds: ["dataset-pipelines", "data-validation", "sql", "python"],
    dependencySlugs: ["trajectory-storage-service"],
    phases: [
      { id: "p1", name: "Existing GTM Pipeline (Verified)", summary: "Operating multi-source ingestion, qualification, and provenance system.", completed: true },
      { id: "p2", name: "Pattern Transfer to RL Data (Proposed)", summary: "Reuse provenance and dedup patterns in trajectory-storage-service.", completed: false },
    ],
    tasks: [
      { id: "t1", title: "Port provenance/validation manifest schema into trajectory-storage-service", completed: false },
    ],
    testingRequirements: ["Dataset pipeline rejects records missing source, env_version, or verifier_hash."],
    performanceMetrics: ["Zero duplicate episodes across re-ingested trajectory batches."],
    knownLimitations: ["This is a GTM data pipeline; only data/orchestration engineering patterns transfer to RL infra."],
    portfolioHref: "/work/job-intelligence-pipeline",
    documentationNotes: "Explicitly scoped to transferable infrastructure, data engineering, and automation skills.",
  }),
];
