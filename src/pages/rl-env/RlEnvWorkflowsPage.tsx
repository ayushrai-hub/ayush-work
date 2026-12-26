/**
 * Interactive Engineering Workflows (`/rl-environment-engineer/workflows`).
 *
 * Purpose: visual, step-by-step interactive explorer for all 5 core RL Environment
 * Engineering workflows (A: Building an RL Environment, B: Agent Evaluation Environment,
 * C: Distributed Rollout Generation, D: RLVR Environment Pipeline, E: Reliability Testing).
 *
 * Connects to:
 * - `src/content/rl-env/workflows.ts` (`engineeringWorkflows`)
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`)
 * - `src/App.tsx` route `/rl-environment-engineer/workflows`
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import { engineeringWorkflows, RL_ENV_BASE_PATH } from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

/** Engineering Workflows interactive visualizer page. */
export default function RlEnvWorkflowsPage() {
  const { state } = useRlEnv();
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>(
    engineeringWorkflows[0]?.id ?? "workflow-a",
  );
  const [selectedStepId, setSelectedStepId] = useState<string>(
    engineeringWorkflows[0]?.steps[0]?.id ?? "wa-1",
  );

  const workflow =
    engineeringWorkflows.find((w) => w.id === selectedWorkflowId) ?? engineeringWorkflows[0];
  const step =
    workflow?.steps.find((s) => s.id === selectedStepId) ?? workflow?.steps[0];

  if (!workflow || !step) return null;

  const handleSelectWorkflow = (id: string) => {
    setSelectedWorkflowId(id);
    const nextWf = engineeringWorkflows.find((w) => w.id === id);
    if (nextWf?.steps[0]) setSelectedStepId(nextWf.steps[0].id);
  };

  const linkedSkills = state.skills.filter((s) => step.skillIds.includes(s.id));
  const linkedProjects = state.projects.filter((p) =>
    workflow.relatedProjectSlugs.includes(p.slug),
  );

  return (
    <>
      <PageSEO
        title="Engineering Workflows — RL Environment Engineer"
        description="Interactive operational workflows for building RL environments, agent evaluation harnesses, distributed rollouts, RLVR pipelines, and reliability testing."
        path={`${RL_ENV_BASE_PATH}/workflows`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Engineering Workflows" }]} />

        <header className="tint-band tint-band--hero tint-band--blue">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Operational Playbooks · Workflows A–E
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Engineering Workflows
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Select a workflow and click any node in the process chain to inspect inputs, outputs,
            tools, required skills, failure conditions, and mandatory quality gates.
          </p>
        </header>

        {/* Workflow Selector Tabs */}
        <section aria-label="Select workflow" className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {engineeringWorkflows.map((wf) => {
            const active = wf.id === workflow.id;
            return (
              <button
                key={wf.id}
                type="button"
                onClick={() => handleSelectWorkflow(wf.id)}
                aria-pressed={active}
                className={`border p-3.5 text-left transition-colors ${
                  active
                    ? "border-ink bg-paper-elevated"
                    : "border-rule bg-paper hover:border-ink-muted"
                }`}
              >
                <p className="font-mono text-[0.7rem] uppercase text-accent">{wf.code}</p>
                <p className="mt-1 text-xs font-semibold text-ink">{wf.title}</p>
                <p className="mt-1 font-mono text-[0.68rem] text-ink-faint">
                  {wf.steps.length} steps
                </p>
              </button>
            );
          })}
        </section>

        {/* Interactive Process Pipeline */}
        <section className="mt-6 border border-rule bg-paper-elevated p-5 sm:p-6">
          <div className="border-b border-rule pb-4">
            <p className="font-mono text-xs uppercase text-accent">{workflow.code}</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-ink">{workflow.title}</h2>
            <p className="mt-1.5 max-w-3xl text-sm text-ink-muted">{workflow.summary}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2" role="list" aria-label="Workflow steps">
            {workflow.steps.map((s, idx) => {
              const selected = s.id === step.id;
              return (
                <div key={s.id} role="listitem" className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedStepId(s.id)}
                    aria-current={selected ? "step" : undefined}
                    className={`border px-3 py-2 text-left transition-colors ${
                      selected
                        ? "border-accent bg-accent-soft/50 text-ink"
                        : "border-rule bg-paper text-ink-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    <span className="block font-mono text-[0.65rem] text-ink-faint">
                      STEP {String(s.order).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-medium">{s.title}</span>
                  </button>
                  {idx < workflow.steps.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-faint" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Selected Step Specification */}
          <div className="mt-6 border border-rule bg-paper p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
              <div>
                <p className="font-mono text-xs text-accent">
                  {workflow.code} · Step {String(step.order).padStart(2, "0")} of {workflow.steps.length}
                </p>
                <h3 className="mt-0.5 font-display text-xl font-semibold text-ink">{step.title}</h3>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={step.order <= 1}
                  onClick={() => {
                    const prev = workflow.steps.find((s) => s.order === step.order - 1);
                    if (prev) setSelectedStepId(prev.id);
                  }}
                  className="border border-rule px-2.5 py-1 font-mono text-xs text-ink disabled:opacity-40"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  disabled={step.order >= workflow.steps.length}
                  onClick={() => {
                    const next = workflow.steps.find((s) => s.order === step.order + 1);
                    if (next) setSelectedStepId(next.id);
                  }}
                  className="border border-rule px-2.5 py-1 font-mono text-xs text-ink disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-ink">{step.description}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="border border-rule bg-paper-elevated p-4">
                <p className="font-mono text-[0.7rem] uppercase text-ink-muted">Inputs</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink">
                  {step.inputs.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-rule bg-paper-elevated p-4">
                <p className="font-mono text-[0.7rem] uppercase text-ink-muted">Outputs</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink">
                  {step.outputs.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-rule bg-paper-elevated p-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase text-ink-muted">
                  <AlertTriangle className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                  Failure Conditions
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink-muted">
                  {step.failureConditions.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-rule bg-paper-elevated p-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase text-accent">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Quality Gates
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink">
                  {step.qualityGates.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 grid gap-4 border-t border-rule pt-4 md:grid-cols-2">
              <div>
                <p className="font-mono text-[0.7rem] uppercase text-ink-faint">Tools Involved</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {step.tools.map((t) => (
                    <span key={t} className="border border-rule bg-paper-elevated px-2 py-0.5 font-mono text-xs text-ink">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-[0.7rem] uppercase text-ink-faint">Skills Required</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {linkedSkills.map((sk) => (
                    <Link
                      key={sk.id}
                      to={`${RL_ENV_BASE_PATH}/skills`}
                      className="border border-rule bg-paper-elevated px-2 py-0.5 font-mono text-xs text-accent hover:border-ink"
                    >
                      {sk.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Relevant Projects */}
          <div className="mt-5 border-t border-rule pt-4">
            <p className="font-mono text-xs uppercase text-ink-muted">
              Projects Implementing {workflow.code}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {linkedProjects.map((p) => (
                <Link
                  key={p.slug}
                  to={`${RL_ENV_BASE_PATH}/projects/${p.slug}`}
                  className="border border-rule bg-paper px-3 py-1.5 font-mono text-xs text-ink hover:border-ink"
                >
                  {p.title} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
