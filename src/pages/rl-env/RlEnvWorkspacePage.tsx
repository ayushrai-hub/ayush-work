/**
 * Daily Engineering Workspace & Weekly Review (`/rl-environment-engineer/workspace`).
 *
 * Purpose: personal daily execution workbench for objectives, prioritized tasks linked to
 * projects/deadlines/references, active concepts, coding exercises, blockers, scratchpad
 * notes, completed work log, and honest weekly reviews (zero fabricated productivity data).
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `addDailyTask`, `updateDailyTask`, `deleteDailyTask`, `saveWeeklyReview`, `updateWorkspaceMeta`)
 * - `src/App.tsx` route `/rl-environment-engineer/workspace`
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  RL_ENV_BASE_PATH,
  type DailyTaskStatus,
  type TaskPriority,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

/** Daily Engineering Workspace page. */
export default function RlEnvWorkspacePage() {
  const {
    state,
    updateWorkspaceMeta,
    addDailyTask,
    updateDailyTask,
    deleteDailyTask,
    saveWeeklyReview,
  } = useRlEnv();

  // New task form
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("p1");
  const [projectSlug, setProjectSlug] = useState(state.currentFocusProjectSlug);
  const [deadline, setDeadline] = useState("");
  const [refUrl, setRefUrl] = useState("");
  const [notes, setNotes] = useState("");

  // Quick list additions
  const [newObjective, setNewObjective] = useState("");
  const [newBlocker, setNewBlocker] = useState("");

  // Weekly review form (starts at honest 0)
  const [weekLabel, setWeekLabel] = useState("Week 01");
  const [hoursSpent, setHoursSpent] = useState("0");
  const [reviewBlockers, setReviewBlockers] = useState("");
  const [nextPriorities, setNextPriorities] = useState("");

  const activeTasks = state.dailyTasks.filter((t) => t.status !== "done");
  const completedTasks = state.dailyTasks.filter((t) => t.status === "done");
  const focusProject = state.projects.find((p) => p.slug === state.currentFocusProjectSlug);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addDailyTask({
      title: title.trim(),
      priority,
      status: "todo",
      projectSlug: projectSlug || undefined,
      stageId: state.activeStageId,
      deadline: deadline || undefined,
      references: refUrl.trim() ? [refUrl.trim()] : [],
      notes: notes.trim(),
    });
    setTitle("");
    setDeadline("");
    setRefUrl("");
    setNotes("");
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedHours = Number.parseFloat(hoursSpent);
    saveWeeklyReview({
      weekLabel: weekLabel.trim() || "Weekly Review",
      plannedTasks: state.dailyTasks.length,
      completedTasks: completedTasks.length,
      hoursSpent: Number.isFinite(parsedHours) && parsedHours >= 0 ? parsedHours : 0,
      projectsAdvanced: focusProject ? [focusProject.title] : [],
      skillsImproved: [],
      blockers: reviewBlockers.trim(),
      nextWeekPriorities: nextPriorities
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    });
    setHoursSpent("0");
    setReviewBlockers("");
    setNextPriorities("");
  };

  return (
    <>
      <PageSEO
        title="Daily Engineering Workspace — RL Environment Engineer"
        description="Personal daily workbench for objectives, active tasks, blockers, implementation notes, and weekly progress reviews."
        path={`${RL_ENV_BASE_PATH}/workspace`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Daily Workspace" }]} />

        <header className="tint-band tint-band--hero tint-band--amber flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Personal Workbench · Real Execution Only (Zero Fabricated Metrics)
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
              Daily Engineering Workspace
            </h1>
          </div>
          <label className="flex items-center gap-2 font-mono text-xs text-ink-muted">
            Current Focus Project:
            <select
              value={state.currentFocusProjectSlug}
              onChange={(e) => updateWorkspaceMeta({ currentFocusProjectSlug: e.target.value })}
              className="border border-rule bg-paper-elevated px-2.5 py-1.5 font-mono text-xs text-ink"
            >
              {state.projects
                .filter((p) => !p.archived)
                .map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title}
                  </option>
                ))}
            </select>
          </label>
        </header>

        {/* Top Row: Today's Objectives + Active Study & Blockers */}
        <section className="mt-6 grid gap-5 lg:grid-cols-3">
          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              Today&apos;s Objectives
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink">
              {state.todayObjectives.map((obj, idx) => (
                <li key={`${obj}-${idx}`} className="flex items-start justify-between gap-2 border-b border-rule/60 pb-1.5">
                  <span>{obj}</span>
                  <button
                    type="button"
                    aria-label="Remove objective"
                    onClick={() =>
                      updateWorkspaceMeta({
                        todayObjectives: state.todayObjectives.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-ink-faint hover:text-ink"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newObjective.trim()) return;
                updateWorkspaceMeta({
                  todayObjectives: [...state.todayObjectives, newObjective.trim()],
                });
                setNewObjective("");
              }}
              className="mt-3 flex gap-2"
            >
              <input
                type="text"
                value={newObjective}
                onChange={(e) => setNewObjective(e.target.value)}
                placeholder="Add today's objective..."
                className="flex-1 border border-rule bg-paper px-2.5 py-1.5 text-xs text-ink"
              />
              <button
                type="submit"
                className="border border-ink bg-ink px-2.5 py-1.5 font-mono text-xs text-paper"
              >
                Add
              </button>
            </form>
          </div>

          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Concepts & Coding Exercises
            </h2>
            <p className="mt-2 font-mono text-[0.7rem] uppercase text-ink-faint">Studying</p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-ink">
              {state.activeConcepts.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[0.7rem] uppercase text-ink-faint">Coding Exercises</p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-ink-muted">
              {state.activeExercises.map((ex) => (
                <li key={ex}>{ex}</li>
              ))}
            </ul>
          </div>

          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Blockers ({state.activeBlockers.length})
            </h2>
            {state.activeBlockers.length === 0 ? (
              <p className="mt-3 text-xs text-ink-faint">No active blockers logged.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-xs text-ink">
                {state.activeBlockers.map((b, idx) => (
                  <li key={`${b}-${idx}`} className="flex items-start justify-between gap-2 border border-rule bg-paper p-2">
                    <span>{b}</span>
                    <button
                      type="button"
                      aria-label="Resolve blocker"
                      onClick={() =>
                        updateWorkspaceMeta({
                          activeBlockers: state.activeBlockers.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-ink-faint hover:text-ink"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newBlocker.trim()) return;
                updateWorkspaceMeta({
                  activeBlockers: [...state.activeBlockers, newBlocker.trim()],
                });
                setNewBlocker("");
              }}
              className="mt-3 flex gap-2"
            >
              <input
                type="text"
                value={newBlocker}
                onChange={(e) => setNewBlocker(e.target.value)}
                placeholder="Log a blocker..."
                className="flex-1 border border-rule bg-paper px-2.5 py-1.5 text-xs text-ink"
              />
              <button
                type="submit"
                className="border border-rule bg-paper px-2.5 py-1.5 font-mono text-xs text-ink hover:border-ink"
              >
                Log
              </button>
            </form>
          </div>
        </section>

        {/* Task Creator & Active Task Queue */}
        <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <form onSubmit={handleAddTask} className="border border-rule bg-paper-elevated p-5">
              <h2 className="font-display text-lg font-semibold text-ink">Create Engineering Task</h2>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task title (e.g. Write pytest replay test for CustomGymEnv)"
                  className="sm:col-span-2 border border-rule bg-paper px-3 py-2 text-sm text-ink"
                />
                <select
                  aria-label="Task priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TaskPriority)}
                  className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
                >
                  <option value="p0">P0 · Critical</option>
                  <option value="p1">P1 · High</option>
                  <option value="p2">P2 · Normal</option>
                </select>
                <select
                  aria-label="Assign task to project"
                  value={projectSlug}
                  onChange={(e) => setProjectSlug(e.target.value)}
                  className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
                >
                  <option value="">No project</option>
                  {state.projects
                    .filter((p) => !p.archived)
                    .map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.title}
                      </option>
                    ))}
                </select>
                <input
                  type="date"
                  aria-label="Task deadline"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
                />
                <input
                  type="url"
                  value={refUrl}
                  onChange={(e) => setRefUrl(e.target.value)}
                  placeholder="Reference link (docs/paper/repo)"
                  className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
                />
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Implementation notes..."
                  className="sm:col-span-2 border border-rule bg-paper px-3 py-2 text-xs text-ink"
                />
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 border border-ink bg-ink px-4 py-2 font-mono text-xs text-paper"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add Task
                </button>
              </div>
            </form>

            {/* Active Tasks */}
            <div className="mt-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Active Tasks ({activeTasks.length})
              </h2>
              <ul className="mt-3 space-y-2.5">
                {activeTasks.map((task) => (
                  <li key={task.id} className="border border-rule bg-paper-elevated p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="mr-2 border border-rule bg-paper px-1.5 py-0.5 font-mono text-[0.68rem] uppercase text-accent">
                          {task.priority}
                        </span>
                        <span className="font-medium text-sm text-ink">{task.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for ${task.title}`}
                          value={task.status}
                          onChange={(e) =>
                            updateDailyTask(task.id, {
                              status: e.target.value as DailyTaskStatus,
                            })
                          }
                          className="border border-rule bg-paper px-2 py-1 font-mono text-xs text-ink"
                        >
                          <option value="todo">To do</option>
                          <option value="in-progress">In progress</option>
                          <option value="blocked">Blocked</option>
                          <option value="done">Done</option>
                        </select>
                        <button
                          type="button"
                          aria-label={`Delete task ${task.title}`}
                          onClick={() => deleteDailyTask(task.id)}
                          className="p-1 text-ink-faint hover:text-ink"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    {task.notes && <p className="mt-1.5 text-xs text-ink-muted">{task.notes}</p>}
                    <div className="mt-2 flex flex-wrap gap-3 font-mono text-[0.7rem] text-ink-faint">
                      {task.projectSlug && (
                        <Link
                          to={`${RL_ENV_BASE_PATH}/projects/${task.projectSlug}`}
                          className="text-accent hover:underline"
                        >
                          Project: {task.projectSlug}
                        </Link>
                      )}
                      {task.deadline && <span>Due: {task.deadline}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Completed Work Log */}
            <div className="mt-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Completed Work ({completedTasks.length})
              </h2>
              {completedTasks.length === 0 ? (
                <p className="mt-2 text-xs text-ink-faint">
                  No completed tasks logged yet. Mark an active task as Done to record it here.
                </p>
              ) : (
                <ul className="mt-2 space-y-1.5">
                  {completedTasks.map((task) => (
                    <li
                      key={task.id}
                      className="flex items-center justify-between border border-rule bg-paper p-3 text-xs"
                    >
                      <span className="line-through text-ink-muted">{task.title}</span>
                      <span className="font-mono text-ink-faint">{task.completedAt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right Column: Scratchpad & Weekly Review */}
          <aside className="space-y-6">
            <div className="border border-rule bg-paper-elevated p-5">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Implementation Scratchpad
              </h2>
              <textarea
                rows={5}
                value={state.scratchpadNotes}
                onChange={(e) => updateWorkspaceMeta({ scratchpadNotes: e.target.value })}
                placeholder="Commands, debugging observations, quick reminders..."
                className="mt-2 w-full border border-rule bg-paper p-2.5 text-xs text-ink"
              />
            </div>

            <form onSubmit={handleSaveReview} className="border border-rule bg-paper-elevated p-5">
              <h2 className="font-display text-lg font-semibold text-ink">Weekly Review Log</h2>
              <p className="mt-1 text-xs text-ink-faint">
                Current tasks: {completedTasks.length} completed / {state.dailyTasks.length} planned.
              </p>
              <div className="mt-3 space-y-2.5">
                <input
                  type="text"
                  value={weekLabel}
                  onChange={(e) => setWeekLabel(e.target.value)}
                  placeholder="Week label (e.g. 2026-W52)"
                  className="w-full border border-rule bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
                />
                <label className="block font-mono text-[0.7rem] uppercase text-ink-faint">
                  Actual Hours Spent
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={hoursSpent}
                    onChange={(e) => setHoursSpent(e.target.value)}
                    className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
                  />
                </label>
                <textarea
                  rows={2}
                  value={reviewBlockers}
                  onChange={(e) => setReviewBlockers(e.target.value)}
                  placeholder="Blockers encountered this week..."
                  className="w-full border border-rule bg-paper p-2 text-xs text-ink"
                />
                <textarea
                  rows={2}
                  value={nextPriorities}
                  onChange={(e) => setNextPriorities(e.target.value)}
                  placeholder="Next week's priorities (one per line)..."
                  className="w-full border border-rule bg-paper p-2 text-xs text-ink"
                />
                <button
                  type="submit"
                  className="w-full border border-ink bg-ink py-2 font-mono text-xs text-paper"
                >
                  Save Weekly Review
                </button>
              </div>

              {state.weeklyReviews.length > 0 && (
                <div className="mt-4 space-y-2 border-t border-rule pt-3">
                  <p className="font-mono text-[0.7rem] uppercase text-ink-muted">
                    Logged Reviews ({state.weeklyReviews.length})
                  </p>
                  {state.weeklyReviews.map((rev) => (
                    <div key={rev.id} className="border border-rule bg-paper p-2.5 text-xs">
                      <div className="flex justify-between font-mono text-[0.7rem] text-ink-muted">
                        <span>{rev.weekLabel}</span>
                        <span>{rev.hoursSpent}h · {rev.completedTasks}/{rev.plannedTasks} tasks</span>
                      </div>
                      {rev.blockers && <p className="mt-1 text-ink-muted">Blockers: {rev.blockers}</p>}
                    </div>
                  ))}
                </div>
              )}
            </form>
          </aside>
        </section>
      </div>
    </>
  );
}
