/**
 * React Context and state store for the RL Environment Engineer professional universe.
 *
 * Purpose: provide live, reactive, localStorage-persisted state and computed engineering
 * readiness metrics across all 10 routes of `/rl-environment-engineer/*`.
 *
 * Connects to:
 * - `src/lib/rl-env/storage.ts` (hydration & persistence)
 * - `src/components/rl-env/RlEnvLayout.tsx` (mounts `RlEnvProvider`)
 * - All pages in `src/pages/rl-env/*.tsx`
 */
/* eslint-disable react-refresh/only-export-components -- hook and metric helper stay beside their provider */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  PROFICIENCY_ORDER,
  type DailyTask,
  type JobApplication,
  type ProficiencyLevel,
  type RlEnvPersistedState,
  type RlProject,
  type RlSkill,
  type RlTool,
  type RoadmapWeek,
  type SkillEvidence,
  type TechnicalNote,
  type WeeklyReviewEntry,
} from "../content/rl-env";
import {
  createInitialRlEnvState,
  loadRlEnvState,
  parseImportedRlEnvState,
  saveRlEnvState,
} from "../lib/rl-env/storage";

/** Derived metrics powering the Overview Command Center and Career Readiness views. */
export interface RlEnvMetrics {
  overallStagePct: number;
  completedStageTasks: number;
  totalStageTasks: number;
  skillsWithEvidenceCount: number;
  totalEvidenceArtifacts: number;
  skillsAtTargetCount: number;
  totalSkillsCount: number;
  activeProjectsCount: number;
  completedProjectsCount: number;
  totalActiveCatalogProjects: number;
  completedRoadmapWeeks: number;
  totalRoadmapWeeks: number;
  /** Evidence-backed readiness percentage (0–100), never inflated by unverified self-reports. */
  evidenceReadinessPct: number;
  missingCoreSkills: RlSkill[];
  recommendedNextActions: { label: string; detail: string; to: string }[];
}

/** Context API exposed by `useRlEnv()`. */
export interface RlEnvContextValue {
  state: RlEnvPersistedState;
  metrics: RlEnvMetrics;
  setActiveStage: (stageId: string) => void;
  toggleStageTask: (stageId: string, taskId: string) => void;
  updateSkill: (
    skillId: string,
    patch: Partial<Pick<RlSkill, "currentProficiency" | "targetProficiency" | "status" | "nextAction" | "notes">>,
  ) => void;
  addSkillEvidence: (skillId: string, evidence: Omit<SkillEvidence, "id">) => void;
  removeSkillEvidence: (skillId: string, evidenceId: string) => void;
  updateTool: (
    toolId: string,
    patch: Partial<Pick<RlTool, "proficiency" | "priority" | "notes">>,
  ) => void;
  addProject: (project: RlProject) => void;
  updateProject: (slug: string, patch: Partial<RlProject>) => void;
  archiveProject: (slug: string, archived: boolean) => void;
  toggleProjectTask: (slug: string, taskId: string) => void;
  toggleProjectPhase: (slug: string, phaseId: string) => void;
  updateRoadmapWeek: (
    weekNumber: number,
    patch: Partial<Pick<RoadmapWeek, "status" | "notes" | "title">>,
  ) => void;
  shiftRoadmapFromWeek: (fromWeek: number, delta: number) => void;
  updateWorkspaceMeta: (
    patch: Partial<
      Pick<
        RlEnvPersistedState,
        | "currentFocusProjectSlug"
        | "todayObjectives"
        | "activeConcepts"
        | "activeExercises"
        | "activeBlockers"
        | "scratchpadNotes"
      >
    >,
  ) => void;
  addDailyTask: (task: Omit<DailyTask, "id" | "createdAt">) => void;
  updateDailyTask: (taskId: string, patch: Partial<DailyTask>) => void;
  deleteDailyTask: (taskId: string) => void;
  saveWeeklyReview: (entry: Omit<WeeklyReviewEntry, "id" | "updatedAt">) => void;
  addApplication: (app: Omit<JobApplication, "id">) => void;
  updateApplication: (appId: string, patch: Partial<JobApplication>) => void;
  deleteApplication: (appId: string) => void;
  addNote: (note: Omit<TechnicalNote, "id" | "createdAt" | "updatedAt">) => void;
  updateNote: (noteId: string, patch: Partial<TechnicalNote>) => void;
  deleteNote: (noteId: string) => void;
  exportJson: () => string;
  importJson: (raw: string) => boolean;
  resetAll: () => void;
}

const RlEnvContext = createContext<RlEnvContextValue | null>(null);

/** Numeric rank (0..4) for a proficiency level. */
export function proficiencyRank(level: ProficiencyLevel): number {
  return PROFICIENCY_ORDER.indexOf(level);
}

/** Generate a lightweight unique ID for client-created records. */
function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

/** Today's ISO date string (YYYY-MM-DD). */
function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Provider wrapping the RL Environment Engineer microsite routes. */
export function RlEnvProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RlEnvPersistedState>(() => loadRlEnvState());

  useEffect(() => {
    saveRlEnvState(state);
  }, [state]);

  const touch = useCallback(
    (updater: (prev: RlEnvPersistedState) => RlEnvPersistedState) => {
      setState((prev) => ({
        ...updater(prev),
        updatedAt: todayIso(),
      }));
    },
    [],
  );

  const setActiveStage = useCallback(
    (stageId: string) => touch((prev) => ({ ...prev, activeStageId: stageId })),
    [touch],
  );

  const toggleStageTask = useCallback(
    (stageId: string, taskId: string) =>
      touch((prev) => ({
        ...prev,
        stages: prev.stages.map((stage) =>
          stage.id !== stageId
            ? stage
            : {
                ...stage,
                tasks: stage.tasks.map((task) =>
                  task.id === taskId ? { ...task, completed: !task.completed } : task,
                ),
              },
        ),
      })),
    [touch],
  );

  const updateSkill = useCallback(
    (
      skillId: string,
      patch: Partial<Pick<RlSkill, "currentProficiency" | "targetProficiency" | "status" | "nextAction" | "notes">>,
    ) =>
      touch((prev) => ({
        ...prev,
        skills: prev.skills.map((s) => (s.id === skillId ? { ...s, ...patch } : s)),
      })),
    [touch],
  );

  const addSkillEvidence = useCallback(
    (skillId: string, evidence: Omit<SkillEvidence, "id">) =>
      touch((prev) => ({
        ...prev,
        skills: prev.skills.map((s) =>
          s.id !== skillId
            ? s
            : {
                ...s,
                evidence: [...s.evidence, { ...evidence, id: makeId("ev") }],
              },
        ),
      })),
    [touch],
  );

  const removeSkillEvidence = useCallback(
    (skillId: string, evidenceId: string) =>
      touch((prev) => ({
        ...prev,
        skills: prev.skills.map((s) =>
          s.id !== skillId
            ? s
            : {
                ...s,
                evidence: s.evidence.filter((e) => e.id !== evidenceId),
              },
        ),
      })),
    [touch],
  );

  const updateTool = useCallback(
    (toolId: string, patch: Partial<Pick<RlTool, "proficiency" | "priority" | "notes">>) =>
      touch((prev) => ({
        ...prev,
        tools: prev.tools.map((t) => (t.id === toolId ? { ...t, ...patch } : t)),
      })),
    [touch],
  );

  const addProject = useCallback(
    (project: RlProject) =>
      touch((prev) => ({
        ...prev,
        projects: [project, ...prev.projects],
      })),
    [touch],
  );

  const updateProject = useCallback(
    (slug: string, patch: Partial<RlProject>) =>
      touch((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => (p.slug === slug ? { ...p, ...patch } : p)),
      })),
    [touch],
  );

  const archiveProject = useCallback(
    (slug: string, archived: boolean) =>
      touch((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => (p.slug === slug ? { ...p, archived } : p)),
      })),
    [touch],
  );

  const toggleProjectTask = useCallback(
    (slug: string, taskId: string) =>
      touch((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.slug !== slug
            ? p
            : {
                ...p,
                tasks: p.tasks.map((t) =>
                  t.id === taskId ? { ...t, completed: !t.completed } : t,
                ),
              },
        ),
      })),
    [touch],
  );

  const toggleProjectPhase = useCallback(
    (slug: string, phaseId: string) =>
      touch((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.slug !== slug
            ? p
            : {
                ...p,
                phases: p.phases.map((ph) =>
                  ph.id === phaseId ? { ...ph, completed: !ph.completed } : ph,
                ),
              },
        ),
      })),
    [touch],
  );

  const updateRoadmapWeek = useCallback(
    (
      weekNumber: number,
      patch: Partial<Pick<RoadmapWeek, "status" | "notes" | "title">>,
    ) =>
      touch((prev) => ({
        ...prev,
        roadmapWeeks: prev.roadmapWeeks.map((w) =>
          w.week === weekNumber ? { ...w, ...patch } : w,
        ),
      })),
    [touch],
  );

  /**
   * Shift a week and all transitively dependent weeks by `delta` (e.g. +1 week delay).
   * Keeps week numbers >= 1 and updates `dependsOnWeeks` references automatically.
   */
  const shiftRoadmapFromWeek = useCallback(
    (fromWeek: number, delta: number) => {
      if (delta === 0) return;
      touch((prev) => {
        const affected = new Set<number>([fromWeek]);
        let changed = true;
        while (changed) {
          changed = false;
          for (const w of prev.roadmapWeeks) {
            if (!affected.has(w.week) && w.dependsOnWeeks.some((d) => affected.has(d))) {
              affected.add(w.week);
              changed = true;
            }
          }
        }
        return {
          ...prev,
          roadmapWeeks: prev.roadmapWeeks.map((w) => {
            if (!affected.has(w.week)) return w;
            const nextWeek = Math.max(1, w.week + delta);
            return {
              ...w,
              week: nextWeek,
              dependsOnWeeks: w.dependsOnWeeks.map((d) =>
                affected.has(d) ? Math.max(1, d + delta) : d,
              ),
            };
          }),
        };
      });
    },
    [touch],
  );

  const updateWorkspaceMeta = useCallback(
    (
      patch: Partial<
        Pick<
          RlEnvPersistedState,
          | "currentFocusProjectSlug"
          | "todayObjectives"
          | "activeConcepts"
          | "activeExercises"
          | "activeBlockers"
          | "scratchpadNotes"
        >
      >,
    ) => touch((prev) => ({ ...prev, ...patch })),
    [touch],
  );

  const addDailyTask = useCallback(
    (task: Omit<DailyTask, "id" | "createdAt">) =>
      touch((prev) => ({
        ...prev,
        dailyTasks: [
          { ...task, id: makeId("dt"), createdAt: todayIso() },
          ...prev.dailyTasks,
        ],
      })),
    [touch],
  );

  const updateDailyTask = useCallback(
    (taskId: string, patch: Partial<DailyTask>) =>
      touch((prev) => ({
        ...prev,
        dailyTasks: prev.dailyTasks.map((t) => {
          if (t.id !== taskId) return t;
          const nextStatus = patch.status ?? t.status;
          const completedAt =
            nextStatus === "done" && !t.completedAt
              ? todayIso()
              : nextStatus !== "done"
                ? undefined
                : t.completedAt;
          return { ...t, ...patch, completedAt };
        }),
      })),
    [touch],
  );

  const deleteDailyTask = useCallback(
    (taskId: string) =>
      touch((prev) => ({
        ...prev,
        dailyTasks: prev.dailyTasks.filter((t) => t.id !== taskId),
      })),
    [touch],
  );

  const saveWeeklyReview = useCallback(
    (entry: Omit<WeeklyReviewEntry, "id" | "updatedAt">) =>
      touch((prev) => ({
        ...prev,
        weeklyReviews: [
          { ...entry, id: makeId("wr"), updatedAt: todayIso() },
          ...prev.weeklyReviews,
        ],
      })),
    [touch],
  );

  const addApplication = useCallback(
    (app: Omit<JobApplication, "id">) =>
      touch((prev) => ({
        ...prev,
        applications: [{ ...app, id: makeId("app") }, ...prev.applications],
      })),
    [touch],
  );

  const updateApplication = useCallback(
    (appId: string, patch: Partial<JobApplication>) =>
      touch((prev) => ({
        ...prev,
        applications: prev.applications.map((a) => (a.id === appId ? { ...a, ...patch } : a)),
      })),
    [touch],
  );

  const deleteApplication = useCallback(
    (appId: string) =>
      touch((prev) => ({
        ...prev,
        applications: prev.applications.filter((a) => a.id !== appId),
      })),
    [touch],
  );

  const addNote = useCallback(
    (note: Omit<TechnicalNote, "id" | "createdAt" | "updatedAt">) =>
      touch((prev) => {
        const now = todayIso();
        return {
          ...prev,
          notes: [{ ...note, id: makeId("note"), createdAt: now, updatedAt: now }, ...prev.notes],
        };
      }),
    [touch],
  );

  const updateNote = useCallback(
    (noteId: string, patch: Partial<TechnicalNote>) =>
      touch((prev) => ({
        ...prev,
        notes: prev.notes.map((n) =>
          n.id === noteId ? { ...n, ...patch, updatedAt: todayIso() } : n,
        ),
      })),
    [touch],
  );

  const deleteNote = useCallback(
    (noteId: string) =>
      touch((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== noteId),
      })),
    [touch],
  );

  const exportJson = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importJson = useCallback((raw: string): boolean => {
    const parsed = parseImportedRlEnvState(raw);
    if (!parsed) return false;
    setState(parsed);
    return true;
  }, []);

  const resetAll = useCallback(() => {
    setState(createInitialRlEnvState());
  }, []);

  const metrics = useMemo<RlEnvMetrics>(() => {
    const totalStageTasks = state.stages.reduce((acc, s) => acc + s.tasks.length, 0);
    const completedStageTasks = state.stages.reduce(
      (acc, s) => acc + s.tasks.filter((t) => t.completed).length,
      0,
    );
    const overallStagePct =
      totalStageTasks > 0 ? Math.round((completedStageTasks / totalStageTasks) * 100) : 0;

    const skillsWithEvidenceCount = state.skills.filter((s) => s.evidence.length > 0).length;
    const totalEvidenceArtifacts = state.skills.reduce((acc, s) => acc + s.evidence.length, 0);
    const skillsAtTargetCount = state.skills.filter(
      (s) => proficiencyRank(s.currentProficiency) >= proficiencyRank(s.targetProficiency),
    ).length;

    const nonArchivedProjects = state.projects.filter((p) => !p.archived);
    const activeProjectsCount = nonArchivedProjects.filter(
      (p) => p.status === "in-progress" || p.status === "testing",
    ).length;
    const completedProjectsCount = nonArchivedProjects.filter(
      (p) => p.status === "completed" || p.status === "published",
    ).length;

    const completedRoadmapWeeks = state.roadmapWeeks.filter((w) => w.status === "completed").length;

    // Honest evidence-backed job readiness:
    // 50% weight on verified RL Environment Engineer core skills having real evidence artifacts,
    // 50% weight on RL roadmap projects (non-existing) reaching completed or published status.
    const coreRlSkillIds = [
      "python",
      "ppo",
      "grpo",
      "rlvr",
      "gymnasium-api",
      "state-management",
      "reward-functions",
      "terminal-execution",
      "benchmarks",
      "graders-verifiers",
      "docker",
      "ray",
      "sandboxing",
      "trajectory-storage",
    ];
    const coreSkills = state.skills.filter((s) => coreRlSkillIds.includes(s.id));
    const evidencedCoreSkills = coreSkills.filter((s) => s.evidence.length > 0).length;
    const skillEvidenceScore =
      coreSkills.length > 0 ? (evidencedCoreSkills / coreSkills.length) * 50 : 0;

    const coreNewProjects = nonArchivedProjects.filter((p) => !p.isExistingPortfolioWork);
    const targetPublishedProjects = 6; // 1 per core pillar (Foundational, Agent Env, Eval, Distributed Infra, RLVR, Capstone)
    const shippedNewProjects = coreNewProjects.filter(
      (p) => p.status === "completed" || p.status === "published",
    ).length;
    const projectEvidenceScore =
      Math.min(1, shippedNewProjects / targetPublishedProjects) * 50;

    const evidenceReadinessPct = Math.round(skillEvidenceScore + projectEvidenceScore);

    const missingCoreSkills = coreSkills.filter(
      (s) =>
        s.evidence.length === 0 ||
        proficiencyRank(s.currentProficiency) < proficiencyRank("intermediate"),
    );

    const activeStage =
      state.stages.find((s) => s.id === state.activeStageId) ?? state.stages[0];
    const nextStageTask = activeStage?.tasks.find((t) => !t.completed);
    const nextRoadmapWeek =
      state.roadmapWeeks.find((w) => w.status === "in-progress") ??
      state.roadmapWeeks.find((w) => w.status === "not-started");
    const nextMissingSkill = missingCoreSkills[0];
    const focusProject = state.projects.find((p) => p.slug === state.currentFocusProjectSlug);

    const recommendedNextActions: { label: string; detail: string; to: string }[] = [];
    if (nextStageTask && activeStage) {
      recommendedNextActions.push({
        label: `Stage ${activeStage.number} task`,
        detail: nextStageTask.title,
        to: "/rl-environment-engineer/stages",
      });
    }
    if (focusProject) {
      recommendedNextActions.push({
        label: `Advance ${focusProject.title}`,
        detail: `Status: ${focusProject.status} — ${focusProject.tasks.filter((t) => t.completed).length}/${focusProject.tasks.length} tasks done.`,
        to: `/rl-environment-engineer/projects/${focusProject.slug}`,
      });
    }
    if (nextMissingSkill) {
      recommendedNextActions.push({
        label: `Close gap: ${nextMissingSkill.name}`,
        detail: nextMissingSkill.nextAction,
        to: "/rl-environment-engineer/skills",
      });
    }
    if (nextRoadmapWeek) {
      recommendedNextActions.push({
        label: `Week ${nextRoadmapWeek.week}: ${nextRoadmapWeek.title}`,
        detail: nextRoadmapWeek.deliverables[0] ?? nextRoadmapWeek.objectives[0] ?? "",
        to: "/rl-environment-engineer/roadmap",
      });
    }

    return {
      overallStagePct,
      completedStageTasks,
      totalStageTasks,
      skillsWithEvidenceCount,
      totalEvidenceArtifacts,
      skillsAtTargetCount,
      totalSkillsCount: state.skills.length,
      activeProjectsCount,
      completedProjectsCount,
      totalActiveCatalogProjects: nonArchivedProjects.length,
      completedRoadmapWeeks,
      totalRoadmapWeeks: state.roadmapWeeks.length,
      evidenceReadinessPct,
      missingCoreSkills,
      recommendedNextActions,
    };
  }, [state]);

  const value = useMemo<RlEnvContextValue>(
    () => ({
      state,
      metrics,
      setActiveStage,
      toggleStageTask,
      updateSkill,
      addSkillEvidence,
      removeSkillEvidence,
      updateTool,
      addProject,
      updateProject,
      archiveProject,
      toggleProjectTask,
      toggleProjectPhase,
      updateRoadmapWeek,
      shiftRoadmapFromWeek,
      updateWorkspaceMeta,
      addDailyTask,
      updateDailyTask,
      deleteDailyTask,
      saveWeeklyReview,
      addApplication,
      updateApplication,
      deleteApplication,
      addNote,
      updateNote,
      deleteNote,
      exportJson,
      importJson,
      resetAll,
    }),
    [
      state,
      metrics,
      setActiveStage,
      toggleStageTask,
      updateSkill,
      addSkillEvidence,
      removeSkillEvidence,
      updateTool,
      addProject,
      updateProject,
      archiveProject,
      toggleProjectTask,
      toggleProjectPhase,
      updateRoadmapWeek,
      shiftRoadmapFromWeek,
      updateWorkspaceMeta,
      addDailyTask,
      updateDailyTask,
      deleteDailyTask,
      saveWeeklyReview,
      addApplication,
      updateApplication,
      deleteApplication,
      addNote,
      updateNote,
      deleteNote,
      exportJson,
      importJson,
      resetAll,
    ],
  );

  return <RlEnvContext.Provider value={value}>{children}</RlEnvContext.Provider>;
}

/** Hook to access RL Environment Engineer state, computed metrics, and actions. */
export function useRlEnv(): RlEnvContextValue {
  const ctx = useContext(RlEnvContext);
  if (!ctx) {
    throw new Error("useRlEnv must be used inside RlEnvProvider");
  }
  return ctx;
}
