/**
 * Interactive 7-Stage Professional Development Progression (`/rl-environment-engineer/stages`).
 *
 * Purpose: visualize and track all 7 stages from Mathematical & RL Foundations (Stage 01)
 * through Production & Frontier Engineering (Stage 07), including prerequisites, next-stage
 * dependencies, checkable practical tasks, linked skills, tools, projects, and completion criteria.
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `toggleStageTask`, `setActiveStage`)
 * - `src/App.tsx` route `/rl-environment-engineer/stages`
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckSquare, Square, ArrowRight } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  PROFICIENCY_LABELS,
  PROJECT_STATUS_LABELS,
  RL_ENV_BASE_PATH,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

/** Interactive 7-stage progression workspace. */
export default function RlEnvStagesPage() {
  const { state, setActiveStage, toggleStageTask } = useRlEnv();
  const [selectedStageId, setSelectedStageId] = useState<string>(state.activeStageId);

  const stage =
    state.stages.find((s) => s.id === selectedStageId) ?? state.stages[0];

  const getStagePct = (stageId: string) => {
    const s = state.stages.find((item) => item.id === stageId);
    if (!s || s.tasks.length === 0) return 0;
    const done = s.tasks.filter((t) => t.completed).length;
    return Math.round((done / s.tasks.length) * 100);
  };

  if (!stage) return null;

  const linkedSkills = state.skills.filter((s) => stage.requiredSkillIds.includes(s.id));
  const linkedTools = state.tools.filter((t) => stage.toolIds.includes(t.id));
  const linkedProjects = state.projects.filter((p) => stage.projectSlugs.includes(p.slug));
  const prereqStages = state.stages.filter((s) => stage.prerequisiteStageIds.includes(s.id));
  const nextStages = state.stages.filter((s) => stage.nextStageIds.includes(s.id));
  const stagePct = getStagePct(stage.id);

  return (
    <>
      <PageSEO
        title="Development Stages — RL Environment Engineer"
        description="Seven interconnected professional development stages from MDP/PPO foundations to distributed RL infrastructure and LLM post-training environments."
        path={`${RL_ENV_BASE_PATH}/stages`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Development Stages" }]} />

        <header className="tint-band tint-band--hero tint-band--blue">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Structured Progression · Stages 01–07
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Professional Development Stages
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Select any stage to inspect its components, practical outcomes, prerequisites, linked
            skills/tools/projects, and check off completed practical tasks.
          </p>
        </header>

        {/* Visual Interconnected Stage Stepper */}
        <section aria-label="Stage progression selector" className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-7">
          {state.stages.map((s) => {
            const pct = getStagePct(s.id);
            const selected = s.id === stage.id;
            const isActiveFocus = s.id === state.activeStageId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedStageId(s.id)}
                className={`flex flex-col justify-between border p-3 text-left transition-colors ${
                  selected
                    ? "border-ink bg-paper-elevated"
                    : "border-rule bg-paper hover:border-ink-muted"
                }`}
                aria-pressed={selected}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[0.7rem] text-ink-muted">
                    <span>STAGE {s.number}</span>
                    <span>{pct}%</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-ink">{s.shortTitle}</p>
                </div>
                <div className="mt-3">
                  <div className="h-1.5 w-full bg-rule/50">
                    <div className="h-1.5 bg-accent" style={{ width: `${pct}%` }} />
                  </div>
                  {isActiveFocus && (
                    <span className="mt-1.5 inline-block font-mono text-[0.65rem] uppercase text-accent">
                      Active focus
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </section>

        {/* Selected Stage Deep Workspace */}
        <section className="mt-8 border border-rule bg-paper-elevated p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Stage {stage.number} · {stagePct}% Tasks Completed
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                {stage.title}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
                {stage.overview}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveStage(stage.id)}
              disabled={state.activeStageId === stage.id}
              className="border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink hover:border-ink disabled:opacity-50"
            >
              {state.activeStageId === stage.id ? "Current Active Stage" : "Set as Active Stage"}
            </button>
          </div>

          {/* Prerequisites & Next Dependencies */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="border border-rule bg-paper p-4">
              <p className="font-mono text-xs uppercase text-ink-muted">Prerequisites</p>
              {prereqStages.length === 0 ? (
                <p className="mt-1.5 text-sm text-ink-faint">Entry stage — no prior stage required.</p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {prereqStages.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedStageId(p.id)}
                      className="border border-rule bg-paper-elevated px-2.5 py-1 font-mono text-xs text-ink hover:border-ink"
                    >
                      Stage {p.number}: {p.shortTitle} ({getStagePct(p.id)}%)
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="border border-rule bg-paper p-4">
              <p className="font-mono text-xs uppercase text-ink-muted">Unlocks Next Stages</p>
              {nextStages.length === 0 ? (
                <p className="mt-1.5 text-sm text-ink-faint">Capstone frontier engineering stage.</p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {nextStages.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setSelectedStageId(n.id)}
                      className="inline-flex items-center gap-1 border border-rule bg-paper-elevated px-2.5 py-1 font-mono text-xs text-ink hover:border-ink"
                    >
                      Stage {n.number}: {n.shortTitle}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Practical Tasks (Interactive Checklist) */}
          <div className="mt-6">
            <h3 className="font-display text-lg font-semibold text-ink">
              Trackable Practical Tasks
            </h3>
            <ul className="mt-3 space-y-2">
              {stage.tasks.map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => toggleStageTask(stage.id, task.id)}
                    className="flex w-full items-start gap-3 border border-rule bg-paper p-3.5 text-left transition-colors hover:border-ink"
                  >
                    {task.completed ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                    )}
                    <div>
                      <p className={`text-sm font-medium ${task.completed ? "line-through text-ink-muted" : "text-ink"}`}>
                        {task.title}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-ink-faint">
                        Deliverable: {task.deliverable}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Objectives, Practical Outcomes, Components, Concepts */}
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="border border-rule bg-paper p-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Learning Objectives
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-ink">
                {stage.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
            <div className="border border-rule bg-paper p-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Practical Outcomes
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-ink">
                {stage.practicalOutcomes.map((out) => (
                  <li key={out}>{out}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <div className="border border-rule bg-paper p-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Core Components ({stage.components.length})
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {stage.components.map((c) => (
                  <span key={c} className="border border-rule bg-paper-elevated px-2 py-0.5 font-mono text-xs text-ink">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="border border-rule bg-paper p-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Concepts to Master
              </h3>
              <ul className="mt-2.5 list-disc space-y-1 pl-4 text-sm text-ink-muted">
                {stage.concepts.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Linked Skills, Tools, Projects & Completion Criteria */}
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <div className="border border-rule bg-paper p-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Required Skills
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {linkedSkills.map((sk) => (
                  <li key={sk.id} className="flex items-center justify-between gap-2">
                    <Link to={`${RL_ENV_BASE_PATH}/skills`} className="text-ink hover:underline">
                      {sk.name}
                    </Link>
                    <span className="font-mono text-xs text-ink-muted">
                      {PROFICIENCY_LABELS[sk.currentProficiency]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-rule bg-paper p-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Tools to Learn
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {linkedTools.map((tool) => (
                  <Link
                    key={tool.id}
                    to={`${RL_ENV_BASE_PATH}/tools`}
                    className="border border-rule bg-paper-elevated px-2 py-1 font-mono text-xs text-ink hover:border-ink"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border border-rule bg-paper p-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Stage Projects
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {linkedProjects.map((proj) => (
                  <li key={proj.slug} className="flex items-center justify-between gap-2">
                    <Link
                      to={`${RL_ENV_BASE_PATH}/projects/${proj.slug}`}
                      className="truncate text-ink hover:underline"
                    >
                      {proj.title}
                    </Link>
                    <span className="shrink-0 font-mono text-xs text-ink-muted">
                      {PROJECT_STATUS_LABELS[proj.status]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 border-l-2 border-accent bg-paper p-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Stage Completion Criteria
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink">
              {stage.completionCriteria.map((criterion) => (
                <li key={criterion}>{criterion}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
