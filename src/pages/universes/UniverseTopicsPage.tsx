/**
 * Canonical Topics, Architecture & Reading List page for a Knowledge Universe (`/pov/:slug/topics`).
 *
 * Mirrors `DomainSkillsPage` for the 13 `/pov/*` universes: displays Ayush's portrait in the
 * header, a live keyword filter over core topics, the interactive architecture/mental-model
 * diagram when defined, and the curated reading list.
 *
 * Connects to:
 * - `src/App.tsx` under `KnowledgeUniverseLayout`
 * - `src/content/knowledgeUniverses.ts`, `src/components/knowledge/UniverseDiagram.tsx`
 */
import { useMemo, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { BookOpen, Layers, Search } from "lucide-react";
import PageHeader from "../../components/editorial/PageHeader";
import PortraitFrame from "../../components/editorial/PortraitFrame";
import SectionHeading from "../../components/editorial/SectionHeading";
import UniverseDiagram from "../../components/knowledge/UniverseDiagram";
import ContactCta from "../../components/site/ContactCta";
import PageSEO from "../../components/site/PageSEO";
import { person } from "../../content";
import {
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

/** Extract universe slug from `/pov/<slug>/topics`. */
function slugFromPath(pathname: string): string {
  return pathname.match(/^\/pov\/([^/]+)/)?.[1] ?? "";
}

/** Knowledge Universe Topics & Reading page. */
export default function UniverseTopicsPage() {
  const { pathname } = useLocation();
  const universe = getKnowledgeUniverse(slugFromPath(pathname));
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!universe) return [];
    if (!normalized) return universe.coreTopics;
    return universe.coreTopics
      .map((group) => {
        const hit =
          group.title.toLowerCase().includes(normalized) ||
          group.summary.toLowerCase().includes(normalized);
        return {
          ...group,
          topics: hit
            ? group.topics
            : group.topics.filter((t) => t.toLowerCase().includes(normalized)),
        };
      })
      .filter((g) => g.topics.length > 0);
  }, [universe, normalized]);

  if (!universe) {
    return <Navigate to="/pow" replace />;
  }

  const totalTopics = universe.coreTopics.reduce((sum, g) => sum + g.topics.length, 0);

  return (
    <>
      <PageSEO
        title={`Topics & reading · ${universe.title}`}
        description={`Core topics, architecture models, and curated reading list for ${universe.title}.`}
        path={`${universe.path}/topics`}
      />
      <article className="site-shell page-section">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-12">
          <div className="min-w-0">
            <PageHeader
              label={universe.title}
              title="Topics & Reading"
              dek={`${universe.coreTopics.length} subdomains · ${totalTopics} core topics · ${universe.readingList.length} curated references.`}
              updated={universe.updatedAt}
              tone={UNIVERSE_HEADER_TONE[universe.tone]}
            />
            <p className="mt-4 text-sm text-ink-muted">
              Universe home:{" "}
              <Link to={universe.path} className="btn-action">
                {universe.short}
              </Link>{" "}
              · Notes &amp; Projects:{" "}
              <Link to={`${universe.path}/projects`} className="btn-action">
                Notes &amp; Projects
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

        <div className="mt-10 border-y border-rule py-3.5">
          <label className="flex items-center gap-3 text-sm text-ink-muted">
            <Search className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
            <span className="sr-only">Filter topics in {universe.title}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter ${universe.short} topics…`}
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

        <section className="mt-10">
          <SectionHeading number="01" title="Core topics" />
          <div className="grid gap-5 md:grid-cols-2">
            {filteredGroups.map((group) => (
              <div key={group.id} className="border border-rule bg-paper-elevated p-5">
                <div className="flex items-center gap-2 text-ink">
                  <Layers className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold">{group.title}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/85">{group.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.topics.map((topic) => (
                    <li
                      key={topic}
                      className="border border-rule bg-paper px-2.5 py-1 text-xs text-ink/90"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {universe.diagram && (
          <section className="mt-14">
            <SectionHeading number="02" title="Architecture & mental model" />
            <UniverseDiagram
              title={universe.diagram.title}
              caption={universe.diagram.caption}
              stages={universe.diagram.stages}
            />
          </section>
        )}

        <section className="mt-14">
          <SectionHeading number={universe.diagram ? "03" : "02"} title="Reading list" />
          <ul className="grid gap-4 md:grid-cols-2">
            {universe.readingList.map((resource) => (
              <li
                key={resource.title}
                className="border border-rule bg-paper-elevated p-5"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {resource.kind}
                  </span>
                  <span>{resource.authorOrOrg}</span>
                </div>
                <h3 className="mt-2 font-medium text-ink">{resource.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                  {resource.note}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-rule pt-12">
          <ContactCta prompt={`Have a paper or resource recommendation for ${universe.title}?`} />
        </section>
      </article>
    </>
  );
}
