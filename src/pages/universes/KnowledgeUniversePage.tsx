/**
 * Reusable page template for all 13 Personal Knowledge Universes (`/pow/:slug`).
 *
 * Reads a single `KnowledgeUniverse` record from `src/content/knowledgeUniverses.ts` and
 * renders the full common architecture: Hero + Portrait, Introduction, My Perspective,
 * optional Experience & Methodology (e.g., AI Evaluation Engineering), Core Topics with
 * keyword filtering, interactive Architecture Diagram, Research & Notes, Projects &
 * Experiments, Deep Dives, Reading List, Currently Exploring & Future Directions, and
 * Related Universes.
 *
 * Connects to:
 * - `src/App.tsx` (routed at `/pow/:slug` for all knowledge universe slugs)
 * - `src/content/knowledgeUniverses.ts`, `src/components/knowledge/UniverseDiagram.tsx`
 * - `src/components/editorial/PortraitFrame.tsx`, `ReadingSurface.tsx`, `SectionHeading.tsx`
 */
import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, BookOpen, Compass, Filter, Layers, Search } from "lucide-react";
import PageSEO from "../../components/site/PageSEO";
import ContactCta from "../../components/site/ContactCta";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import ReadingSurface from "../../components/editorial/ReadingSurface";
import SectionHeading from "../../components/editorial/SectionHeading";
import { toneBandClass, type SurfaceTone } from "../../components/editorial/domainSurfaces";
import UniverseDiagram from "../../components/knowledge/UniverseDiagram";
import UniverseIcon from "../../components/knowledge/UniverseIcon";
import {
  EPISTEMIC_LABELS,
  getKnowledgeUniverse,
  knowledgeUniverses,
  type EpistemicTag,
  type UniverseTone,
} from "../../content/universes/knowledgeUniverses";

/** Maps semantic universe tones onto the editorial surface palette. */
const UNIVERSE_SURFACE_TONE: Record<UniverseTone, SurfaceTone> = {
  discovery: "blue",
  intel: "violet",
  agents: "green",
  outbound: "warm",
  business: "amber",
  measure: "rose",
  slate: "slate",
};
import { person } from "../../content";
import { canonicalUrl, personId, websiteId } from "../../lib/canonical";

/** Small bordered epistemic posture pill. */
function EpistemicBadge({ tag }: { tag: EpistemicTag }) {
  return (
    <span className="inline-block border border-rule bg-paper px-2 py-0.5 font-mono text-xs text-ink">
      {EPISTEMIC_LABELS[tag]}
    </span>
  );
}

/** Clean, honest placeholder shown when a section has no published entries yet. */
function EmptySectionPlaceholder({
  heading,
  message,
}: {
  heading: string;
  message: string;
}) {
  return (
    <div className="border border-dashed border-rule bg-paper-elevated p-5 sm:p-6">
      <p className="font-mono text-xs uppercase tracking-wide text-ink-muted">
        {heading}
      </p>
      <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/85 sm:text-base">
        {message}
      </p>
    </div>
  );
}

/** Personal Knowledge Universe page. */
export default function KnowledgeUniversePage({
  forcedSlug,
}: {
  /** Optional slug override when mounted directly by route. */
  forcedSlug?: string;
}) {
  const params = useParams<{ slug: string }>();
  const slug = forcedSlug ?? params.slug ?? "";
  const universe = getKnowledgeUniverse(slug);

  const [query, setQuery] = useState("");
  const [expandedNote, setExpandedNote] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredTopicGroups = useMemo(() => {
    if (!universe) return [];
    if (!normalizedQuery) return universe.coreTopics;
    return universe.coreTopics
      .map((group) => {
        const groupMatches =
          group.title.toLowerCase().includes(normalizedQuery) ||
          group.summary.toLowerCase().includes(normalizedQuery);
        const topics = groupMatches
          ? group.topics
          : group.topics.filter((t) => t.toLowerCase().includes(normalizedQuery));
        return { ...group, topics };
      })
      .filter((group) => group.topics.length > 0);
  }, [universe, normalizedQuery]);

  const filteredNotes = useMemo(() => {
    if (!universe) return [];
    if (!normalizedQuery) return universe.researchNotes;
    return universe.researchNotes.filter(
      (n) =>
        n.title.toLowerCase().includes(normalizedQuery) ||
        n.summary.toLowerCase().includes(normalizedQuery) ||
        n.tags.some((t) => t.toLowerCase().includes(normalizedQuery)),
    );
  }, [universe, normalizedQuery]);

  const filteredProjects = useMemo(() => {
    if (!universe) return [];
    if (!normalizedQuery) return universe.projectsAndExperiments;
    return universe.projectsAndExperiments.filter(
      (p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.summary.toLowerCase().includes(normalizedQuery) ||
        p.tags.some((t) => t.toLowerCase().includes(normalizedQuery)),
    );
  }, [universe, normalizedQuery]);

  if (!universe) {
    return <Navigate to="/pow" replace />;
  }

  const relatedUniverses = universe.relatedSlugs
    .map((s) => knowledgeUniverses.find((u) => u.slug === s))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl(universe.path)}#webpage`,
    url: canonicalUrl(universe.path),
    name: `${universe.title} — Knowledge Universe`,
    description: universe.tagline,
    dateModified: universe.updatedAt,
    isPartOf: { "@id": websiteId() },
    about: { "@id": personId() },
  };

  return (
    <>
      <PageSEO
        title={`${universe.title} · Universe ${universe.number}`}
        description={universe.tagline}
        path={universe.path}
        jsonLd={jsonLd}
      />
      <article className="site-shell page-section">
        {/* Hero */}
        <header className={toneBandClass(UNIVERSE_SURFACE_TONE[universe.tone])}>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                <Link to="/pow" className="hover:text-ink">
                  POW
                </Link>
                <span aria-hidden="true">/</span>
                <span>Others</span>
                <span aria-hidden="true">/</span>
                <span>Universe {universe.number}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 border border-rule bg-paper-elevated px-2.5 py-1 font-mono text-xs text-ink">
                  <UniverseIcon icon={universe.icon} className="h-3.5 w-3.5" />
                  {universe.postureLabel}
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  Updated {universe.updatedAt}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
                {universe.title}
              </h1>
              <p className="mt-4 max-w-measure text-base leading-relaxed text-ink/90 sm:text-lg">
                {universe.tagline}
              </p>

              <div className="mt-5 border-l-2 border-ink/40 bg-paper-elevated px-4 py-3 text-sm leading-relaxed text-ink/90">
                <span className="font-mono text-xs uppercase tracking-wide text-ink">
                  Epistemic note:{" "}
                </span>
                {universe.honestyNote}
              </div>

              <nav
                className="mt-6 flex flex-wrap gap-2 text-xs font-mono"
                aria-label={`${universe.title} sections`}
              >
                <a href="#introduction" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                  01 Introduction
                </a>
                <a href="#perspective" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                  02 Perspective
                </a>
                {universe.experienceHighlights && (
                  <a href="#experience" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                    Experience
                  </a>
                )}
                <a href="#core-topics" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                  03 Core topics
                </a>
                <a href="#research-notes" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                  04 Notes
                </a>
                <a href="#projects" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                  05 Projects
                </a>
                <a href="#deep-dives" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                  06 Deep dives
                </a>
                <a href="#reading-list" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                  07 Reading list
                </a>
                <a href="#exploring" className="border border-rule bg-paper px-2.5 py-1 text-ink-muted hover:text-ink">
                  08 Exploring
                </a>
              </nav>
            </div>

            {person.portrait && (
              <PortraitFrame
                src={person.portrait}
                alt={`${person.name} — ${universe.title}`}
                width={736}
                height={920}
                loading="eager"
                caption={`${person.name} · ${universe.short}`}
                className="order-first w-44 sm:w-52 lg:order-none lg:w-full"
                imgClassName="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            )}
          </div>
        </header>

        {/* 01. Introduction */}
        <section id="introduction" className="mt-14 scroll-mt-24">
          <SectionHeading number="01" title="Introduction" />
          <ReadingSurface variant="neutral" rail flush>
            <div className="max-w-measure space-y-4 text-base leading-relaxed text-ink">
              {universe.introduction.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </ReadingSurface>
        </section>

        {/* 02. My Perspective */}
        <section id="perspective" className="mt-14 scroll-mt-24">
          <SectionHeading number="02" title="My perspective" />
          <ReadingSurface variant="warm" flush>
            <p className="max-w-measure text-base leading-relaxed text-ink">
              {universe.perspective.summary}
            </p>
          </ReadingSurface>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {universe.perspective.points.map((point) => (
              <li
                key={point.label}
                className="border border-rule bg-paper-elevated p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {point.label}
                  </h3>
                  <EpistemicBadge tag={point.epistemic} />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/85 sm:text-base">
                  {point.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Optional Grounded Experience & Methodology (e.g. AI Evaluation Engineering) */}
        {universe.experienceHighlights && universe.experienceHighlights.length > 0 && (
          <section id="experience" className="mt-14 scroll-mt-24">
            <SectionHeading
              title="Experience & contributions"
              link={{ to: "/resume", label: "Full resume" }}
            />
            <ol className="space-y-4">
              {universe.experienceHighlights.map((exp) => (
                <li
                  key={`${exp.organization}-${exp.role}`}
                  className="border border-rule bg-paper-elevated p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {exp.role} · {exp.organization}
                    </h3>
                    <span className="font-mono text-xs text-ink-faint">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-2 max-w-measure text-sm text-ink-muted">
                    {exp.scope}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-muted">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            {universe.methodologyBlocks && universe.methodologyBlocks.length > 0 && (
              <div className="mt-8">
                <h3 className="font-display text-xl font-semibold text-ink">
                  Methodology & engineering discipline
                </h3>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {universe.methodologyBlocks.map((block) => (
                    <li
                      key={block.title}
                      className="border border-rule bg-paper p-4"
                    >
                      <h4 className="font-medium text-ink">{block.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {block.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Filter bar for topics, notes, and experiments */}
        <div className="mt-14 border-y border-rule py-4">
          <label className="flex items-center gap-3 text-sm text-ink-muted">
            <Search className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
            <span className="sr-only">Filter topics, notes, and projects in {universe.title}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter ${universe.short} topics, notes, and experiments…`}
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="shrink-0 font-mono text-xs text-ink-faint hover:text-ink"
              >
                Clear
              </button>
            )}
          </label>
        </div>

        {/* 03. Core Topics */}
        <section id="core-topics" className="mt-12 scroll-mt-24">
          <SectionHeading number="03" title="Core topics" />
          {filteredTopicGroups.length === 0 ? (
            <EmptySectionPlaceholder
              heading="No matching topics"
              message={`No topics matched "${query}". Clear the filter to view all subdomains in ${universe.title}.`}
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredTopicGroups.map((group) => (
                <div
                  key={group.id}
                  className="border border-rule bg-paper-elevated p-5"
                >
                  <div className="flex items-center gap-2 text-ink">
                    <Layers className="h-4 w-4 text-ink-faint" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold">
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm text-ink-muted">{group.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.topics.map((topic) => (
                      <li
                        key={topic}
                        className="border border-rule bg-paper px-2.5 py-1 text-xs text-ink-muted"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {universe.diagram && (
            <div className="mt-8">
              <UniverseDiagram
                title={universe.diagram.title}
                caption={universe.diagram.caption}
                stages={universe.diagram.stages}
              />
            </div>
          )}
        </section>

        {/* 04. Research & Notes */}
        <section id="research-notes" className="mt-14 scroll-mt-24">
          <SectionHeading number="04" title="Research & notes" />
          {filteredNotes.length === 0 ? (
            <EmptySectionPlaceholder
              heading={query ? "No matching notes" : "Living notebook — entries forthcoming"}
              message={
                query
                  ? `No research notes matched "${query}".`
                  : `Notes, experiments, and technical observations for ${universe.title} will be published here as I document real work and study milestones—without backfilling fabricated essays.`
              }
            />
          ) : (
            <ul className="space-y-4">
              {filteredNotes.map((note) => {
                const isOpen = expandedNote === note.slug;
                return (
                  <li
                    key={note.slug}
                    className="border border-rule bg-paper-elevated p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-faint">
                      <span>{note.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{note.readingMinutes} min read</span>
                      <EpistemicBadge tag={note.epistemic} />
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                      {note.title}
                    </h3>
                    <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink-muted">
                      {note.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <ul className="flex flex-wrap gap-1.5">
                        {note.tags.map((tag) => (
                          <li
                            key={tag}
                            className="font-mono text-[0.7rem] text-ink-faint"
                          >
                            #{tag}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedNote(isOpen ? null : note.slug)
                        }
                        aria-expanded={isOpen}
                        className="btn-action text-sm"
                      >
                        {isOpen ? "Hide note" : "Read note"}
                      </button>
                    </div>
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

        {/* 05. Projects & Experiments */}
        <section id="projects" className="mt-14 scroll-mt-24">
          <SectionHeading number="05" title="Projects & experiments" />
          {filteredProjects.length === 0 ? (
            <EmptySectionPlaceholder
              heading={query ? "No matching projects" : "Experiments log — open"}
              message={
                query
                  ? `No projects or experiments matched "${query}".`
                  : `No manufactured case studies here. Practical builds, benchmarks, and experiments for ${universe.title} will be linked directly once built and verifiable.`
              }
            />
          ) : (
            <ul className="grid gap-4 md:grid-cols-2">
              {filteredProjects.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between border border-rule bg-paper-elevated p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-ink-faint">
                        {item.status}
                      </span>
                      <EpistemicBadge tag={item.epistemic} />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-rule">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span key={t} className="font-mono text-[0.7rem] text-ink-faint">
                          #{t}
                        </span>
                      ))}
                    </div>
                    {item.href ? (
                      <Link to={item.href} className="btn-action inline-flex items-center gap-1 text-sm">
                        Open <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ) : item.externalUrl ? (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-action text-sm"
                      >
                        External ↗
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 06. Deep Dives */}
        <section id="deep-dives" className="mt-14 scroll-mt-24">
          <SectionHeading number="06" title="Deep dives" />
          {universe.deepDives.length === 0 ? (
            <EmptySectionPlaceholder
              heading="Long-form breakdowns — upcoming"
              message={`Long-form architectural and strategic deep dives for ${universe.title} will live here as research matures into complete technical write-ups.`}
            />
          ) : (
            <ul className="space-y-4">
              {universe.deepDives.map((dive) => (
                <li
                  key={dive.slug}
                  className="border border-rule bg-paper-elevated p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-faint">
                    <span>Updated {dive.updatedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dive.readingMinutes} min read</span>
                    <EpistemicBadge tag={dive.epistemic} />
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    {dive.title}
                  </h3>
                  <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink-muted">
                    {dive.summary}
                  </p>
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

        {/* 07. Reading List */}
        <section id="reading-list" className="mt-14 scroll-mt-24">
          <SectionHeading number="07" title="Reading list" />
          <ul className="grid gap-4 md:grid-cols-2">
            {universe.readingList.map((resource) => (
              <li
                key={resource.title}
                className="border border-rule bg-paper-elevated p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-faint">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {resource.kind}
                  </span>
                  <span className="font-mono text-xs text-ink-faint">
                    {resource.authorOrOrg}
                  </span>
                </div>
                <h3 className="mt-2 font-medium text-ink">{resource.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {resource.note}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 08 & 09. Currently Exploring + Future Directions */}
        <section id="exploring" className="mt-14 scroll-mt-24">
          <SectionHeading number="08" title="Currently exploring & future directions" />
          <div className="grid gap-6 md:grid-cols-2">
            <ReadingSurface variant="green" flush>
              <div className="flex items-center gap-2 text-ink">
                <Compass className="h-4 w-4 text-ink-faint" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">
                  Currently exploring
                </h3>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
                {universe.currentlyExploring.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ReadingSurface>

            <ReadingSurface variant="warm" flush>
              <div className="flex items-center gap-2 text-ink">
                <Filter className="h-4 w-4 text-ink-faint" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">
                  Future directions
                </h3>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
                {universe.futureDirections.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ReadingSurface>
          </div>
        </section>

        {/* Explore this universe */}
        <section className="mt-14 border-t border-rule pt-12">
          <div className={toneBandClass(UNIVERSE_SURFACE_TONE[universe.tone])}>
            <p className="font-mono text-xs text-ink-muted">Small universe</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
              Explore {universe.title}
            </h2>
            <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/85 sm:text-base">
              Dedicated pages inside this universe for about, topics &amp; reading, and research
              notes &amp; projects.
            </p>
            <ul className="mt-5 flex flex-wrap gap-3">
              <li>
                <Link to={`${universe.path}/about`} className="btn-secondary btn-who">
                  About
                </Link>
              </li>
              <li>
                <Link to={`${universe.path}/topics`} className="btn-secondary btn-ai">
                  Topics &amp; Reading
                </Link>
              </li>
              <li>
                <Link to={`${universe.path}/projects`} className="btn-secondary btn-projects">
                  Notes &amp; Projects
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* Related Universes & Connected POW Pages */}
        <section className="mt-14 border-t border-rule pt-12">
          <SectionHeading
            title="Connected universes"
            link={{ to: "/pow", label: "All POW & universes" }}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedUniverses.map((rel) => (
              <li key={rel.slug}>
                <Link
                  to={rel.path}
                  className="block h-full border border-rule bg-paper-elevated p-4 transition-colors hover:border-ink-faint"
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-ink-faint">
                    <UniverseIcon icon={rel.icon} className="h-3.5 w-3.5" />
                    <span>Universe {rel.number}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {rel.tagline}
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          {universe.relatedSiteLinks && universe.relatedSiteLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {universe.relatedSiteLinks.map((link) => (
                <Link key={link.to} to={link.to} className="btn-secondary text-sm">
                  {link.label} →
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="mt-16 border-t border-rule pt-12">
          <ContactCta
            prompt={`Want to discuss ${universe.title}, collaborate on research, or compare notes? Reach out directly.`}
          />
        </section>
      </article>
    </>
  );
}
