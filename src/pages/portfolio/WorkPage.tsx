/**
 * `/work`: index of all case studies with a type filter.
 *
 * Keeps the selected `WorkType` (or "all") in component state; it is not reflected in the URL.
 * Items render as tinted `ProjectDescriptionCard` surfaces (same language as Products /
 * Explore Projects) so summaries stay readable on the dotted canvas.
 *
 * Connects to:
 * - Routed in src/App.tsx as `work`; prerendered via STATIC_PAGES in src/lib/publicRoutes.ts.
 *   Cards link to WorkDetailPage at `/work/:slug`.
 * - Content from src/content (`work`, `pageUpdatedAt("work")`, type `WorkType`); components
 *   PageSEO, PageHeader, ProjectDescriptionCard, MediaGallery.
 * - Markdown twin `/work.md` built in `buildPages()` in src/lib/agent/markdown.ts.
 */
import { useMemo, useState } from "react";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PageHeader from "../../components/editorial/PageHeader";
import MediaGallery from "../../components/editorial/MediaGallery";
import LoomWalkthrough from "../../components/editorial/LoomWalkthrough";
import ProjectDescriptionCard, {
  archiveCardFromWork,
} from "../../components/editorial/ProjectDescriptionCard";
import { getRecordVisuals, work, pageUpdatedAt, type WorkType } from "../../content";

/** Type filter buttons, one per `WorkType` plus "all". */
const FILTERS: Array<{ label: string; value: WorkType | "all" }> = [
  { label: "All", value: "all" },
  { label: "Product", value: "product" },
  { label: "Project", value: "project" },
  { label: "Client", value: "client" },
  { label: "Experiment", value: "experiment" },
  { label: "Open source", value: "open-source" },
];

/** Work index component. Lazy-loaded by the `work` route in src/App.tsx. */
export default function WorkPage() {
  const [filter, setFilter] = useState<WorkType | "all">("all");
  const rrVisuals = getRecordVisuals("revenueroles");
  const jobVisuals = getRecordVisuals("job-intelligence-pipeline");
  const rieVisuals = getRecordVisuals("revenue-intelligence-engine");

  const items = useMemo(() => {
    if (filter === "all") return work;
    return work.filter((w) => w.type === filter);
  }, [filter]);

  return (
    <>
      <PageSEO
        title="Work"
        description="Ayush Rai work index: AI product, GTM system, and software case studies, including the Job Intelligence pipeline, RevenueRoles, GTM-Strato, Revenue Intelligence Engine, The Open Framework, MedVoice, AGENYRA, and client sites."
        path="/work"
      />
      <div className="site-shell page-section">
        <PageHeader
          label="Work"
          title="Index"
          dek="Case studies and shipped systems across revenue infrastructure, AI products, and client deliveries."
          updated={pageUpdatedAt("work")}
        />

        <section className="mb-10 grid gap-8 lg:grid-cols-2" aria-label="Recorded walkthroughs">
          <LoomWalkthrough loomId="job-intelligence-pipeline" className="mb-0" />
          <LoomWalkthrough loomId="revenueroles-pipeline" className="mb-0" />
        </section>

        {(jobVisuals || rrVisuals || rieVisuals) && (
          <section className="mb-12 grid gap-6 lg:grid-cols-2" aria-label="Featured system screens">
            {jobVisuals && jobVisuals.gallery.some((item) => item.src) && (
              <MediaGallery
                items={jobVisuals.gallery.filter((item) => item.src)}
                heading="Job intelligence pipeline · working sheet"
                ariaLabel="Job intelligence pipeline visual gallery"
              />
            )}
            {rrVisuals && rrVisuals.gallery.some((item) => item.src) && (
              <MediaGallery
                items={rrVisuals.gallery.filter((item) => item.src)}
                heading="RevenueRoles · job discovery & work-based taxonomy"
                ariaLabel="RevenueRoles visual gallery"
              />
            )}
            {rieVisuals && rieVisuals.gallery.some((item) => item.src) && (
              <MediaGallery
                items={rieVisuals.gallery.filter((item) => item.src)}
                heading="Revenue Intelligence Engine · 6-stage GTM pipeline"
                ariaLabel="Revenue Intelligence Engine visual gallery"
              />
            )}
          </section>
        )}

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by type"
        >
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={`btn ${filter === f.value ? "btn-active" : ""}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="grid list-none grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {items.map((item) => (
            <li key={item.slug} className="min-w-0">
              <ProjectDescriptionCard card={archiveCardFromWork(item)} />
            </li>
          ))}
        </ul>
        {items.length === 0 && (
          <p className="py-8 text-ink-faint">No work in this filter.</p>
        )}

        <ContactCta prompt="If a case study matches a role or project you are filling, open the resume or book a short call." />
      </div>
    </>
  );
}
