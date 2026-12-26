/**
 * Projects Lab (`/rl-environment-engineer/projects`).
 *
 * Purpose: full engineering project management system organizing all 23 RL Environment
 * roadmap projects (Categories A–E) alongside 5 honestly-scoped Existing Portfolio
 * Integrations, with lifecycle transitions, filtering, archiving, and project creation.
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `addProject`, `updateProject`, `archiveProject`)
 * - `src/pages/rl-env/RlEnvProjectDetailPage.tsx` (`/rl-environment-engineer/projects/:slug`)
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Archive, ArrowRight, Plus, RotateCcw } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
  PROJECT_STATUS_ORDER,
  RL_ENV_BASE_PATH,
  type ProjectLifecycleStatus,
  type RlProjectCategory,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

const CATEGORY_ORDER: readonly RlProjectCategory[] = [
  "foundational",
  "agent-environment",
  "evaluation",
  "infrastructure",
  "advanced",
  "existing-integration",
];

/** Projects Lab catalog and management page. */
export default function RlEnvProjectsPage() {
  const { state, addProject, updateProject, archiveProject } = useRlEnv();
  const [categoryFilter, setCategoryFilter] = useState<RlProjectCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ProjectLifecycleStatus | "all">("all");
  const [showArchived, setShowArchived] = useState(false);
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);

  // Add project form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<RlProjectCategory>("agent-environment");
  const [newStageId, setNewStageId] = useState("stage-03");
  const [newOverview, setNewOverview] = useState("");
  const [newTechs, setNewTechs] = useState("Python, Docker, pytest");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.projects.filter((p) => {
      if (!showArchived && p.archived) return false;
      if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (
        q &&
        !`${p.title} ${p.overview} ${p.technologies.join(" ")}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [state.projects, showArchived, categoryFilter, statusFilter, query]);

  const grouped = useMemo(() => {
    return CATEGORY_ORDER.map((cat) => ({
      category: cat,
      label: PROJECT_CATEGORY_LABELS[cat],
      items: filteredProjects.filter((p) => p.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [filteredProjects]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const slug = newTitle
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const uniqueSlug = state.projects.some((p) => p.slug === slug)
      ? `${slug}-${Date.now().toString(36)}`
      : slug;
    addProject({
      slug: uniqueSlug,
      title: newTitle.trim(),
      category: newCategory,
      stageId: newStageId,
      status: "backlog",
      overview: newOverview.trim() || "Custom RL Environment Engineering project.",
      problemStatement: "Define the specific engineering bottleneck this project resolves.",
      technicalObjectives: ["Define verifiable acceptance criteria and CI tests."],
      architectureNodes: [
        { id: "n1", label: "Input / Spec", role: "Spec", details: "Define task and environment interface." },
        { id: "n2", label: "Execution", role: "Runtime", details: "Isolated environment execution." },
        { id: "n3", label: "Verifier", role: "Grading", details: "Deterministic verification checks." },
      ],
      systemComponents: ["Core environment module", "Automated pytest suite"],
      technologies: newTechs
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      requiredSkillIds: ["python"],
      dependencySlugs: [],
      phases: [{ id: "p1", name: "Specification & MVP", summary: "Initial working implementation.", completed: false }],
      tasks: [{ id: "t1", title: "Write specification and initial test harness", completed: false }],
      testingRequirements: ["Deterministic replay and unit tests pass in CI."],
      performanceMetrics: ["Define measurable latency or throughput target."],
      knownLimitations: ["Initial backlog specification."],
      documentationNotes: "",
    });
    setNewTitle("");
    setNewOverview("");
    setCreating(false);
  };

  return (
    <>
      <PageSEO
        title="Projects Lab — RL Environment Engineer"
        description="Engineering projects across Foundational RL, Agent Environments, Evaluation, Distributed Infrastructure, Advanced Post-Training, and Existing Portfolio Integrations."
        path={`${RL_ENV_BASE_PATH}/projects`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Projects Lab" }]} />

        <header className="tint-band tint-band--hero tint-band--green flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Lifecycle: Backlog → Planned → In Progress → Testing → Completed → Published
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
              Projects Lab & Portfolio Integrations
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              Every project maps to a development stage, skills, architecture, and verifiable tests.
              Existing portfolio projects are explicitly separated from proposed RL extensions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreating((v) => !v)}
            className="inline-flex items-center gap-1.5 border border-ink bg-ink px-3.5 py-2 font-mono text-xs text-paper hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {creating ? "Close Form" : "New Project"}
          </button>
        </header>

        {/* Add New Project Form */}
        {creating && (
          <form
            onSubmit={handleCreate}
            className="mt-6 grid gap-3 border border-rule bg-paper-elevated p-5 md:grid-cols-2"
          >
            <h2 className="md:col-span-2 font-display text-lg font-semibold text-ink">
              Add Project to Lab
            </h2>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Project title"
              className="border border-rule bg-paper px-3 py-2 text-sm text-ink"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                aria-label="Project category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as RlProjectCategory)}
                className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
              >
                {CATEGORY_ORDER.map((c) => (
                  <option key={c} value={c}>
                    {PROJECT_CATEGORY_LABELS[c]}
                  </option>
                ))}
              </select>
              <select
                aria-label="Target development stage"
                value={newStageId}
                onChange={(e) => setNewStageId(e.target.value)}
                className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
              >
                {state.stages.map((s) => (
                  <option key={s.id} value={s.id}>
                    Stage {s.number}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={2}
              value={newOverview}
              onChange={(e) => setNewOverview(e.target.value)}
              placeholder="Concise engineering overview..."
              className="md:col-span-2 border border-rule bg-paper px-3 py-2 text-sm text-ink"
            />
            <input
              type="text"
              value={newTechs}
              onChange={(e) => setNewTechs(e.target.value)}
              placeholder="Comma-separated technologies"
              className="border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="border border-rule px-3 py-2 font-mono text-xs text-ink-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="border border-ink bg-ink px-4 py-2 font-mono text-xs text-paper"
              >
                Create Project
              </button>
            </div>
          </form>
        )}

        {/* Filters */}
        <section className="mt-6 flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or technologies..."
            aria-label="Search projects"
            className="min-w-[14rem] flex-1 border border-rule bg-paper-elevated px-3 py-2 text-sm text-ink"
          />
          <select
            aria-label="Filter projects by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as RlProjectCategory | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All Categories</option>
            {CATEGORY_ORDER.map((c) => (
              <option key={c} value={c}>
                {PROJECT_CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter projects by lifecycle status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ProjectLifecycleStatus | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All Lifecycle States</option>
            {PROJECT_STATUS_ORDER.map((st) => (
              <option key={st} value={st}>
                {PROJECT_STATUS_LABELS[st]}
              </option>
            ))}
          </select>
          <label className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
            <input
              type="checkbox"
              checked={showArchived}
              onChange={(e) => setShowArchived(e.target.checked)}
            />
            Show archived
          </label>
        </section>

        {/* Grouped Project Sections */}
        <div className="mt-8 space-y-10">
          {grouped.map(({ category, label, items }) => (
            <section key={category}>
              <div className="mb-4 flex items-center justify-between border-b border-rule pb-2">
                <h2 className="font-display text-xl font-semibold text-ink">{label}</h2>
                <span className="font-mono text-xs text-ink-muted">{items.length} projects</span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {items.map((project) => {
                  const doneTasks = project.tasks.filter((t) => t.completed).length;
                  return (
                    <article
                      key={project.slug}
                      className={`flex flex-col justify-between border border-rule bg-paper-elevated p-5 ${
                        project.archived ? "opacity-65" : ""
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.7rem] text-ink-muted">
                          <span>
                            {project.stageId.toUpperCase()}
                            {project.isExistingPortfolioWork ? " · EXISTING + EXTENSION" : ""}
                          </span>
                          <select
                            aria-label={`Lifecycle status for ${project.title}`}
                            value={project.status}
                            onChange={(e) =>
                              updateProject(project.slug, {
                                status: e.target.value as ProjectLifecycleStatus,
                              })
                            }
                            className="border border-rule bg-paper px-2 py-0.5 font-mono text-[0.7rem] text-ink"
                          >
                            {PROJECT_STATUS_ORDER.map((st) => (
                              <option key={st} value={st}>
                                {PROJECT_STATUS_LABELS[st]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                          <Link
                            to={`${RL_ENV_BASE_PATH}/projects/${project.slug}`}
                            className="hover:underline"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {project.overview}
                        </p>

                        {project.isExistingPortfolioWork && project.existingScopeNote && (
                          <div className="mt-3 border-l-2 border-accent bg-paper px-3 py-2 text-xs text-ink-muted">
                            <strong className="text-ink">Existing vs. Proposed: </strong>
                            {project.existingScopeNote}
                          </div>
                        )}

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="border border-rule bg-paper px-2 py-0.5 font-mono text-[0.68rem] text-ink-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-rule pt-3 font-mono text-xs">
                        <span className="text-ink-faint">
                          Tasks: {doneTasks}/{project.tasks.length}
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => archiveProject(project.slug, !project.archived)}
                            className="inline-flex items-center gap-1 text-ink-faint hover:text-ink"
                          >
                            {project.archived ? (
                              <>
                                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                                Restore
                              </>
                            ) : (
                              <>
                                <Archive className="h-3 w-3" aria-hidden="true" />
                                Archive
                              </>
                            )}
                          </button>
                          <Link
                            to={`${RL_ENV_BASE_PATH}/projects/${project.slug}`}
                            className="inline-flex items-center gap-1 text-accent hover:underline"
                          >
                            Open spec <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
