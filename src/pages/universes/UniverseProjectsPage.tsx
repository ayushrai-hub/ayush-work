/**
 * Canonical Research Notes, Projects & Deep Dives page for a Knowledge Universe (`/pov/:slug/projects`).
 *
 * Mirrors `DomainProjectsPage` for the 13 `/pov/*` universes: displays Ayush's portrait in the
 * header, expandable Research & Notes, Projects & Experiments, and Deep Dives, with honest
 * empty-state placeholders where entries are forthcoming.
 *
 * Connects to:
 * - `src/App.tsx` under `KnowledgeUniverseLayout`
 * - `src/content/knowledgeUniverses.ts`
 */
import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHeader from "../../components/editorial/PageHeader";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import SectionHeading from "../../components/editorial/SectionHeading";
import ContactCta from "../../components/site/ContactCta";
import PageSEO from "../../components/site/PageSEO";
import { person } from "../../content";
import {
  EPISTEMIC_LABELS,
  getKnowledgeUniverse,
  type UniverseTone,
} from "../../content/universes/knowledgeUniverses";
import type { ReadingSurfaceVariant } from "../../components/editorial/ReadingSurface";

const UNIVERSE_HEADER_TONE: Record<UniverseTone, ReadingSurfaceVariant> = {
  discovery: "blue",
  intel: "violet",
  agents: "green",
  outbound: "warm",
  business: "amber",
  measure: "rose",
  slate: "slate",
};

/** Extract universe slug from `/pov/<slug>/projects`. */
function slugFromPath(pathname: string): string {
  return pathname.match(/^\/pov\/([^/]+)/)?.[1] ?? "";
}

/** Knowledge Universe Notes, Projects & Deep Dives page. */
export default function UniverseProjectsPage() {
  const { pathname } = useLocation();
  const universe = getKnowledgeUniverse(slugFromPath(pathname));
  const [expandedNote, setExpandedNote] = useState<string | null>(null);

  if (!universe) {
    return <Navigate to="/pow" replace />;
  }

  return (
    <>
      <PageSEO
        title={`Notes & projects · ${universe.title}`}
        description={`Research notes, projects, experiments, and deep dives in ${universe.title}.`}
        path={`${universe.path}/projects`}
      />
      <article className="site-shell page-section">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-12">
          <div className="min-w-0">
            <PageHeader
              label={universe.title}
              title="Notes, Projects & Deep Dives"
              dek={`${universe.researchNotes.length} notes · ${universe.projectsAndExperiments.length} projects & experiments · ${universe.deepDives.length} deep dives.`}
              updated={universe.updatedAt}
              tone={UNIVERSE_HEADER_TONE[universe.tone]}
            />
            <p className="mt-4 text-sm text-ink-muted">
              Universe home:{" "}
              <Link to={universe.path} className="btn-action">
                {universe.short}
              </Link>{" "}
              · Topics &amp; Reading:{" "}
              <Link to={`${universe.path}/topics`} className="btn-action">
                Topics &amp; Reading
              </Link>
            </p>
          </div>
          {person.portrait && (
            <PortraitFrame
              src={person.portrait}
              alt={`${person.name} — ${universe.title}`}
              width={736}
              height={920}
              loading="eager"
              caption={`${person.name} · ${universe.short}`}
              className="order-first w-36 sm:w-44 lg:order-none lg:w-full"
              imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
            />
          )}
        </div>

        <section className="mt-12">
          <SectionHeading number="01" title="Research & notes" />
          {universe.researchNotes.length === 0 ? (
            <div className="border border-dashed border-rule bg-paper-elevated p-6">
              <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                Living notebook — entries forthcoming
              </p>
              <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/85 sm:text-base">
                Research notes and technical observations for {universe.title} will be added here
                as real experiments and reading milestones complete.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {universe.researchNotes.map((note) => {
                const isOpen = expandedNote === note.slug;
                return (
                  <li key={note.slug} className="border border-rule bg-paper-elevated p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                      <span>{note.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{note.readingMinutes} min read</span>
                      <span className="border border-rule bg-paper px-2 py-0.5 text-xs text-ink">
                        {EPISTEMIC_LABELS[note.epistemic]}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                      {note.title}
                    </h3>
                    <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/85">{note.summary}</p>
                    <button
                      type="button"
                      onClick={() => setExpandedNote(isOpen ? null : note.slug)}
                      aria-expanded={isOpen}
                      className="btn-action mt-3 text-sm"
                    >
                      {isOpen ? "Hide note" : "Read note"}
                    </button>
                    {isOpen && (
                      <div className="mt-4 space-y-3 border-t border-rule pt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {note.body.map((p) => (
                          <p key={p.slice(0, 48)} className="max-w-measure">
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="mt-14">
          <SectionHeading number="02" title="Projects & experiments" />
          {universe.projectsAndExperiments.length === 0 ? (
            <div className="border border-dashed border-rule bg-paper-elevated p-6">
              <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                Experiments log — open
              </p>
              <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/85 sm:text-base">
                Practical builds and reproducible experiments for {universe.title} will be linked
                here once built and verified.
              </p>
            </div>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2">
              {universe.projectsAndExperiments.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between border border-rule bg-paper-elevated p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-ink-muted">{item.status}</span>
                      <span className="border border-rule bg-paper px-2 py-0.5 font-mono text-xs text-ink">
                        {EPISTEMIC_LABELS[item.epistemic]}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/85">{item.summary}</p>
                  </div>
                  {item.href && (
                    <div className="mt-4 border-t border-rule pt-3">
                      <Link
                        to={item.href}
                        className="btn-action inline-flex items-center gap-1 text-sm"
                      >
                        Open <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-14">
          <SectionHeading number="03" title="Deep dives" />
          {universe.deepDives.length === 0 ? (
            <div className="border border-dashed border-rule bg-paper-elevated p-6">
              <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
                Long-form breakdowns — upcoming
              </p>
              <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/85 sm:text-base">
                Long-form technical and strategic breakdowns for {universe.title} will be published
                here as research matures.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {universe.deepDives.map((dive) => (
                <li key={dive.slug} className="border border-rule bg-paper-elevated p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-faint">
                    <span>Updated {dive.updatedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dive.readingMinutes} min read</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    {dive.title}
                  </h3>
                  <p className="mt-2 max-w-measure text-sm text-ink-muted">{dive.summary}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                    {dive.takeaways.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {dive.href && (
                    <div className="mt-4">
                      <Link to={dive.href} className="btn-action text-sm">
                        Inspect companion proof of work →
                      </Link>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-16 border-t border-rule pt-12">
          <ContactCta prompt={`Want to compare notes or collaborate on ${universe.title}?`} />
        </section>
      </article>
    </>
  );
}
