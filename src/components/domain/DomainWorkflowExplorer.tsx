/**
 * Reusable interactive workflow explorer (GTM / AI architecture chrome).
 *
 * Renders connected stage cards with a detail panel for activities, tools, and
 * outputs. Uses shared `.gtm-stage*` / `.gtm-flow*` CSS. Domain-specific data
 * comes from domainPortfolios (or any GtmWorkflowStage list).
 *
 * Connects to:
 * - domainPortfolios.workflow; DomainAboutPage / DomainProjectsPage / DomainHomeExtras
 * - GtmArchitecture / AiSystemArchitecture (visual reference; not replaced here)
 */
import { useId, useState, type ReactNode } from "react";
import type { GtmWorkflowStage } from "../../content/domains/homeGtm";
import { toneBandClass, type SurfaceTone } from "../editorial/domainSurfaces";

/** Props for the shared workflow explorer. */
export interface DomainWorkflowExplorerProps {
  sectionId: string;
  eyebrow: string;
  title: string;
  dek: string;
  stages: readonly GtmWorkflowStage[];
  /** stage id → gtm-stage--* class */
  tones: Record<string, string>;
  /** Section surface under the stage cards. */
  tone?: SurfaceTone;
  /** Optional outer class (e.g. border-t on home pages). */
  className?: string;
}

/** Connected multi-stage workflow explorer with detail panel. */
export default function DomainWorkflowExplorer({
  sectionId,
  eyebrow,
  title,
  dek,
  stages,
  tones,
  tone = "blue",
  className = "",
}: DomainWorkflowExplorerProps) {
  const [activeId, setActiveId] = useState<string>(stages[0]?.id ?? "");
  const active = stages.find((stage) => stage.id === activeId) ?? stages[0];
  const panelId = useId();
  const activeTone = tones[active?.id ?? ""] ?? "gtm-stage--slate";
  const colClass =
    stages.length <= 4
      ? "grid-cols-4"
      : stages.length === 5
        ? "grid-cols-5"
        : "grid-cols-6";

  if (!active || stages.length === 0) return null;

  return (
    <section
      id={sectionId}
      className={toneBandClass(tone, className)}
      aria-labelledby={`${sectionId}-heading`}
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-ink-faint">{eyebrow}</p>
        <h2
          id={`${sectionId}-heading`}
          className="mt-2 font-display text-3xl text-ink md:text-4xl"
        >
          {title}
        </h2>
        <p className="copy-block copy-block--flush mt-4">{dek}</p>
      </div>

      <div
        className="mt-10 hidden lg:block"
        role="tablist"
        aria-label={`${title} stages`}
      >
        <ol className={`gtm-flow grid gap-2 ${colClass}`}>
          {stages.map((stage, index) => {
            const tone = tones[stage.id] ?? "gtm-stage--slate";
            const selected = active.id === stage.id;
            return (
              <li key={stage.id} className="relative min-w-0">
                {index < stages.length - 1 && (
                  <span
                    className={`gtm-flow__connector pointer-events-none absolute left-[calc(50%+1.25rem)] right-[-0.4rem] top-[1.65rem] ${
                      stage.approvalGate ? "gtm-flow__connector--gate" : ""
                    }`}
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  role="tab"
                  id={`${panelId}-tab-${stage.id}`}
                  aria-selected={selected}
                  aria-controls={`${panelId}-panel`}
                  onClick={() => setActiveId(stage.id)}
                  className={`gtm-stage ${tone} relative z-[1] w-full rounded-sm border px-2.5 py-3 text-left ${
                    selected ? "gtm-stage--active" : ""
                  }`}
                >
                  <span className="gtm-stage__icon" aria-hidden="true">
                    <GenericStageIcon index={index} />
                  </span>
                  <span className="mt-2 block font-mono text-[0.65rem] text-ink-faint">
                    {stage.number}
                  </span>
                  <span className="mt-1 block text-sm font-medium leading-snug text-ink">
                    {stage.title}
                  </span>
                  {stage.approvalGate ? (
                    <span className="gtm-stage__gate mt-2 inline-flex items-center gap-1 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wide">
                      <span className="gtm-stage__gate-dot" aria-hidden="true" />
                      Approval
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 space-y-2 lg:hidden" role="list" aria-label={`${title} stages`}>
        {stages.map((stage, index) => {
          const tone = tones[stage.id] ?? "gtm-stage--slate";
          const selected = active.id === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`gtm-stage ${tone} flex w-full items-center gap-3 border px-4 py-3 text-left ${
                selected ? "gtm-stage--active" : ""
              }`}
              aria-pressed={selected}
            >
              <span className="gtm-stage__icon shrink-0" aria-hidden="true">
                <GenericStageIcon index={index} />
              </span>
              <span className="min-w-0">
                <span className="font-mono text-xs text-ink-faint">{stage.number}</span>
                <span className="ml-2 font-medium text-ink">{stage.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${panelId}-panel`}
        role="tabpanel"
        aria-labelledby={`${panelId}-tab-${active.id}`}
        className={`gtm-stage-panel ${activeTone} mt-8 border p-6 md:p-8`}
      >
        <div className="flex flex-wrap items-start gap-4">
          <span className="gtm-stage__icon gtm-stage__icon--lg" aria-hidden="true">
            <GenericStageIcon index={stages.findIndex((s) => s.id === active.id)} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-3">
              <p className="font-mono text-xs text-ink-faint">{active.number}</p>
              <h3 className="font-display text-2xl text-ink">{active.title}</h3>
              {active.approvalGate ? (
                <span className="gtm-stage__gate inline-flex items-center gap-1 px-2 py-0.5 font-mono text-xs">
                  <span className="gtm-stage__gate-dot" aria-hidden="true" />
                  Human approval before the next write
                </span>
              ) : null}
            </div>
            <p className="mt-3 max-w-measure text-ink-muted leading-relaxed">
              {active.summary}
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <DetailList heading="Activities" items={active.activities} />
          <DetailList heading="Tools" items={active.tools} mono />
          <DetailList heading="Outputs" items={active.outputs} />
        </div>
      </div>
    </section>
  );
}

/** Geometric stage icon — color via currentColor from stage tone. */
function GenericStageIcon({ index }: { index: number }): ReactNode {
  const i = Math.max(0, index);
  if (i % 6 === 0) {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
        <rect x="4" y="10" width="5" height="10" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="6" width="5" height="14" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="16" y="3" width="5" height="17" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (i % 6 === 1) {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (i % 6 === 2) {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
        <path d="M6 18V9l6-4 6 4v9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 18v-5h4v5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (i % 6 === 3) {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
        <rect x="7" y="8" width="10" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 5v3M9 17v2M15 17v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (i % 6 === 4) {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
        <path d="M4 8h11l5 4-5 4H4V8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
      <path
        d="M4 16l5-5 3 3 6-7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Labeled bullet list inside the detail panel. */
function DetailList({
  heading,
  items,
  mono = false,
}: {
  heading: string;
  items: readonly string[];
  mono?: boolean;
}) {
  return (
    <div>
      <p className="font-mono text-xs text-ink-faint">{heading}</p>
      <ul className={`mt-3 space-y-2 text-sm text-ink ${mono ? "font-mono text-xs" : ""}`}>
        {items.map((item) => (
          <li key={item} className="leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
