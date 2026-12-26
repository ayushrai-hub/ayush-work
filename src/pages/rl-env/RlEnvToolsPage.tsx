/**
 * Tools & Frameworks Workspace (`/rl-environment-engineer/tools`).
 *
 * Purpose: searchable, filterable engineering directory covering RL frameworks,
 * simulation engines, agent environments, benchmarking harnesses, LLM post-training,
 * distributed compute, containerization, infrastructure, monitoring, and storage.
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `updateTool`)
 * - `src/App.tsx` route `/rl-environment-engineer/tools`
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  PROFICIENCY_LABELS,
  PROFICIENCY_ORDER,
  RL_ENV_BASE_PATH,
  TOOL_CATEGORY_LABELS,
  type ProficiencyLevel,
  type ToolCategory,
  type ToolPriority,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

const TOOL_CATEGORIES = Object.keys(TOOL_CATEGORY_LABELS) as ToolCategory[];

const PRIORITY_LABELS: Record<ToolPriority, string> = {
  "p0-core": "P0 · Core",
  "p1-high": "P1 · High",
  "p2-medium": "P2 · Medium",
  "p3-exploratory": "P3 · Exploratory",
};

/** Tools and frameworks directory page. */
export default function RlEnvToolsPage() {
  const { state, updateTool } = useRlEnv();
  const [category, setCategory] = useState<ToolCategory | "all">("all");
  const [priority, setPriority] = useState<ToolPriority | "all">("all");
  const [proficiency, setProficiency] = useState<ProficiencyLevel | "all">("all");
  const [query, setQuery] = useState("");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.tools.filter((t) => {
      if (category !== "all" && t.category !== category) return false;
      if (priority !== "all" && t.priority !== priority) return false;
      if (proficiency !== "all" && t.proficiency !== proficiency) return false;
      if (
        q &&
        !`${t.name} ${t.purpose} ${t.whyNeeded} ${t.whatToBuild} ${t.notes}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [state.tools, category, priority, proficiency, query]);

  return (
    <>
      <PageSEO
        title="Tools & Frameworks — RL Environment Engineer"
        description="Curated RL frameworks, simulation engines, agent environments, benchmarking harnesses, LLM post-training tools, and distributed infrastructure."
        path={`${RL_ENV_BASE_PATH}/tools`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Tools & Frameworks" }]} />

        <header className="tint-band tint-band--hero tint-band--slate">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Technology Directory · {state.tools.length} Tracked Tools
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Tools & Frameworks Workspace
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Filter by category, learning priority, or current proficiency. Update your status and
            learning notes inline as you build with each tool.
          </p>
        </header>

        {/* Filters */}
        <section className="mt-6 flex flex-wrap gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Gymnasium, verl, Ray, BrowserGym..."
            aria-label="Search tools"
            className="min-w-[14rem] flex-1 border border-rule bg-paper-elevated px-3 py-2 text-sm text-ink"
          />
          <select
            aria-label="Filter tools by category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ToolCategory | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All Categories</option>
            {TOOL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {TOOL_CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter tools by priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as ToolPriority | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All Priorities</option>
            {(Object.keys(PRIORITY_LABELS) as ToolPriority[]).map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter tools by proficiency"
            value={proficiency}
            onChange={(e) => setProficiency(e.target.value as ProficiencyLevel | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All Statuses</option>
            {PROFICIENCY_ORDER.map((lvl) => (
              <option key={lvl} value={lvl}>
                {PROFICIENCY_LABELS[lvl]}
              </option>
            ))}
          </select>
        </section>

        <p className="mt-4 font-mono text-xs text-ink-muted">
          Showing {filteredTools.length} of {state.tools.length} technologies
        </p>

        {/* Tool Cards */}
        <section className="mt-4 grid gap-4 md:grid-cols-2">
          {filteredTools.map((tool) => (
            <article key={tool.id} className="flex flex-col justify-between border border-rule bg-paper-elevated p-5">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[0.7rem] uppercase text-ink-muted">
                      {TOOL_CATEGORY_LABELS[tool.category]}
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-semibold text-ink">
                      {tool.name}
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <select
                      aria-label={`Priority for ${tool.name}`}
                      value={tool.priority}
                      onChange={(e) =>
                        updateTool(tool.id, { priority: e.target.value as ToolPriority })
                      }
                      className="border border-rule bg-paper px-2 py-1 font-mono text-[0.7rem] text-ink"
                    >
                      {(Object.keys(PRIORITY_LABELS) as ToolPriority[]).map((p) => (
                        <option key={p} value={p}>
                          {PRIORITY_LABELS[p]}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label={`Proficiency for ${tool.name}`}
                      value={tool.proficiency}
                      onChange={(e) =>
                        updateTool(tool.id, { proficiency: e.target.value as ProficiencyLevel })
                      }
                      className="border border-rule bg-paper px-2 py-1 font-mono text-[0.7rem] text-ink"
                    >
                      {PROFICIENCY_ORDER.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {PROFICIENCY_LABELS[lvl]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <p className="mt-2 text-sm text-ink">{tool.purpose}</p>
                <dl className="mt-3 space-y-1.5 text-xs">
                  <div>
                    <dt className="inline font-mono uppercase text-ink-faint">Why needed: </dt>
                    <dd className="inline text-ink-muted">{tool.whyNeeded}</dd>
                  </div>
                  <div>
                    <dt className="inline font-mono uppercase text-ink-faint">What to build: </dt>
                    <dd className="inline text-ink-muted">{tool.whatToBuild}</dd>
                  </div>
                </dl>

                <div className="mt-3">
                  <label className="block font-mono text-[0.7rem] uppercase text-ink-faint">
                    Learning Notes
                    <textarea
                      rows={2}
                      value={tool.notes}
                      onChange={(e) => updateTool(tool.id, { notes: e.target.value })}
                      className="mt-1 w-full border border-rule bg-paper p-2 font-sans text-xs text-ink"
                    />
                  </label>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 font-mono text-xs">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={tool.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    Docs <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  {tool.githubUrl && (
                    <a
                      href={tool.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                    >
                      GitHub <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {tool.relatedProjectSlugs.slice(0, 2).map((slug) => (
                    <Link
                      key={slug}
                      to={`${RL_ENV_BASE_PATH}/projects/${slug}`}
                      className="text-ink-faint hover:text-ink"
                    >
                      #{slug}
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
