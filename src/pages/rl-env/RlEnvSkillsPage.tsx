/**
 * Skills Command Center & Interactive Dependency Graph (`/rl-environment-engineer/skills`).
 *
 * Purpose: manage all 10 RL Environment Engineering skill categories with manual proficiency
 * updates, target levels, evidence attachments (GitHub repos, projects, notes), and an
 * interactive skill dependency graph showing prerequisites and unlocked competencies.
 *
 * Connects to:
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `updateSkill`, `addSkillEvidence`, `removeSkillEvidence`)
 * - `src/App.tsx` route `/rl-environment-engineer/skills`
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, GitBranch, Plus, Trash2 } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  PROFICIENCY_LABELS,
  PROFICIENCY_ORDER,
  RL_ENV_BASE_PATH,
  SKILL_CATEGORY_LABELS,
  type ProficiencyLevel,
  type RlSkill,
  type SkillCategory,
  type SkillEvidence,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

const CATEGORY_KEYS = Object.keys(SKILL_CATEGORY_LABELS) as SkillCategory[];

/** Skills Command Center page. */
export default function RlEnvSkillsPage() {
  const { state, updateSkill, addSkillEvidence, removeSkillEvidence } = useRlEnv();
  const [categoryFilter, setCategoryFilter] = useState<SkillCategory | "all">("all");
  const [proficiencyFilter, setProficiencyFilter] = useState<ProficiencyLevel | "all">("all");
  const [query, setQuery] = useState("");
  const [graphFocusId, setGraphFocusId] = useState<string>("rlvr");

  // Evidence composer state
  const [evidenceSkillId, setEvidenceSkillId] = useState<string | null>(null);
  const [evLabel, setEvLabel] = useState("");
  const [evUrl, setEvUrl] = useState("");
  const [evKind, setEvKind] = useState<SkillEvidence["kind"]>("repo");
  const [evNote, setEvNote] = useState("");

  const skillMap = useMemo(
    () => new Map(state.skills.map((s) => [s.id, s])),
    [state.skills],
  );

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.skills.filter((s) => {
      if (categoryFilter !== "all" && s.category !== categoryFilter) return false;
      if (proficiencyFilter !== "all" && s.currentProficiency !== proficiencyFilter) return false;
      if (q && !`${s.name} ${s.nextAction} ${s.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.skills, categoryFilter, proficiencyFilter, query]);

  const focusedSkill = skillMap.get(graphFocusId) ?? state.skills[0];
  const directPrereqs = useMemo(
    () =>
      (focusedSkill?.dependencies ?? [])
        .map((id) => skillMap.get(id))
        .filter((s): s is RlSkill => Boolean(s)),
    [focusedSkill, skillMap],
  );
  const unlockedSkills = useMemo(
    () =>
      focusedSkill
        ? state.skills.filter((s) => s.dependencies.includes(focusedSkill.id))
        : [],
    [focusedSkill, state.skills],
  );

  const handleAddEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evidenceSkillId || !evLabel.trim()) return;
    addSkillEvidence(evidenceSkillId, {
      label: evLabel.trim(),
      url: evUrl.trim() || undefined,
      kind: evKind,
      note: evNote.trim(),
    });
    setEvLabel("");
    setEvUrl("");
    setEvNote("");
    setEvidenceSkillId(null);
  };

  return (
    <>
      <PageSEO
        title="Skills Command Center — RL Environment Engineer"
        description="Track proficiency, prerequisites, and attached engineering evidence across 10 RL Environment Engineering skill categories."
        path={`${RL_ENV_BASE_PATH}/skills`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Skills Command Center" }]} />

        <header className="tint-band tint-band--hero tint-band--violet">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            10 Categories · Manual Proficiency & Evidence Tracking
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Skills Command Center
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Skills are never auto-completed. Update proficiency manually and attach GitHub
            repositories, project links, benchmarks, or notes as verifiable proof.
          </p>
        </header>

        {/* Interactive Skill Dependency Graph */}
        <section
          aria-label="Skill dependency graph"
          className="mt-6 border border-rule bg-paper-elevated p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="inline-flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <GitBranch className="h-4 w-4 text-accent" aria-hidden="true" />
                Skill Dependency Graph
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Inspect what must be mastered before progressing on any skill, and what it unlocks.
              </p>
            </div>
            <select
              aria-label="Inspect skill dependencies"
              value={focusedSkill?.id ?? ""}
              onChange={(e) => setGraphFocusId(e.target.value)}
              className="border border-rule bg-paper px-3 py-1.5 font-mono text-xs text-ink"
            >
              {state.skills.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({PROFICIENCY_LABELS[s.currentProficiency]})
                </option>
              ))}
            </select>
          </div>

          {focusedSkill && (
            <div className="mt-4 grid items-stretch gap-4 md:grid-cols-3">
              {/* Prerequisites Column */}
              <div className="border border-rule bg-paper p-4">
                <p className="font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted">
                  1. Prerequisites ({directPrereqs.length})
                </p>
                {directPrereqs.length === 0 ? (
                  <p className="mt-2 text-xs text-ink-faint">Root skill — no prerequisite skills.</p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {directPrereqs.map((pre) => (
                      <li key={pre.id}>
                        <button
                          type="button"
                          onClick={() => setGraphFocusId(pre.id)}
                          className="flex w-full items-center justify-between border border-rule bg-paper-elevated px-2.5 py-1.5 text-left text-xs hover:border-ink"
                        >
                          <span className="font-medium text-ink">{pre.name}</span>
                          <span className="font-mono text-[0.68rem] text-ink-muted">
                            {PROFICIENCY_LABELS[pre.currentProficiency]}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Selected Skill Node */}
              <div className="border-2 border-accent bg-paper-elevated p-4">
                <p className="font-mono text-[0.7rem] uppercase tracking-wider text-accent">
                  2. Selected Skill
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-ink">
                  {focusedSkill.name}
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  {PROFICIENCY_LABELS[focusedSkill.currentProficiency]} → Target:{" "}
                  {PROFICIENCY_LABELS[focusedSkill.targetProficiency]}
                </p>
                <p className="mt-2 text-xs text-ink-muted">{focusedSkill.nextAction}</p>
                <p className="mt-2 font-mono text-[0.7rem] text-ink-faint">
                  Evidence attached: {focusedSkill.evidence.length}
                </p>
              </div>

              {/* Downstream Unlocks */}
              <div className="border border-rule bg-paper p-4">
                <p className="font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted">
                  3. Unlocks Downstream ({unlockedSkills.length})
                </p>
                {unlockedSkills.length === 0 ? (
                  <p className="mt-2 text-xs text-ink-faint">Leaf specialization skill.</p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {unlockedSkills.map((next) => (
                      <li key={next.id}>
                        <button
                          type="button"
                          onClick={() => setGraphFocusId(next.id)}
                          className="flex w-full items-center justify-between border border-rule bg-paper-elevated px-2.5 py-1.5 text-left text-xs hover:border-ink"
                        >
                          <span className="font-medium text-ink">{next.name}</span>
                          <span className="font-mono text-[0.68rem] text-ink-muted">
                            {PROFICIENCY_LABELS[next.currentProficiency]}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Filters */}
        <section className="mt-6 flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills or next actions..."
            aria-label="Search skills"
            className="min-w-[14rem] flex-1 border border-rule bg-paper-elevated px-3 py-2 text-sm text-ink"
          />
          <select
            aria-label="Filter by skill category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as SkillCategory | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All 10 Categories</option>
            {CATEGORY_KEYS.map((cat) => (
              <option key={cat} value={cat}>
                {SKILL_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by current proficiency"
            value={proficiencyFilter}
            onChange={(e) => setProficiencyFilter(e.target.value as ProficiencyLevel | "all")}
            className="border border-rule bg-paper-elevated px-3 py-2 font-mono text-xs text-ink"
          >
            <option value="all">All Proficiency Levels</option>
            {PROFICIENCY_ORDER.map((lvl) => (
              <option key={lvl} value={lvl}>
                {PROFICIENCY_LABELS[lvl]}
              </option>
            ))}
          </select>
        </section>

        {/* Skills Matrix */}
        <section className="mt-6 space-y-4" aria-label="Skills matrix">
          {filteredSkills.map((skill) => (
            <article key={skill.id} className="border border-rule bg-paper-elevated p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] text-ink-muted">
                    <span className="uppercase">{SKILL_CATEGORY_LABELS[skill.category]}</span>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={() => setGraphFocusId(skill.id)}
                      className="text-accent hover:underline"
                    >
                      Inspect in graph
                    </button>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                    {skill.name}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                    Current:
                    <select
                      aria-label={`Current proficiency for ${skill.name}`}
                      value={skill.currentProficiency}
                      onChange={(e) =>
                        updateSkill(skill.id, {
                          currentProficiency: e.target.value as ProficiencyLevel,
                        })
                      }
                      className="border border-rule bg-paper px-2 py-1 font-mono text-xs text-ink"
                    >
                      {PROFICIENCY_ORDER.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {PROFICIENCY_LABELS[lvl]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                    Target:
                    <select
                      aria-label={`Target proficiency for ${skill.name}`}
                      value={skill.targetProficiency}
                      onChange={(e) =>
                        updateSkill(skill.id, {
                          targetProficiency: e.target.value as ProficiencyLevel,
                        })
                      }
                      className="border border-rule bg-paper px-2 py-1 font-mono text-xs text-ink"
                    >
                      {PROFICIENCY_ORDER.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {PROFICIENCY_LABELS[lvl]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <div className="mt-3 grid gap-3 text-xs md:grid-cols-3">
                <div>
                  <span className="font-mono uppercase text-ink-faint">Next Action</span>
                  <p className="mt-1 text-sm text-ink">{skill.nextAction}</p>
                </div>
                <div>
                  <span className="font-mono uppercase text-ink-faint">Dependencies</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {skill.dependencies.length === 0 ? (
                      <span className="text-ink-faint">None</span>
                    ) : (
                      skill.dependencies.map((depId) => (
                        <button
                          key={depId}
                          type="button"
                          onClick={() => setGraphFocusId(depId)}
                          className="border border-rule bg-paper px-1.5 py-0.5 font-mono text-[0.7rem] text-ink-muted hover:border-ink"
                        >
                          {skillMap.get(depId)?.name ?? depId}
                        </button>
                      ))
                    )}
                  </div>
                </div>
                <div>
                  <span className="font-mono uppercase text-ink-faint">Related Projects</span>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {skill.relatedProjectSlugs.map((slug) => (
                      <Link
                        key={slug}
                        to={`${RL_ENV_BASE_PATH}/projects/${slug}`}
                        className="font-mono text-[0.7rem] text-accent hover:underline"
                      >
                        {slug}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Evidence of Proficiency */}
              <div className="mt-4 border-t border-rule pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase text-ink-muted">
                    Evidence of Proficiency ({skill.evidence.length})
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEvidenceSkillId(evidenceSkillId === skill.id ? null : skill.id)
                    }
                    className="inline-flex items-center gap-1 border border-rule bg-paper px-2 py-1 font-mono text-xs text-ink hover:border-ink"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Attach Evidence
                  </button>
                </div>

                {skill.evidence.length > 0 && (
                  <ul className="mt-2 space-y-1.5">
                    {skill.evidence.map((ev) => (
                      <li
                        key={ev.id}
                        className="flex items-start justify-between gap-3 border border-rule bg-paper p-2.5 text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="border border-rule px-1.5 py-0.5 font-mono text-[0.65rem] uppercase text-ink-muted">
                              {ev.kind}
                            </span>
                            {ev.url ? (
                              ev.url.startsWith("/") ? (
                                <Link to={ev.url} className="font-medium text-ink hover:underline">
                                  {ev.label}
                                </Link>
                              ) : (
                                <a
                                  href={ev.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-ink hover:underline"
                                >
                                  {ev.label}
                                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                </a>
                              )
                            ) : (
                              <span className="font-medium text-ink">{ev.label}</span>
                            )}
                          </div>
                          {ev.note && <p className="mt-1 text-ink-muted">{ev.note}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeSkillEvidence(skill.id, ev.id)}
                          aria-label={`Remove evidence ${ev.label}`}
                          className="p-1 text-ink-faint hover:text-ink"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {evidenceSkillId === skill.id && (
                  <form
                    onSubmit={handleAddEvidence}
                    className="mt-3 grid gap-2 border border-rule bg-paper p-3 sm:grid-cols-2"
                  >
                    <input
                      type="text"
                      required
                      value={evLabel}
                      onChange={(e) => setEvLabel(e.target.value)}
                      placeholder="Evidence title (e.g., PPO repo + 5-seed curves)"
                      className="border border-rule bg-paper-elevated px-2.5 py-1.5 text-xs text-ink"
                    />
                    <input
                      type="text"
                      value={evUrl}
                      onChange={(e) => setEvUrl(e.target.value)}
                      placeholder="GitHub URL or internal path (optional)"
                      className="border border-rule bg-paper-elevated px-2.5 py-1.5 text-xs text-ink"
                    />
                    <select
                      value={evKind}
                      onChange={(e) => setEvKind(e.target.value as SkillEvidence["kind"])}
                      className="border border-rule bg-paper-elevated px-2.5 py-1.5 font-mono text-xs text-ink"
                    >
                      <option value="repo">GitHub Repository</option>
                      <option value="project">Project</option>
                      <option value="benchmark">Benchmark Result</option>
                      <option value="experience">Verified Experience</option>
                      <option value="note">Technical Note</option>
                    </select>
                    <input
                      type="text"
                      value={evNote}
                      onChange={(e) => setEvNote(e.target.value)}
                      placeholder="Implementation note / verification detail"
                      className="border border-rule bg-paper-elevated px-2.5 py-1.5 text-xs text-ink"
                    />
                    <div className="sm:col-span-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEvidenceSkillId(null)}
                        className="border border-rule px-3 py-1 font-mono text-xs text-ink-muted"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="border border-ink bg-ink px-3 py-1 font-mono text-xs text-paper"
                      >
                        Save Evidence
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </article>
          ))}
        </section>
      </div>
    </>
  );
}
