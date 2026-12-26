/**
 * SSR-safe localStorage persistence and seed-merging utilities for the RL Environment Engineer universe.
 *
 * Purpose: persist all user edits (stages, skills, evidence, tools, projects, roadmap,
 * daily workspace tasks, weekly reviews, job applications, and technical notes) across
 * browser sessions, with JSON export/import backup support.
 *
 * Connects to:
 * - `src/content/rl-env/index.ts` (initial seed state)
 * - `src/contexts/RlEnvContext.tsx` (loads/saves state on client)
 */
import {
  initialDevelopmentStages,
  initialJobApplications,
  initialRlProjects,
  initialRlSkills,
  initialRlTools,
  initialRoadmapWeeks,
  initialTechnicalNotes,
  type RlEnvPersistedState,
} from "../../content/rl-env";

/** Versioned localStorage key for the RL Environment Engineer workspace. */
export const RL_ENV_STORAGE_KEY = "ayushrai.rl-env.v1";

/** Current schema version for persisted state. */
export const RL_ENV_SCHEMA_VERSION = 1;

/** Build a fresh deep-cloned initial state with zero fabricated productivity metrics. */
export function createInitialRlEnvState(): RlEnvPersistedState {
  return {
    version: RL_ENV_SCHEMA_VERSION,
    updatedAt: new Date().toISOString().slice(0, 10),
    activeStageId: "stage-01",
    currentFocusProjectSlug: "ppo-from-scratch",
    todayObjectives: [
      "Derive Bellman optimality equation and verify tabular Q-learning across 5 seeds",
      "Set up Python/PyTorch/Gymnasium project skeleton for Stage 01–02",
    ],
    activeConcepts: [
      "MDP tuple (S, A, P, R, gamma)",
      "Terminated vs. truncated value bootstrapping",
      "Generalized Advantage Estimation (GAE)",
    ],
    activeExercises: [
      "Implement GridWorld without Gymnasium first, then wrap in Gymnasium API",
      "Write pytest unit test verifying GAE on a hand-computed 3-step trajectory",
    ],
    activeBlockers: [],
    scratchpadNotes: "",
    stages: structuredClone(initialDevelopmentStages),
    skills: structuredClone(initialRlSkills),
    tools: structuredClone(initialRlTools),
    projects: structuredClone(initialRlProjects),
    roadmapWeeks: structuredClone(initialRoadmapWeeks),
    dailyTasks: [
      {
        id: "dt-init-1",
        title: "Implement tabular Q-learning & SARSA on stochastic GridWorld (5 seeds)",
        priority: "p0",
        status: "todo",
        projectSlug: "ppo-from-scratch",
        stageId: "stage-01",
        references: ["http://incompleteideas.net/book/the-book-2nd.html"],
        notes: "Week 1 deliverable — log episodic returns and verify convergence.",
        createdAt: "2026-12-27",
      },
      {
        id: "dt-init-2",
        title: "Draft MDP & space specification for Custom Gymnasium Environment",
        priority: "p1",
        status: "todo",
        projectSlug: "custom-gymnasium-env",
        stageId: "stage-02",
        references: ["https://gymnasium.farama.org/introduction/create_custom_env/"],
        notes: "Include action mask spec and deterministic PRNG reset plan.",
        createdAt: "2026-12-27",
      },
    ],
    weeklyReviews: [],
    applications: structuredClone(initialJobApplications),
    notes: structuredClone(initialTechnicalNotes),
  };
}

/**
 * Load persisted state from localStorage on the client.
 * Returns fresh initial state during SSR or if storage is missing/corrupted.
 */
export function loadRlEnvState(): RlEnvPersistedState {
  const fallback = createInitialRlEnvState();
  if (typeof window === "undefined") return fallback;

  try {
    const raw = window.localStorage.getItem(RL_ENV_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<RlEnvPersistedState>;
    if (!parsed || typeof parsed !== "object" || parsed.version !== RL_ENV_SCHEMA_VERSION) {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      stages: Array.isArray(parsed.stages) && parsed.stages.length > 0 ? parsed.stages : fallback.stages,
      skills: Array.isArray(parsed.skills) && parsed.skills.length > 0 ? parsed.skills : fallback.skills,
      tools: Array.isArray(parsed.tools) && parsed.tools.length > 0 ? parsed.tools : fallback.tools,
      projects: Array.isArray(parsed.projects) && parsed.projects.length > 0 ? parsed.projects : fallback.projects,
      roadmapWeeks:
        Array.isArray(parsed.roadmapWeeks) && parsed.roadmapWeeks.length > 0
          ? parsed.roadmapWeeks
          : fallback.roadmapWeeks,
      dailyTasks: Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : fallback.dailyTasks,
      weeklyReviews: Array.isArray(parsed.weeklyReviews) ? parsed.weeklyReviews : fallback.weeklyReviews,
      applications: Array.isArray(parsed.applications) ? parsed.applications : fallback.applications,
      notes: Array.isArray(parsed.notes) ? parsed.notes : fallback.notes,
    };
  } catch {
    return fallback;
  }
}

/** Save state to localStorage safely (no-op during SSR or storage quota errors). */
export function saveRlEnvState(state: RlEnvPersistedState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(RL_ENV_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-browsing write errors gracefully.
  }
}

/** Validate and parse an imported JSON backup string. */
export function parseImportedRlEnvState(json: string): RlEnvPersistedState | null {
  try {
    const parsed = JSON.parse(json) as Partial<RlEnvPersistedState>;
    if (!parsed || typeof parsed !== "object") return null;
    if (!Array.isArray(parsed.stages) || !Array.isArray(parsed.skills) || !Array.isArray(parsed.projects)) {
      return null;
    }
    const base = createInitialRlEnvState();
    return {
      ...base,
      ...parsed,
      version: RL_ENV_SCHEMA_VERSION,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
  } catch {
    return null;
  }
}
