/**
 * Personal 24-Week Execution Roadmap & Initial Skills Assessment (`/rl-environment-engineer/roadmap`).
 *
 * Purpose: calibrate starting point from verified experience, present an execution-oriented
 * 24-week plan, and allow shifting any week (+1w / -1w) with automatic propagation to
 * dependent downstream milestones.
 *
 * Connects to:
 * - `src/content/rl-env/roadmap.ts` (`initialSkillsAssessment`)
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `updateRoadmapWeek`, `shiftRoadmapFromWeek`)
 * - `src/App.tsx` route `/rl-environment-engineer/roadmap`
 */
import { useMemo, useState } from "react";
import { CalendarClock, ExternalLink } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  initialSkillsAssessment,
  RL_ENV_BASE_PATH,
  type RoadmapWeek,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

/** 24-week personalized roadmap page. */
export default function RlEnvRoadmapPage() {
  const { state, updateRoadmapWeek, shiftRoadmapFromWeek } = useRlEnv();
  const [phaseFilter, setPhaseFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<RoadmapWeek["status"] | "all">("all");

  const phases = useMemo(
    () => Array.from(new Set(state.roadmapWeeks.map((w) => w.phase))),
    [state.roadmapWeeks],
  );

  const visibleWeeks = useMemo(() => {
    return state.roadmapWeeks
      .filter((w) => {
        if (phaseFilter !== "all" && w.phase !== phaseFilter) return false;
        if (statusFilter !== "all" && w.status !== statusFilter) return false;
        return true;
      })
      .sort((a, b) => a.week - b.week);
  }, [state.roadmapWeeks, phaseFilter, statusFilter]);

  return (
    <>
      <PageSEO
        title="24-Week Personal Roadmap — RL Environment Engineer"
        description="Execution-oriented 24-week roadmap calibrated to verified Python, evaluation, and benchmark experience, with dependency-aware schedule adjustments."
        path={`${RL_ENV_BASE_PATH}/roadmap`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Personal Roadmap" }]} />

        <header className="tint-band tint-band--hero tint-band--warm">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Calibrated Starting Point · 24-Week Execution Plan
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Personal Learning & Execution Roadmap
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Built from your verified background—skipping absolute-beginner Python/eval basics while
            closing real gaps in MDP/PPO math, Gymnasium architecture, distributed Ray/K8s rollouts,
            and RLVR post-training. Shifting any week automatically updates dependent milestones.
          </p>
        </header>

        {/* Initial Skills Assessment */}
        <section aria-label="Initial skills assessment" className="mt-6 border border-rule bg-paper-elevated p-5">
          <h2 className="font-display text-lg font-semibold text-ink">
            Initial Skills Assessment (Starting Point)
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {initialSkillsAssessment.map((item) => (
              <div key={item.area} className="border border-rule bg-paper p-3.5 text-xs">
                <p className="font-mono text-[0.7rem] uppercase text-accent">
                  {item.priorityStageId.toUpperCase()}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-ink">{item.area}</p>
                <p className="mt-1.5 text-ink">
                  <strong>Verified:</strong> {item.verifiedStartingPoint}
                </p>
                <p className="mt-1 text-ink-muted">
                  <strong>Gap:</strong> {item.gapToClose}
                </p>
                <p className="mt-1.5 font-mono text-[0.68rem] text-ink-faint">
                  Source: {item.evidenceSource}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Filters */}
        <section className="mt-6 flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter roadmap by phase"
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value)}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All 7 Phases (24 Weeks)</option>
            {phases.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter roadmap by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as RoadmapWeek["status"] | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All Statuses</option>
            <option value="in-progress">In Progress</option>
            <option value="not-started">Not Started</option>
            <option value="completed">Completed</option>
            <option value="deferred">Deferred</option>
          </select>
        </section>

        {/* Weekly Execution Cards */}
        <section className="mt-6 space-y-4" aria-label="Weekly execution plan">
          {visibleWeeks.map((week) => (
            <article key={`${week.stageId}-${week.title}`} className="border border-rule bg-paper-elevated p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule pb-3">
                <div>
                  <p className="font-mono text-xs text-accent">
                    WEEK {String(week.week).padStart(2, "0")} · {week.phase}
                    {week.dependsOnWeeks.length > 0
                      ? ` · Depends on W${week.dependsOnWeeks.join(", W")}`
                      : ""}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">{week.title}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => shiftRoadmapFromWeek(week.week, -1)}
                    disabled={week.week <= 1}
                    title="Pull this week and dependent milestones earlier by 1 week"
                    className="inline-flex items-center gap-1 border border-rule bg-paper px-2 py-1 font-mono text-[0.7rem] text-ink hover:border-ink disabled:opacity-40"
                  >
                    <CalendarClock className="h-3 w-3" aria-hidden="true" />
                    -1w
                  </button>
                  <button
                    type="button"
                    onClick={() => shiftRoadmapFromWeek(week.week, 1)}
                    title="Shift this week and dependent milestones later by 1 week"
                    className="inline-flex items-center gap-1 border border-rule bg-paper px-2 py-1 font-mono text-[0.7rem] text-ink hover:border-ink"
                  >
                    <CalendarClock className="h-3 w-3" aria-hidden="true" />
                    +1w
                  </button>
                  <select
                    aria-label={`Status for Week ${week.week}`}
                    value={week.status}
                    onChange={(e) =>
                      updateRoadmapWeek(week.week, {
                        status: e.target.value as RoadmapWeek["status"],
                      })
                    }
                    className="border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    <option value="not-started">Not started</option>
                    <option value="in-progress">In progress</option>
                    <option value="completed">Completed</option>
                    <option value="deferred">Deferred</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 grid gap-4 text-xs md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="font-mono uppercase text-ink-faint">Objectives</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-ink">
                    {week.objectives.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono uppercase text-ink-faint">Coding Exercises & Deliverables</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-ink">
                    {week.codingExercises.map((ex) => (
                      <li key={ex}>{ex}</li>
                    ))}
                    {week.deliverables.map((d) => (
                      <li key={d} className="font-medium text-accent">
                        Deliverable: {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono uppercase text-ink-faint">Measurable Completion Criteria</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-ink-muted">
                    {week.completionCriteria.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[0.68rem] uppercase text-ink-faint">Tools:</span>
                  {week.tools.map((t) => (
                    <span key={t} className="border border-rule bg-paper px-2 py-0.5 font-mono text-[0.7rem] text-ink-muted">
                      {t}
                    </span>
                  ))}
                </div>
                {week.readings.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {week.readings.map((r) =>
                      r.url ? (
                        <a
                          key={r.title}
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[0.7rem] text-accent hover:underline"
                        >
                          {r.title} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span key={r.title} className="font-mono text-[0.7rem] text-ink-muted">
                          {r.title}
                        </span>
                      ),
                    )}
                  </div>
                )}
              </div>

              <div className="mt-3">
                <input
                  type="text"
                  aria-label={`Execution notes for Week ${week.week}`}
                  value={week.notes}
                  onChange={(e) => updateRoadmapWeek(week.week, { notes: e.target.value })}
                  placeholder="Add execution notes, blockers, or adjustment rationale..."
                  className="w-full border border-rule bg-paper px-2.5 py-1.5 text-xs text-ink"
                />
              </div>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
