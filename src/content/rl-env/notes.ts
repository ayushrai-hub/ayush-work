/**
 * Initial starter notes for the Technical Notes & Knowledge Base.
 *
 * Purpose: seed the notebook with grounded, high-signal architectural notes and
 * decision templates tied to existing skills, projects, tools, workflows, and stages
 * without fabricating fake experiment numbers.
 *
 * Connects to:
 * - `src/content/rl-env/types.ts` (`TechnicalNote`)
 * - `src/contexts/RlEnvContext.tsx` (note CRUD & search)
 * - `src/pages/rl-env/RlEnvNotesPage.tsx`
 */
import type { TechnicalNote } from "./types";

/** Initial technical notes grounded in verified principles and starter templates. */
export const initialTechnicalNotes: TechnicalNote[] = [
  {
    id: "note-terminated-vs-truncated",
    title: "ADR-001: Strict separation of terminated vs. truncated in Gymnasium environments",
    kind: "adr",
    content:
      "In Gymnasium v0.26+/v1.0, `terminated` marks a true MDP terminal state (future value V(s') = 0), while `truncated` marks an artificial time-limit cutoff (future value must bootstrap V(s')). Conflating the two introduces systematic value-function bias near episode horizons and breaks PPO/GAE convergence on long-horizon tasks.\n\nDecision: every custom environment in this workspace must return explicit `(obs, reward, terminated, truncated, info)` and include a pytest unit test verifying truncation does not zero out terminal bootstrapping.",
    codeSnippet: `if truncated and not terminated:
    next_value = critic(final_obs).detach()
else:
    next_value = 0.0`,
    tags: ["gymnasium", "ppo", "gae", "bootstrapping"],
    skillIds: ["gymnasium-api", "ppo", "state-management"],
    projectSlugs: ["custom-gymnasium-env", "ppo-from-scratch"],
    toolIds: ["gymnasium", "pytorch"],
    workflowIds: ["workflow-a"],
    stageIds: ["stage-01", "stage-02"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "note-state-verification-over-transcripts",
    title: "State verification over transcript grading in agentic environments",
    kind: "implementation-learning",
    content:
      "Lesson carried over from browser/DOM and terminal evaluation work: LLM agents frequently claim task completion in their final assistant message even when the underlying DOM, file diff, or database state is broken.\n\nRule for all Stage 03–06 environments: treat transcripts as diagnostic telemetry only. Primary reward and pass/fail verdicts must come from inspecting isolated environment state (hidden pytest suites, git diffs, DOM/DB assertions) mounted after episode end.",
    tags: ["verification", "agent-evals", "reward-hacking"],
    skillIds: ["graders-verifiers", "benchmarks", "browser-automation", "terminal-execution"],
    projectSlugs: ["containerized-terminal-env", "browser-agent-env", "existing-coding-agent-benchmarks"],
    toolIds: ["harbor", "terminal-bench", "browsergym"],
    workflowIds: ["workflow-b", "workflow-d"],
    stageIds: ["stage-03", "stage-04"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
  {
    id: "note-multiturn-token-masking",
    title: "Multi-turn RLVR trade-off: masking environment observation tokens from policy loss",
    kind: "trade-off",
    content:
      "When training an LLM across multi-turn tool-use or terminal episodes, the conversation alternates between assistant tokens (actions) and tool/environment output tokens (observations). If observation tokens are not masked out (`loss_mask = 0`), the policy gradient updates the model to predict stdout/DOM errors as if they were its own actions, destabilizing training.\n\nChecklist for Stage 06: assert with a unit test that 100% of prompt and tool-observation tokens have `loss_mask == 0` before any GRPO/PPO run.",
    tags: ["rlvr", "grpo", "token-masking", "post-training"],
    skillIds: ["rlvr", "grpo", "pytorch"],
    projectSlugs: ["llm-post-training-env", "rlvr-experiment-platform"],
    toolIds: ["trl", "verl", "vllm"],
    workflowIds: ["workflow-d"],
    stageIds: ["stage-06"],
    createdAt: "2026-12-27",
    updatedAt: "2026-12-27",
  },
];
