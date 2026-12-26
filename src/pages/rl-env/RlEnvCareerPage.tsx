/**
 * Company & Career Readiness Workspace (`/rl-environment-engineer/career`).
 *
 * Purpose: organize target companies across 6 sectors, compute an evidence-backed
 * Role-Readiness Matrix across all 9 RL Environment & Post-Training role titles
 * (never marking job-ready from self-reports alone), and track job applications.
 *
 * Connects to:
 * - `src/content/rl-env/career.ts` (`targetCompanies`, `targetRoles`)
 * - `src/contexts/RlEnvContext.tsx` (`useRlEnv`, `addApplication`, `updateApplication`, `deleteApplication`)
 * - `src/App.tsx` route `/rl-environment-engineer/career`
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import RlEnvBreadcrumbs from "../../components/rl-env/RlEnvBreadcrumbs";
import {
  COMPANY_CATEGORY_LABELS,
  RL_ENV_BASE_PATH,
  targetCompanies,
  targetRoles,
  type ApplicationStatus,
  type CompanyCategory,
} from "../../content/rl-env";
import { useRlEnv } from "../../contexts/RlEnvContext";

const COMPANY_CATEGORIES = Object.keys(COMPANY_CATEGORY_LABELS) as CompanyCategory[];

const APPLICATION_STATUSES: readonly ApplicationStatus[] = [
  "researching",
  "ready-to-apply",
  "applied",
  "screen",
  "technical",
  "onsite",
  "offer",
  "rejected",
  "withdrawn",
];

/** Career Readiness & Application Tracker page. */
export default function RlEnvCareerPage() {
  const { state, addApplication, updateApplication, deleteApplication } = useRlEnv();
  const [companyFilter, setCompanyFilter] = useState<CompanyCategory | "all">("all");
  const [selectedRoleId, setSelectedRoleId] = useState<string>(targetRoles[0]?.id ?? "rl-environment-engineer");

  // Job application form state
  const [company, setCompany] = useState("");
  const [roleTitle, setRoleTitle] = useState("RL Environment Engineer");
  const [postingUrl, setPostingUrl] = useState("");
  const [appNotes, setAppNotes] = useState("");
  const [nextStep, setNextStep] = useState("");

  const skillMap = useMemo(() => new Map(state.skills.map((s) => [s.id, s])), [state.skills]);
  const projectMap = useMemo(() => new Map(state.projects.map((p) => [p.slug, p])), [state.projects]);

  /** Compute strict evidence-backed readiness for a role (50% skills w/ evidence, 50% shipped projects). */
  const computeRoleReadiness = (role: (typeof targetRoles)[number]) => {
    const reqSkills = role.requiredSkillIds
      .map((id) => skillMap.get(id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
    const evidencedSkills = reqSkills.filter((s) => s.evidence.length > 0);
    const missingSkills = reqSkills.filter((s) => s.evidence.length === 0);

    const relProjects = role.relevantProjectSlugs
      .map((slug) => projectMap.get(slug))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
    const shippedProjects = relProjects.filter(
      (p) => !p.isExistingPortfolioWork && (p.status === "completed" || p.status === "published"),
    );

    const skillScore = reqSkills.length > 0 ? (evidencedSkills.length / reqSkills.length) * 50 : 0;
    const projectTarget = Math.min(3, Math.max(1, relProjects.filter((p) => !p.isExistingPortfolioWork).length));
    const projectScore = Math.min(1, shippedProjects.length / projectTarget) * 50;
    const readinessPct = Math.round(skillScore + projectScore);

    return {
      readinessPct,
      reqSkills,
      evidencedSkills,
      missingSkills,
      relProjects,
      shippedProjects,
    };
  };

  const selectedRole = targetRoles.find((r) => r.id === selectedRoleId) ?? targetRoles[0];
  const selectedRoleStats = selectedRole ? computeRoleReadiness(selectedRole) : null;

  const filteredCompanies = useMemo(
    () =>
      companyFilter === "all"
        ? targetCompanies
        : targetCompanies.filter((c) => c.category === companyFilter),
    [companyFilter],
  );

  const handleAddApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !roleTitle.trim()) return;
    addApplication({
      company: company.trim(),
      roleTitle: roleTitle.trim(),
      postingUrl: postingUrl.trim() || undefined,
      status: "researching",
      evidenceSubmitted: [],
      notes: appNotes.trim(),
      nextStep: nextStep.trim() || "Verify role evidence gaps before applying",
    });
    setCompany("");
    setPostingUrl("");
    setAppNotes("");
    setNextStep("");
  };

  return (
    <>
      <PageSEO
        title="Career Readiness & Companies — RL Environment Engineer"
        description="Evidence-backed Role-Readiness Matrix across 9 RL/Agent/Evaluation roles, curated target companies across 6 sectors, and job application tracker."
        path={`${RL_ENV_BASE_PATH}/career`}
      />

      <div className="site-shell page-section">
        <RlEnvBreadcrumbs items={[{ label: "Career Readiness" }]} />

        <header className="tint-band tint-band--hero tint-band--rose">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            Evidence-First Career Preparation · 9 Target Roles · 6 Company Sectors
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Company & Career Readiness
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Readiness is computed strictly from demonstrated engineering evidence (skills with
            attached repos/artifacts + completed/published RL projects)—never from self-reported
            proficiency or courses alone.
          </p>
        </header>

        {/* Role-Readiness Matrix */}
        <section aria-label="Role readiness matrix" className="mt-6">
          <h2 className="font-display text-xl font-semibold text-ink">Role-Readiness Matrix</h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {targetRoles.map((role) => {
              const stats = computeRoleReadiness(role);
              const selected = role.id === selectedRole?.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRoleId(role.id)}
                  aria-pressed={selected}
                  className={`border p-4 text-left transition-colors ${
                    selected
                      ? "border-ink bg-paper-elevated"
                      : "border-rule bg-paper hover:border-ink-muted"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-ink">
                      {role.title}
                    </span>
                    <span className="font-mono text-xs font-semibold text-accent">
                      {stats.readinessPct}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full bg-rule/50">
                    <div
                      className="h-1.5 bg-accent"
                      style={{ width: `${stats.readinessPct}%` }}
                    />
                  </div>
                  <p className="mt-2 font-mono text-[0.68rem] text-ink-faint">
                    {stats.evidencedSkills.length}/{stats.reqSkills.length} skills evidenced ·{" "}
                    {stats.shippedProjects.length} new RL projects shipped
                  </p>
                </button>
              );
            })}
          </div>

          {selectedRole && selectedRoleStats && (
            <div className="mt-5 border border-rule bg-paper-elevated p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {selectedRole.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{selectedRole.summary}</p>
                </div>
                <span className="border border-rule bg-paper px-3 py-1.5 font-mono text-xs text-accent">
                  Evidence Readiness: {selectedRoleStats.readinessPct}%
                </span>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <p className="font-mono text-xs uppercase text-ink-muted">
                    Missing Competencies (No Evidence Attached Yet)
                  </p>
                  {selectedRoleStats.missingSkills.length === 0 ? (
                    <p className="mt-2 text-sm text-accent">
                      All required skills have attached evidence.
                    </p>
                  ) : (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {selectedRoleStats.missingSkills.map((sk) => (
                        <li key={sk.id}>
                          <Link
                            to={`${RL_ENV_BASE_PATH}/skills`}
                            className="inline-block border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink hover:border-ink"
                          >
                            {sk.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <p className="font-mono text-xs uppercase text-ink-muted">
                    Relevant Projects to Ship
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {selectedRoleStats.relProjects.map((p) => (
                      <li key={p.slug} className="flex items-center justify-between gap-2">
                        <Link
                          to={`${RL_ENV_BASE_PATH}/projects/${p.slug}`}
                          className="text-ink hover:underline"
                        >
                          {p.title}
                        </Link>
                        <span className="font-mono text-xs text-ink-muted">{p.status}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase text-ink-muted">
                    Technical Interview Topics
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink">
                    {selectedRole.interviewTopics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase text-ink-muted">
                    Evidence Required to Be Credible
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink-muted">
                    {selectedRole.evidenceRequired.map((ev) => (
                      <li key={ev}>{ev}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Target Companies */}
        <section aria-label="Target companies" className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-ink">Target Companies</h2>
            <select
              aria-label="Filter companies by sector"
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value as CompanyCategory | "all")}
              className="border border-rule bg-paper-elevated px-3 py-1.5 font-mono text-xs text-ink"
            >
              <option value="all">All 6 Sectors ({targetCompanies.length})</option>
              {COMPANY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {COMPANY_CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCompanies.map((c) => (
              <article key={c.id} className="flex flex-col justify-between border border-rule bg-paper-elevated p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.68rem] uppercase text-accent">
                      {COMPANY_CATEGORY_LABELS[c.category]}
                    </span>
                    <a
                      href={c.careersUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted hover:text-ink"
                    >
                      Careers <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-ink">{c.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{c.focus}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1 border-t border-rule pt-2.5">
                  {c.environmentStack.map((st) => (
                    <span key={st} className="border border-rule bg-paper px-1.5 py-0.5 font-mono text-[0.65rem] text-ink-muted">
                      {st}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Job Application Tracker */}
        <section aria-label="Job application tracker" className="mt-10 border border-rule bg-paper-elevated p-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            Job Application Tracker ({state.applications.length})
          </h2>
          <form onSubmit={handleAddApp} className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company name"
              className="border border-rule bg-paper px-3 py-2 text-xs text-ink"
            />
            <input
              type="text"
              required
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="Role title"
              className="border border-rule bg-paper px-3 py-2 text-xs text-ink"
            />
            <input
              type="url"
              value={postingUrl}
              onChange={(e) => setPostingUrl(e.target.value)}
              placeholder="Actual job posting URL"
              className="border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink"
            />
            <input
              type="text"
              value={nextStep}
              onChange={(e) => setNextStep(e.target.value)}
              placeholder="Next step"
              className="border border-rule bg-paper px-3 py-2 text-xs text-ink"
            />
            <input
              type="text"
              value={appNotes}
              onChange={(e) => setAppNotes(e.target.value)}
              placeholder="Notes / evidence tailored for this posting..."
              className="sm:col-span-2 lg:col-span-3 border border-rule bg-paper px-3 py-2 text-xs text-ink"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 border border-ink bg-ink px-3 py-2 font-mono text-xs text-paper"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Track Role
            </button>
          </form>

          {state.applications.length === 0 ? (
            <p className="mt-4 text-xs text-ink-faint">
              No applications tracked yet. Add real job postings as you prepare evidence for target roles.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {state.applications.map((app) => (
                <li key={app.id} className="border border-rule bg-paper p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold text-sm text-ink">{app.company}</span>
                      <span className="mx-2 text-ink-faint">·</span>
                      <span className="text-sm text-ink-muted">{app.roleTitle}</span>
                      {app.postingUrl && (
                        <a
                          href={app.postingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-2 inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                        >
                          Posting <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Application status for ${app.company}`}
                        value={app.status}
                        onChange={(e) =>
                          updateApplication(app.id, {
                            status: e.target.value as ApplicationStatus,
                          })
                        }
                        className="border border-rule bg-paper-elevated px-2 py-1 font-mono text-xs text-ink"
                      >
                        {APPLICATION_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        aria-label={`Delete application for ${app.company}`}
                        onClick={() => deleteApplication(app.id)}
                        className="p-1 text-ink-faint hover:text-ink"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  {app.notes && <p className="mt-1.5 text-xs text-ink-muted">{app.notes}</p>}
                  <p className="mt-1 font-mono text-[0.7rem] text-ink-faint">
                    Next step: {app.nextStep}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
