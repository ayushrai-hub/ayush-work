/**
 * Dedicated Project Detail Page (`/rl-environment-engineer/projects/:slug`).
 *
 * Purpose: complete engineering specification and live tracker for one RL Environment
 * project—overview, problem statement, objectives, architecture diagram, components,
 * technologies, skills, dependencies, interactive phases & tasks, testing requirements,
 * performance metrics, known limitations, and links.
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `updateProject`, `toggleProjectTask`, `toggleProjectPhase`)
 * - `src/App.tsx` route `/rl-environment-engineer/projects/:slug`
 */
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckSquare, ExternalLink, Plus, Square } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
  PROJECT_STATUS_ORDER,
  RL_ENV_BASE_PATH,
  type ProjectLifecycleStatus,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

/** Detail page for a single project in the RL Environment Engineer lab. */
export default function RlEnvProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const {
    state,
    updateProject,
    toggleProjectTask,
    toggleProjectPhase,
    updateWorkspaceMeta,
  } = useRlEnv();
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const project = state.projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="site-shell page-section">
        <RlEnvBreadcrumbs
          items={[
            { label: "Projects Lab", to: `${RL_ENV_BASE_PATH}/projects` },
            { label: "Not Found" },
          ]}
        />
        <h1 className="font-display text-2xl font-semibold text-ink">Project not found</h1>
        <p className="mt-2 text-sm text-ink-muted">
          No project with slug <code>{slug}</code> exists in the RL Environment Lab.
        </p>
        <Link
          to={`${RL_ENV_BASE_PATH}/projects`}
          className="mt-4 inline-block font-mono text-xs text-accent hover:underline"
        >
          ← Back to Projects Lab
        </Link>
      </div>
    );
  }

  const stage = state.stages.find((s) => s.id === project.stageId);
  const skills = state.skills.filter((s) => project.requiredSkillIds.includes(s.id));
  const deps = state.projects.filter((p) => project.dependencySlugs.includes(p.slug));
  const isFocus = state.currentFocusProjectSlug === project.slug;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    updateProject(project.slug, {
      tasks: [
        ...project.tasks,
        { id: `t-${Date.now().toString(36)}`, title: newTaskTitle.trim(), completed: false },
      ],
    });
    setNewTaskTitle("");
  };

  return (
    <>
      <PageSEO
        title={`${project.title} — RL Environment Engineer`}
        description={project.overview}
        path={`${RL_ENV_BASE_PATH}/projects/${project.slug}`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs
          items={[
            { label: "Projects Lab", to: `${RL_ENV_BASE_PATH}/projects` },
            { label: project.title },
          ]}
        />

        {/* Header */}
        <header className="tint-band tint-band--hero tint-band--green">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-ink-muted">
            <span>
              {PROJECT_CATEGORY_LABELS[project.category]}
              {stage ? ` · Stage ${stage.number}: ${stage.shortTitle}` : ""}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Project lifecycle status"
                value={project.status}
                onChange={(e) =>
                  updateProject(project.slug, {
                    status: e.target.value as ProjectLifecycleStatus,
                  })
                }
                className="border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink"
              >
                {PROJECT_STATUS_ORDER.map((st) => (
                  <option key={st} value={st}>
                    {PROJECT_STATUS_LABELS[st]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={isFocus}
                onClick={() => updateWorkspaceMeta({ currentFocusProjectSlug: project.slug })}
                className="border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink hover:border-ink disabled:opacity-50"
              >
                {isFocus ? "Current Focus Project" : "Set as Focus Project"}
              </button>
            </div>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold text-ink">{project.title}</h1>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-muted">
            {project.overview}
          </p>

          {project.isExistingPortfolioWork && (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="border-l-2 border-accent bg-paper p-3.5 text-sm">
                <p className="font-mono text-[0.7rem] uppercase text-accent">
                  Verified Existing Work
                </p>
                <p className="mt-1 text-ink">{project.existingScopeNote}</p>
              </div>
              <div className="border-l-2 border-ink-muted bg-paper p-3.5 text-sm">
                <p className="font-mono text-[0.7rem] uppercase text-ink-muted">
                  Proposed RL Environment Extension
                </p>
                <p className="mt-1 text-ink-muted">{project.proposedExtensionNote}</p>
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-rule bg-paper px-3 py-1.5 text-ink hover:border-ink"
              >
                GitHub Repo <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-rule bg-paper px-3 py-1.5 text-ink hover:border-ink"
              >
                Live Demo <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {project.portfolioHref && (
              <Link
                to={project.portfolioHref}
                className="inline-flex items-center gap-1 border border-rule bg-paper px-3 py-1.5 text-accent hover:border-ink"
              >
                Existing Portfolio Page →
              </Link>
            )}
          </div>
        </header>

        {/* Problem & Objectives */}
        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Problem Statement
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">{project.problemStatement}</p>
          </div>
          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Technical Objectives
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-ink">
              {project.technicalObjectives.map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Architecture Diagram */}
        <section aria-label="Architecture diagram" className="mt-6 border border-rule bg-paper-elevated p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            System Architecture Flow
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.architectureNodes.map((node, idx) => (
              <div key={node.id} className="relative flex flex-col justify-between border border-rule bg-paper p-4">
                <div>
                  <div className="flex items-center justify-between font-mono text-[0.68rem] text-accent">
                    <span>0{idx + 1} · {node.role}</span>
                    {idx < project.architectureNodes.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-ink-faint" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-1 font-display text-base font-semibold text-ink">{node.label}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{node.details}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Phases & Engineering Tasks */}
        <section className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-display text-lg font-semibold text-ink">Implementation Phases</h2>
            <ul className="mt-3 space-y-2">
              {project.phases.map((phase) => (
                <li key={phase.id}>
                  <button
                    type="button"
                    onClick={() => toggleProjectPhase(project.slug, phase.id)}
                    className="flex w-full items-start gap-3 border border-rule bg-paper p-3 text-left hover:border-ink"
                  >
                    {phase.completed ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                    )}
                    <div>
                      <p className={`text-sm font-medium ${phase.completed ? "line-through text-ink-muted" : "text-ink"}`}>
                        {phase.name}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">{phase.summary}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-display text-lg font-semibold text-ink">Engineering Tasks</h2>
            <ul className="mt-3 space-y-2">
              {project.tasks.map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => toggleProjectTask(project.slug, task.id)}
                    className="flex w-full items-start gap-3 border border-rule bg-paper p-3 text-left hover:border-ink"
                  >
                    {task.completed ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                    )}
                    <span className={`text-sm ${task.completed ? "line-through text-ink-muted" : "text-ink"}`}>
                      {task.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={handleAddTask} className="mt-3 flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Add engineering task..."
                className="flex-1 border border-rule bg-paper px-3 py-1.5 text-xs text-ink"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 border border-ink bg-ink px-3 py-1.5 font-mono text-xs text-paper"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                Add
              </button>
            </form>
          </div>
        </section>

        {/* Components, Testing, Metrics, Limitations */}
        <section className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              System Components & Stack
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink">
              {project.systemComponents.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span key={tech} className="border border-rule bg-paper px-2 py-0.5 font-mono text-xs text-ink-muted">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Testing Requirements & Performance Metrics
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink">
              {project.testingRequirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[0.7rem] uppercase text-ink-faint">Target Metrics</p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-ink-muted">
              {project.performanceMetrics.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>

          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Required Skills & Dependencies
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skills.map((sk) => (
                <Link
                  key={sk.id}
                  to={`${RL_ENV_BASE_PATH}/skills`}
                  className="border border-rule bg-paper px-2 py-0.5 font-mono text-xs text-ink hover:border-ink"
                >
                  {sk.name}
                </Link>
              ))}
            </div>
            {deps.length > 0 && (
              <div className="mt-3">
                <p className="font-mono text-[0.7rem] uppercase text-ink-faint">Depends On</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {deps.map((d) => (
                    <Link
                      key={d.slug}
                      to={`${RL_ENV_BASE_PATH}/projects/${d.slug}`}
                      className="font-mono text-xs text-accent hover:underline"
                    >
                      {d.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border border-rule bg-paper-elevated p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Known Limitations & Links
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink-muted">
              {project.knownLimitations.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ul>
            <div className="mt-3 grid gap-2">
              <label className="font-mono text-[0.7rem] uppercase text-ink-faint">
                GitHub URL
                <input
                  type="url"
                  value={project.githubUrl ?? ""}
                  onChange={(e) =>
                    updateProject(project.slug, { githubUrl: e.target.value || undefined })
                  }
                  placeholder="https://github.com/..."
                  className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
                />
              </label>
              <label className="font-mono text-[0.7rem] uppercase text-ink-faint">
                Documentation Notes
                <textarea
                  rows={2}
                  value={project.documentationNotes}
                  onChange={(e) =>
                    updateProject(project.slug, { documentationNotes: e.target.value })
                  }
                  className="mt-1 w-full border border-rule bg-paper p-2 font-sans text-xs text-ink"
                />
              </label>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
