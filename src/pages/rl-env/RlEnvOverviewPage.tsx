/**
 * Overview Command Center for the RL Environment Engineer professional universe (`/rl-environment-engineer`).
 *
 * Purpose: live, data-driven engineering dashboard answering the 7 core operational questions:
 * what is being learned, what is being built, what is completed, what skills are missing,
 * what to work on next, evidence-backed job readiness, and produced engineering evidence.
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`)
 * - `src/content/rl-env/index.ts` (`rlEnvMeta`, `RL_ENV_BASE_PATH`)
 * - `src/App.tsx` index route under `/rl-environment-engineer`
 */
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldAlert, Wrench } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  PROFICIENCY_LABELS,
  PROJECT_STATUS_LABELS,
  RL_ENV_BASE_PATH,
  rlEnvMeta,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

/** Command Center landing page for `/rl-environment-engineer`. */
export default function RlEnvOverviewPage() {
  const { state, metrics, setActiveStage } = useRlEnv();

  const activeStage =
    state.stages.find((s) => s.id === state.activeStageId) ?? state.stages[0];
  const focusProject = state.projects.find((p) => p.slug === state.currentFocusProjectSlug);
  const activeProjects = state.projects.filter(
    (p) => !p.archived && (p.status === "in-progress" || p.status === "testing" || p.status === "planned"),
  );
  const completedProjects = state.projects.filter(
    (p) => !p.archived && (p.status === "completed" || p.status === "published"),
  );
  const evidencedSkills = state.skills.filter((s) => s.evidence.length > 0);
  const coreToolsInProgress = state.tools.filter((t) => t.priority === "p0-core").slice(0, 8);
  const upcomingWeeks = state.roadmapWeeks.filter((w) => w.status !== "completed").slice(0, 4);

  return (
    <>
      <PageSEO
        title={rlEnvMeta.name}
        description={rlEnvMeta.tagline}
        path={RL_ENV_BASE_PATH}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[]} />

        {/* Hero / Command Center Header */}
        <header className="tint-band tint-band--hero tint-band--green">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-ink-muted">
            <span className="uppercase tracking-wider text-accent">
              Professional Universe · Personal Engineering Command Center
            </span>
            <span>Active Stage: {activeStage?.number} — {activeStage?.shortTitle}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {rlEnvMeta.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted">
            {rlEnvMeta.description}
          </p>

          <div className="mt-5 border-l-2 border-accent bg-paper-elevated px-4 py-3">
            <p className="font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted">
              Long-Term Career Objective
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink">{rlEnvMeta.careerObjective}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {rlEnvMeta.coreDisciplines.map((discipline) => (
              <span
                key={discipline}
                className="border border-rule bg-paper-elevated px-2.5 py-1 font-mono text-xs text-ink-muted"
              >
                {discipline}
              </span>
            ))}
          </div>
        </header>

        {/* Top Live Telemetry Strip */}
        <section aria-label="Live progress metrics" className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
          <div className="border border-rule bg-paper-elevated p-4">
            <p className="font-mono text-[0.7rem] uppercase text-ink-muted">Stage Tasks</p>
            <p className="mt-1 font-display text-2xl font-semibold text-ink">
              {metrics.overallStagePct}%
            </p>
            <p className="mt-1 font-mono text-xs text-ink-faint">
              {metrics.completedStageTasks}/{metrics.totalStageTasks} tasks done
            </p>
          </div>
          <div className="border border-rule bg-paper-elevated p-4">
            <p className="font-mono text-[0.7rem] uppercase text-ink-muted">Skills w/ Evidence</p>
            <p className="mt-1 font-display text-2xl font-semibold text-ink">
              {metrics.skillsWithEvidenceCount}/{metrics.totalSkillsCount}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-faint">
              {metrics.totalEvidenceArtifacts} verified artifacts
            </p>
          </div>
          <div className="border border-rule bg-paper-elevated p-4">
            <p className="font-mono text-[0.7rem] uppercase text-ink-muted">Projects Shipped</p>
            <p className="mt-1 font-display text-2xl font-semibold text-ink">
              {metrics.completedProjectsCount}/{metrics.totalActiveCatalogProjects}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-faint">
              {metrics.activeProjectsCount} in progress / testing
            </p>
          </div>
          <div className="border border-rule bg-paper-elevated p-4">
            <p className="font-mono text-[0.7rem] uppercase text-ink-muted">24-Week Roadmap</p>
            <p className="mt-1 font-display text-2xl font-semibold text-ink">
              {metrics.completedRoadmapWeeks}/{metrics.totalRoadmapWeeks}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-faint">weeks completed</p>
          </div>
          <div className="col-span-2 border border-rule bg-paper-elevated p-4 lg:col-span-1">
            <p className="font-mono text-[0.7rem] uppercase text-ink-muted">Evidence Readiness</p>
            <p className="mt-1 font-display text-2xl font-semibold text-accent">
              {metrics.evidenceReadinessPct}%
            </p>
            <p className="mt-1 font-mono text-xs text-ink-faint">
              Strict evidence-only score
            </p>
          </div>
        </section>

        {/* 7-Question Command Center Grid */}
        <section aria-label="Engineering Command Center" className="mt-8 grid gap-5 lg:grid-cols-2">
          {/* Q1: What am I currently learning? */}
          <div className="border border-rule bg-paper-elevated p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-ink">
                1. What am I currently learning?
              </h2>
              <Link
                to={`${RL_ENV_BASE_PATH}/stages`}
                className="font-mono text-xs text-accent hover:underline"
              >
                All 7 stages →
              </Link>
            </div>
            {activeStage && (
              <div className="mt-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-ink">
                    Stage {activeStage.number}: {activeStage.title}
                  </span>
                  <select
                    aria-label="Select active development stage"
                    value={state.activeStageId}
                    onChange={(e) => setActiveStage(e.target.value)}
                    className="border border-rule bg-paper px-2 py-1 font-mono text-xs text-ink"
                  >
                    {state.stages.map((s) => (
                      <option key={s.id} value={s.id}>
                        Stage {s.number} — {s.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="mt-2 text-sm text-ink-muted">{activeStage.overview}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeStage.concepts.slice(0, 5).map((concept) => (
                    <span
                      key={concept}
                      className="border border-rule bg-paper px-2 py-0.5 font-mono text-[0.7rem] text-ink-muted"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Q2: What am I currently building? */}
          <div className="border border-rule bg-paper-elevated p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-ink">
                2. What am I currently building?
              </h2>
              <Link
                to={`${RL_ENV_BASE_PATH}/projects`}
                className="font-mono text-xs text-accent hover:underline"
              >
                Projects Lab →
              </Link>
            </div>
            {focusProject && (
              <div className="mt-3 border border-rule bg-paper p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={`${RL_ENV_BASE_PATH}/projects/${focusProject.slug}`}
                    className="font-medium text-ink hover:underline"
                  >
                    Focus: {focusProject.title}
                  </Link>
                  <span className="border border-rule px-2 py-0.5 font-mono text-[0.7rem] text-ink-muted">
                    {PROJECT_STATUS_LABELS[focusProject.status]}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {focusProject.overview}
                </p>
              </div>
            )}
            <ul className="mt-3 space-y-1.5 text-sm">
              {activeProjects.slice(0, 4).map((p) => (
                <li key={p.slug} className="flex items-center justify-between gap-2 border-b border-rule/60 pb-1.5 last:border-0">
                  <Link
                    to={`${RL_ENV_BASE_PATH}/projects/${p.slug}`}
                    className="truncate text-ink hover:underline"
                  >
                    {p.title}
                  </Link>
                  <span className="shrink-0 font-mono text-xs text-ink-muted">
                    {PROJECT_STATUS_LABELS[p.status]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Q3: What have I already completed? */}
          <div className="border border-rule bg-paper-elevated p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-ink">
                3. What have I already completed?
              </h2>
              <Link
                to={`${RL_ENV_BASE_PATH}/workspace`}
                className="font-mono text-xs text-accent hover:underline"
              >
                Daily log →
              </Link>
            </div>
            <div className="mt-3 space-y-2 text-sm text-ink-muted">
              <p>
                <strong className="text-ink">{metrics.completedStageTasks}</strong> of{" "}
                {metrics.totalStageTasks} stage practical tasks completed.
              </p>
              <p>
                <strong className="text-ink">{completedProjects.length}</strong> RL roadmap projects
                marked Completed/Published.
              </p>
              <p>
                <strong className="text-ink">
                  {state.dailyTasks.filter((t) => t.status === "done").length}
                </strong>{" "}
                daily workspace tasks logged as done.
              </p>
              <p className="border-t border-rule pt-2 text-xs text-ink-faint">
                Verified prior foundations carried into this universe: Python/FastAPI/pytest engineering,
                WootzApp browser/DOM RL benchmarking, Harbor & Terminal-Bench workflows, and OpenAI-RLHF
                evaluation archives.
              </p>
            </div>
          </div>

          {/* Q4: What skills am I missing? */}
          <div className="border border-rule bg-paper-elevated p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 font-display text-lg font-semibold text-ink">
                <ShieldAlert className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                4. What skills am I missing?
              </h2>
              <Link
                to={`${RL_ENV_BASE_PATH}/skills`}
                className="font-mono text-xs text-accent hover:underline"
              >
                Skills Matrix →
              </Link>
            </div>
            <p className="mt-2 text-xs text-ink-faint">
              Core RL Environment Engineer competencies currently below Intermediate or lacking
              attached engineering evidence:
            </p>
            <ul className="mt-3 space-y-2">
              {metrics.missingCoreSkills.slice(0, 6).map((skill) => (
                <li
                  key={skill.id}
                  className="flex items-start justify-between gap-3 border-b border-rule/60 pb-2 text-sm last:border-0"
                >
                  <div>
                    <span className="font-medium text-ink">{skill.name}</span>
                    <p className="text-xs text-ink-muted">{skill.nextAction}</p>
                  </div>
                  <span className="shrink-0 border border-rule bg-paper px-2 py-0.5 font-mono text-[0.7rem] text-ink-muted">
                    {PROFICIENCY_LABELS[skill.currentProficiency]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Q5: What should I work on next? */}
          <div className="border border-rule bg-paper-elevated p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 font-display text-lg font-semibold text-ink">
                <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
                5. What should I work on next?
              </h2>
              <Link
                to={`${RL_ENV_BASE_PATH}/roadmap`}
                className="font-mono text-xs text-accent hover:underline"
              >
                24-Week Plan →
              </Link>
            </div>
            <ul className="mt-3 space-y-2.5">
              {metrics.recommendedNextActions.map((action, idx) => (
                <li key={idx}>
                  <Link
                    to={action.to}
                    className="flex items-start justify-between gap-3 border border-rule bg-paper p-3 transition-colors hover:border-ink"
                  >
                    <div>
                      <p className="font-mono text-xs font-medium text-accent">{action.label}</p>
                      <p className="mt-0.5 text-sm text-ink">{action.detail}</p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Q6 & Q7: Job Readiness & Produced Evidence */}
          <div className="border border-rule bg-paper-elevated p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 font-display text-lg font-semibold text-ink">
                <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
                6 & 7. Job Readiness & Evidence Produced
              </h2>
              <Link
                to={`${RL_ENV_BASE_PATH}/career`}
                className="font-mono text-xs text-accent hover:underline"
              >
                Role Matrix →
              </Link>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-ink-muted">Evidence-backed RL Env readiness</span>
                <span className="font-semibold text-ink">{metrics.evidenceReadinessPct}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full bg-paper">
                <div
                  className="h-2 bg-accent transition-all"
                  style={{ width: `${metrics.evidenceReadinessPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-ink-faint">
                Scored strictly from attached skill evidence (50%) + Completed/Published RL projects
                (50%). Self-reported proficiency alone never increases this score.
              </p>
            </div>
            <div className="mt-4">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Verified Evidence on Record ({metrics.totalEvidenceArtifacts})
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-ink-muted">
                {evidencedSkills.slice(0, 5).map((s) => (
                  <li key={s.id} className="flex items-center justify-between gap-2">
                    <span className="truncate text-ink">{s.name}: {s.evidence[0]?.label}</span>
                    <span className="shrink-0 font-mono text-ink-faint">
                      {s.evidence.length} {s.evidence.length === 1 ? "item" : "items"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Upcoming Milestones & Core Technologies */}
        <section className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="border border-rule bg-paper-elevated p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 font-display text-lg font-semibold text-ink">
                <Layers className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                Upcoming Milestones
              </h2>
              <Link
                to={`${RL_ENV_BASE_PATH}/roadmap`}
                className="font-mono text-xs text-accent hover:underline"
              >
                Full roadmap →
              </Link>
            </div>
            <ul className="mt-3 space-y-2.5">
              {upcomingWeeks.map((w) => (
                <li key={w.week} className="border border-rule bg-paper p-3">
                  <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                    <span>Week {w.week} · {w.phase}</span>
                    <span className="uppercase">{w.status}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink">{w.title}</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Deliverable: {w.deliverables[0]}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-rule bg-paper-elevated p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 font-display text-lg font-semibold text-ink">
                <Wrench className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                P0 Core Technologies to Master
              </h2>
              <Link
                to={`${RL_ENV_BASE_PATH}/tools`}
                className="font-mono text-xs text-accent hover:underline"
              >
                All {state.tools.length} tools →
              </Link>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {coreToolsInProgress.map((tool) => (
                <div key={tool.id} className="border border-rule bg-paper p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm text-ink">{tool.name}</span>
                    <span className="font-mono text-[0.68rem] text-ink-muted">
                      {PROFICIENCY_LABELS[tool.proficiency]}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-ink-muted">{tool.purpose}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
