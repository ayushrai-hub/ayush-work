/**
 * Visual, interactive 12-domain GTM Knowledge Map component.
 *
 * Renders the 12 GTM domains from `src/content/domains/gtmKnowledgeMap.ts` in the site's
 * Editorial Ledger language: a Business Fundamentals -> Technical Execution progression strip,
 * interactive phase filter pills with domain counts, live topic search, and a responsive 3-column
 * grid of tinted `.gtm-stage` domain cards with Lucide icons, mono indices, concise summaries,
 * and scannable topic chips. Shared between `/gtm-knowledge-map` and `/gtm`.
 *
 * Connects to:
 * - Content: `gtmKnowledgeDomains`, `gtmKnowledgePhases`, `gtmKnowledgeMapMeta` from src/content.
 * - Pages: src/pages/gtm/GtmKnowledgeMapPage.tsx and src/pages/gtm/GtmPage.tsx.
 * - Styles: `.gtm-stage*`, `.btn-action`, semantic tokens in src/tokens.css & src/index.css.
 */
import { useMemo, useState, type ReactNode } from "react";
import {
  BarChart3,
  Compass,
  Cpu,
  GitBranch,
  Handshake,
  HeartHandshake,
  Inbox,
  Megaphone,
  Search,
  Send,
  Sparkles,
  Target,
  Users,
  X,
} from "lucide-react";
import {
  gtmKnowledgeDomains,
  gtmKnowledgePhases,
  type GtmKnowledgeDomain,
  type GtmKnowledgeIconKey,
  type GtmKnowledgePhaseId,
} from "../../content";

/** Maps each domain icon key to a crisp Lucide vector icon. */
function DomainIcon({ icon }: { icon: GtmKnowledgeIconKey }): ReactNode {
  const cls = "h-4 w-4";
  switch (icon) {
    case "compass":
      return <Compass className={cls} aria-hidden />;
    case "target":
      return <Target className={cls} aria-hidden />;
    case "users":
      return <Users className={cls} aria-hidden />;
    case "megaphone":
      return <Megaphone className={cls} aria-hidden />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden />;
    case "send":
      return <Send className={cls} aria-hidden />;
    case "inbox":
      return <Inbox className={cls} aria-hidden />;
    case "handshake":
      return <Handshake className={cls} aria-hidden />;
    case "git-branch":
      return <GitBranch className={cls} aria-hidden />;
    case "cpu":
      return <Cpu className={cls} aria-hidden />;
    case "heart-handshake":
      return <HeartHandshake className={cls} aria-hidden />;
    case "bar-chart":
      return <BarChart3 className={cls} aria-hidden />;
  }
}

/** Human-readable phase label lookup by phase id. */
const PHASE_LABELS: Record<GtmKnowledgePhaseId, string> = Object.fromEntries(
  gtmKnowledgePhases.map((p) => [p.id, p.label]),
) as Record<GtmKnowledgePhaseId, string>;

/** Props for GtmKnowledgeMap. */
interface GtmKnowledgeMapProps {
  /** Optional prefix for anchor IDs when embedded alongside other sections. */
  idPrefix?: string;
  /** Show the search box and progression jump strip (default true). */
  showControls?: boolean;
}

/**
 * Interactive 12-domain GTM Knowledge Map grid with phase filters, progression bar, and search.
 */
export default function GtmKnowledgeMap({
  idPrefix = "gtm-map",
  showControls = true,
}: GtmKnowledgeMapProps) {
  const [activePhase, setActivePhase] = useState<GtmKnowledgePhaseId | "all">("all");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredDomains = useMemo(() => {
    return gtmKnowledgeDomains.filter((domain) => {
      if (activePhase !== "all" && domain.phase !== activePhase) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        domain.number,
        domain.title,
        domain.summary,
        ...domain.topics,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activePhase, normalizedQuery]);

  const totalTopics = useMemo(
    () => gtmKnowledgeDomains.reduce((sum, d) => sum + d.topics.length, 0),
    [],
  );

  return (
    <div className="space-y-8">
      {/* Progression header strip: Business fundamentals -> Technical execution */}
      <div className="border border-rule bg-paper-elevated p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.7rem] uppercase tracking-wider text-ink-faint">
          <span>01 · Business fundamentals</span>
          <span className="hidden sm:inline text-ink-muted">
            {gtmKnowledgeDomains.length} domains · {totalTopics} core concepts
          </span>
          <span>12 · Technical execution</span>
        </div>

        {/* 12-step visual progression rail */}
        <div
          className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-6 lg:grid-cols-12"
          aria-label="Jump to a GTM domain"
        >
          {gtmKnowledgeDomains.map((domain) => {
            const visible = filteredDomains.some((d) => d.slug === domain.slug);
            return (
              <a
                key={domain.slug}
                href={`#${idPrefix}-${domain.slug}`}
                onClick={() => {
                  if (!visible) {
                    setActivePhase("all");
                    setQuery("");
                  }
                }}
                title={`${domain.number} ${domain.title}`}
                className={`gtm-stage gtm-stage--${domain.tone} group flex flex-col justify-between rounded-sm border px-2 py-1.5 text-left transition-opacity ${
                  visible ? "opacity-100" : "opacity-40 hover:opacity-80"
                }`}
              >
                <span className="font-mono text-[0.65rem] font-semibold text-ink-faint">
                  {domain.number}
                </span>
                <span className="mt-0.5 truncate text-[0.68rem] font-medium text-ink">
                  {domain.title.split(" ")[0]}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {showControls && (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Phase filter bar */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter GTM domains by phase"
          >
            <button
              type="button"
              onClick={() => setActivePhase("all")}
              aria-pressed={activePhase === "all"}
              className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                activePhase === "all"
                  ? "border-accent bg-accent-soft text-ink font-medium"
                  : "border-rule bg-paper-elevated text-ink-muted hover:border-ink-faint hover:text-ink"
              }`}
            >
              All ({gtmKnowledgeDomains.length})
            </button>
            {gtmKnowledgePhases.map((phase) => {
              const selected = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhase(phase.id)}
                  aria-pressed={selected}
                  className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                    selected
                      ? "border-accent bg-accent-soft text-ink font-medium"
                      : "border-rule bg-paper-elevated text-ink-muted hover:border-ink-faint hover:text-ink"
                  }`}
                >
                  <span className="text-ink-faint mr-1.5">{phase.range}</span>
                  <span>{phase.label}</span>
                </button>
              );
            })}
          </div>

          {/* Live topic / domain search */}
          <div className="relative w-full lg:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter topics (e.g. Clay, ICP, CAC)…"
              aria-label="Filter GTM knowledge map domains and topics"
              className="w-full rounded-sm border border-rule bg-paper-elevated py-1.5 pl-8 pr-8 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-ink-faint hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            )}
          </div>
        </div>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        Showing {filteredDomains.length} of {gtmKnowledgeDomains.length} GTM domains.
      </p>

      {/* Domain cards grid */}
      {filteredDomains.length === 0 ? (
        <div className="border border-rule bg-paper-elevated p-8 text-center">
          <p className="text-sm text-ink-muted">
            No GTM domains match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setActivePhase("all");
              setQuery("");
            }}
            className="btn-action mt-3"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredDomains.map((domain) => (
            <DomainCard
              key={domain.slug}
              domain={domain}
              idPrefix={idPrefix}
              highlight={normalizedQuery}
            />
          ))}
        </ol>
      )}
    </div>
  );
}

/** Individual domain card in the 12-domain GTM Knowledge Map grid. */
function DomainCard({
  domain,
  idPrefix,
  highlight,
}: {
  domain: GtmKnowledgeDomain;
  idPrefix: string;
  highlight: string;
}) {
  return (
    <li
      id={`${idPrefix}-${domain.slug}`}
      data-gtm-domain={domain.slug}
      data-gtm-number={domain.number}
      data-gtm-phase={domain.phase}
      className={`gtm-stage gtm-stage--${domain.tone} scroll-mt-24 flex flex-col justify-between rounded-sm border p-5 sm:p-6`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="gtm-stage__icon shrink-0" aria-hidden="true">
              <DomainIcon icon={domain.icon} />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-ink-faint">
              {domain.number}
            </span>
          </div>
          <span className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-faint text-right">
            {PHASE_LABELS[domain.phase]}
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-ink">
          {domain.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {domain.summary}
        </p>
      </div>

      <div className="mt-5 border-t border-rule/80 pt-4">
        <ul
          className="flex flex-wrap gap-1.5"
          aria-label={`${domain.title} topics`}
        >
          {domain.topics.map((topic) => {
            const matched =
              Boolean(highlight) && topic.toLowerCase().includes(highlight);
            return (
              <li
                key={topic}
                data-gtm-topic={topic}
                className={`rounded-sm border px-2 py-0.5 font-mono text-[0.72rem] leading-snug ${
                  matched
                    ? "border-accent bg-accent-soft font-medium text-ink"
                    : "border-rule/90 bg-paper/80 text-ink-muted"
                }`}
              >
                {topic}
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}
