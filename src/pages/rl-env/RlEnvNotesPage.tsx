/**
 * Technical Notes & Knowledge Base (`/rl-environment-engineer/notes`).
 *
 * Purpose: searchable personal engineering notebook for technical notes, ADRs, code
 * snippets, debugging logs, research summaries, experiment results, trade-offs, and
 * interview prep—tagged and linked to skills, projects, tools, workflows, and stages.
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `addNote`, `deleteNote`)
 * - `src/App.tsx` route `/rl-environment-engineer/notes`
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  engineeringWorkflows,
  NOTE_KIND_LABELS,
  RL_ENV_BASE_PATH,
  type TechnicalNoteKind,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

const NOTE_KINDS = Object.keys(NOTE_KIND_LABELS) as TechnicalNoteKind[];

/** Technical Notes & Knowledge Base page. */
export default function RlEnvNotesPage() {
  const { state, addNote, deleteNote } = useRlEnv();
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<TechnicalNoteKind | "all">("all");
  const [creating, setCreating] = useState(false);

  // New note form state
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<TechnicalNoteKind>("technical-note");
  const [content, setContent] = useState("");
  const [codeSnippet, setCodeSnippet] = useState("");
  const [tagsRaw, setTagsRaw] = useState("");
  const [stageId, setStageId] = useState(state.activeStageId);
  const [projectSlug, setProjectSlug] = useState(state.currentFocusProjectSlug);
  const [workflowId, setWorkflowId] = useState("");

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.notes.filter((n) => {
      if (kindFilter !== "all" && n.kind !== kindFilter) return false;
      if (
        q &&
        !`${n.title} ${n.content} ${n.tags.join(" ")} ${n.codeSnippet ?? ""}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [state.notes, query, kindFilter]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addNote({
      title: title.trim(),
      kind,
      content: content.trim(),
      codeSnippet: codeSnippet.trim() || undefined,
      tags: tagsRaw
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      skillIds: [],
      projectSlugs: projectSlug ? [projectSlug] : [],
      toolIds: [],
      workflowIds: workflowId ? [workflowId] : [],
      stageIds: stageId ? [stageId] : [],
    });
    setTitle("");
    setContent("");
    setCodeSnippet("");
    setTagsRaw("");
    setCreating(false);
  };

  return (
    <>
      <PageSEO
        title="Technical Notes & Knowledge Base — RL Environment Engineer"
        description="Searchable engineering notebook for ADRs, code snippets, debugging logs, experiment results, trade-offs, and interview preparation."
        path={`${RL_ENV_BASE_PATH}/notes`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Technical Notes" }]} />

        <header className="tint-band tint-band--hero tint-band--slate flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Engineering Knowledge Base · {state.notes.length} Notes
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
              Technical Notes & ADRs
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
              Capture architecture decisions, debugging logs, code snippets, experiment results, and
              interview trade-offs connected directly to stages, projects, and workflows.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreating((v) => !v)}
            className="inline-flex items-center gap-1.5 border border-ink bg-ink px-3.5 py-2 font-mono text-xs text-paper"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {creating ? "Close Editor" : "New Note"}
          </button>
        </header>

        {/* Note Editor */}
        {creating && (
          <form onSubmit={handleCreate} className="mt-6 space-y-3 border border-rule bg-paper-elevated p-5">
            <h2 className="font-display text-lg font-semibold text-ink">Create Technical Note</h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note title (e.g. ADR-002: Warm Docker container pooling)"
                className="border border-rule bg-paper px-3 py-2 text-sm text-ink"
              />
              <select
                aria-label="Note type"
                value={kind}
                onChange={(e) => setKind(e.target.value as TechnicalNoteKind)}
                className="border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink"
              >
                {NOTE_KINDS.map((k) => (
                  <option key={k} value={k}>
                    {NOTE_KIND_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your technical note, decision rationale, debugging trace, or experiment findings..."
              className="w-full border border-rule bg-paper p-3 text-sm text-ink"
            />
            <textarea
              rows={3}
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              placeholder="Optional code snippet..."
              className="w-full border border-rule bg-paper p-3 font-mono text-xs text-ink"
            />
            <div className="grid gap-2.5 sm:grid-cols-4">
              <input
                type="text"
                value={tagsRaw}
                onChange={(e) => setTagsRaw(e.target.value)}
                placeholder="Tags (comma-separated)"
                className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
              />
              <select
                aria-label="Link to stage"
                value={stageId}
                onChange={(e) => setStageId(e.target.value)}
                className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
              >
                <option value="">No stage</option>
                {state.stages.map((s) => (
                  <option key={s.id} value={s.id}>
                    Stage {s.number}
                  </option>
                ))}
              </select>
              <select
                aria-label="Link to project"
                value={projectSlug}
                onChange={(e) => setProjectSlug(e.target.value)}
                className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
              >
                <option value="">No project</option>
                {state.projects.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title}
                  </option>
                ))}
              </select>
              <select
                aria-label="Link to workflow"
                value={workflowId}
                onChange={(e) => setWorkflowId(e.target.value)}
                className="border border-rule bg-paper px-2.5 py-2 font-mono text-xs text-ink"
              >
                <option value="">No workflow</option>
                {engineeringWorkflows.map((wf) => (
                  <option key={wf.id} value={wf.id}>
                    {wf.code}: {wf.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCreating(false)}
                className="border border-rule px-3 py-1.5 font-mono text-xs text-ink-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="border border-ink bg-ink px-4 py-1.5 font-mono text-xs text-paper"
              >
                Save Note
              </button>
            </div>
          </form>
        )}

        {/* Search & Kind Filter */}
        <section className="mt-6 flex flex-wrap gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, code snippets, or tags..."
            aria-label="Search technical notes"
            className="min-w-[14rem] flex-1 border border-rule bg-paper-elevated px-3 py-2 text-sm text-ink"
          />
          <select
            aria-label="Filter notes by type"
            value={kindFilter}
            onChange={(e) => setKindFilter(e.target.value as TechnicalNoteKind | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All Note Types</option>
            {NOTE_KINDS.map((k) => (
              <option key={k} value={k}>
                {NOTE_KIND_LABELS[k]}
              </option>
            ))}
          </select>
        </section>

        {/* Notes Feed */}
        <section className="mt-6 space-y-4" aria-label="Technical notes list">
          {filteredNotes.map((note) => (
            <article key={note.id} className="border border-rule bg-paper-elevated p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] text-ink-muted">
                    <span className="border border-rule bg-paper px-2 py-0.5 uppercase text-accent">
                      {NOTE_KIND_LABELS[note.kind]}
                    </span>
                    <span>Updated {note.updatedAt}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-ink">{note.title}</h2>
                </div>
                <button
                  type="button"
                  aria-label={`Delete note ${note.title}`}
                  onClick={() => deleteNote(note.id)}
                  className="p-1.5 text-ink-faint hover:text-ink"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink">
                {note.content}
              </div>

              {note.codeSnippet && (
                <pre className="mt-3 overflow-x-auto border border-rule bg-paper p-3 font-mono text-xs text-ink">
                  <code>{note.codeSnippet}</code>
                </pre>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-rule pt-3 font-mono text-[0.7rem]">
                {note.tags.map((tag) => (
                  <span key={tag} className="border border-rule bg-paper px-2 py-0.5 text-ink-muted">
                    #{tag}
                  </span>
                ))}
                {note.projectSlugs.map((slug) => (
                  <Link
                    key={slug}
                    to={`${RL_ENV_BASE_PATH}/projects/${slug}`}
                    className="text-accent hover:underline"
                  >
                    project:{slug}
                  </Link>
                ))}
                {note.stageIds.map((st) => (
                  <Link
                    key={st}
                    to={`${RL_ENV_BASE_PATH}/stages`}
                    className="text-ink-muted hover:text-ink"
                  >
                    {st}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
