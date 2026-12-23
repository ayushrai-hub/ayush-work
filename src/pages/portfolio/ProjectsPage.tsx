/**
 * `/projects`: bounded projects using the universal ML-style showcase.
 *
 * Keeps domain/kind filters; active results render as UniversalProjectShowcase
 * cards (pastel frames, media, Explore system workflow).
 *
 * Connects to:
 * - App.tsx `projects`; fromProject; UniversalProjectShowcase
 */
import { useMemo, useState } from "react";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import UniversalProjectShowcase from "../../components/domain/UniversalProjectShowcase";
import {
  activeProjects,
  archivedProjects,
  projectsByCategory,
  type ProjectCategory,
  type WorkType,
} from "../../content";
import { fromProject } from "../../content/core/universalProject";

/** Selected project category, or "all". */
type DomainFilter = ProjectCategory | "all";
/** Selected work type, or "all". */
type KindFilter = WorkType | "all";

const DOMAIN_FILTERS: Array<{ label: string; value: DomainFilter }> = [
  { label: "All domains", value: "all" },
  { label: "Data & revenue systems", value: "data" },
  { label: "Tooling", value: "tooling" },
  { label: "Education", value: "education" },
  { label: "Studio", value: "studio" },
  { label: "Client", value: "client" },
  { label: "Web", value: "web" },
  { label: "Personal", value: "personal" },
];

const KIND_FILTERS: Array<{ label: string; value: KindFilter }> = [
  { label: "All kinds", value: "all" },
  { label: "Open source", value: "open-source" },
  { label: "Project", value: "project" },
  { label: "Client", value: "client" },
  { label: "Experiment", value: "experiment" },
];

/** Projects index with universal showcase cards. */
export default function ProjectsPage() {
  const [domain, setDomain] = useState<DomainFilter>("all");
  const [kind, setKind] = useState<KindFilter>("all");

  const filtered = useMemo(() => {
    return activeProjects.filter((p) => {
      const domainOk = domain === "all" || p.category === domain;
      const kindOk = kind === "all" || p.type === kind;
      return domainOk && kindOk;
    });
  }, [domain, kind]);

  const groups = useMemo(() => projectsByCategory(filtered), [filtered]);
  const archivedCards = archivedProjects.map((project, index) =>
    fromProject(project, index),
  );

  return (
    <>
      <PageSEO
        title="Projects"
        description="Bounded projects and experiments, categorized by domain and kind."
        path="/projects"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Projects"
          title="Bounded work"
          dek="Grouped by domain. Filter by kind when you want a narrower cut. Each card uses the site-wide Products & Projects presentation with Explore system workflow when registered."
        />

        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter by domain">
          {DOMAIN_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setDomain(f.value)}
              aria-pressed={domain === f.value}
              className={`btn ${domain === f.value ? "btn-active" : ""}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by kind">
          {KIND_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setKind(f.value)}
              aria-pressed={kind === f.value}
              className={`btn ${kind === f.value ? "btn-active" : ""}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {groups.map((group) => {
            const cards = group.items.map((project, index) => fromProject(project, index));
            return (
              <section key={group.category} aria-labelledby={`project-cat-${group.category}`}>
                <h2
                  id={`project-cat-${group.category}`}
                  className="label mb-3 border-b border-rule pb-2"
                >
                  {group.label}
                </h2>
                <UniversalProjectShowcase projects={cards} className="space-y-12" />
              </section>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="py-8 text-ink-faint">No projects in this filter.</p>
        ) : null}

        {archivedCards.length > 0 ? (
          <details className="mt-12">
            <summary className="label cursor-pointer text-ink-muted">
              Archived ({archivedCards.length})
            </summary>
            <UniversalProjectShowcase
              projects={archivedCards}
              className="mt-6 space-y-12"
            />
          </details>
        ) : null}

        <ContactCta prompt="If a revenue-data pipeline, agentic workflow, or project matches what you are building, open the resume or schedule a call." />
      </div>
    </>
  );
}
