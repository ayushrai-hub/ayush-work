/**
 * Canonical About page for a Personal Knowledge Universe (`/pov/:slug/about`).
 *
 * Pairs Ayush's 4:5 portrait with the universe's introduction, epistemic posture,
 * perspective cards, verified experience highlights (when present), and active
 * exploration roadmap. Mirrors `DomainAboutPage` for `/pov/*` universes.
 *
 * Connects to:
 * - `src/App.tsx` under `KnowledgeUniverseLayout`
 * - `src/content/knowledgeUniverses.ts`
 */
import { Link, Navigate, useLocation } from "react-router-dom";
import PageHeader from "../../components/editorial/PageHeader";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import ContactCta from "../../components/site/ContactCta";
import PageSEO from "../../components/site/PageSEO";
import { person } from "../../content";
import {
  EPISTEMIC_LABELS,
  getKnowledgeUniverse,
} from "../../content/universes/knowledgeUniverses";

/** Extract universe slug from `/pov/<slug>/about`. */
function slugFromPath(pathname: string): string {
  return pathname.match(/^\/pov\/([^/]+)/)?.[1] ?? "";
}

/** Knowledge Universe About page. */
export default function UniverseAboutPage() {
  const { pathname } = useLocation();
  const universe = getKnowledgeUniverse(slugFromPath(pathname));

  if (!universe) {
    return <Navigate to="/pow" replace />;
  }

  return (
    <>
      <PageSEO
        title={`About · ${universe.title}`}
        description={universe.tagline}
        path={`${universe.path}/about`}
      />
      <article className="site-shell page-section">
        <PageHeader
          label={`About · Universe ${universe.number}`}
          title={`${person.name} — ${universe.title}`}
          dek={universe.tagline}
          updated={universe.updatedAt}
        />

        <div className="mt-8 grid items-start gap-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-12">
          {person.portrait && (
            <PortraitFrame
              src={person.portrait}
              alt={`${person.name} — ${universe.title}`}
              width={736}
              height={920}
              loading="eager"
              caption={`${person.name} · ${universe.short}`}
              className="w-44 sm:w-56 md:sticky md:top-24 md:w-full"
              imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
            />
          )}

          <div className="min-w-0 space-y-6">
            <div className="border-l-2 border-ink/40 bg-paper-elevated px-4 py-3 text-sm leading-relaxed text-ink/90">
              <span className="font-mono text-xs uppercase tracking-wide text-ink">
                {universe.postureLabel}:{" "}
              </span>
              {universe.honestyNote}
            </div>

            <ReadingSurface variant="neutral" rail flush>
              <div className="max-w-measure space-y-4 text-base leading-relaxed text-ink">
                {universe.introduction.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </div>
            </ReadingSurface>

            <p className="text-sm text-ink-muted">
              Explore further:{" "}
              <Link to={universe.path} className="btn-action">
                {universe.short} home
              </Link>{" "}
              ·{" "}
              <Link to={`${universe.path}/topics`} className="btn-action">
                Topics &amp; Reading
              </Link>{" "}
              ·{" "}
              <Link to={`${universe.path}/projects`} className="btn-action">
                Notes &amp; Projects
              </Link>
            </p>
          </div>
        </div>

        <section className="mt-14">
          <SectionHeading title="Perspective & working questions" />
          <p className="max-w-measure text-base leading-relaxed text-ink">
            {universe.perspective.summary}
          </p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {universe.perspective.points.map((pt) => (
              <li key={pt.label} className="border border-rule bg-paper-elevated p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {pt.label}
                  </h3>
                  <span className="border border-rule bg-paper px-2 py-0.5 font-mono text-xs text-ink">
                    {EPISTEMIC_LABELS[pt.epistemic]}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/85 sm:text-base">{pt.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {universe.experienceHighlights && universe.experienceHighlights.length > 0 && (
          <section className="mt-14">
            <SectionHeading title="Experience & contributions" />
            <ol className="space-y-4">
              {universe.experienceHighlights.map((exp) => (
                <li
                  key={`${exp.organization}-${exp.role}`}
                  className="border border-rule bg-paper-elevated p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {exp.role} · {exp.organization}
                    </h3>
                    <span className="font-mono text-xs text-ink-faint">{exp.period}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-ink-muted">{exp.scope}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <ReadingSurface variant="green" flush>
            <h2 className="font-display text-lg font-semibold text-ink">
              Currently exploring
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink-muted">
              {universe.currentlyExploring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ReadingSurface>
          <ReadingSurface variant="warm" flush>
            <h2 className="font-display text-lg font-semibold text-ink">
              Future directions
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink-muted">
              {universe.futureDirections.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ReadingSurface>
        </section>

        <section className="mt-16 border-t border-rule pt-12">
          <ContactCta prompt={`Want to discuss ${universe.title} or collaborate?`} />
        </section>
      </article>
    </>
  );
}
