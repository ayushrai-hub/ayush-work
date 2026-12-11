/**
 * Interactive GTM systems architecture: stages from business understanding to measurement.
 *
 * Desktop shows a connected horizontal flow with tinted stage cards, icons, and approval
 * gates. Mobile stacks the same stages. Selecting a stage reveals activities, tools, and
 * outputs. Motion is CSS-only and respects reduced-motion.
 *
 * Connects to:
 * - homeGtm.workflow in src/content/homeGtm.ts
 * - HomePage section #gtm-architecture
 * - Stage tones/icons: `.gtm-stage*` in src/index.css
 */
import { useId, useState, type ReactNode } from "react";
import { homeGtm, type GtmWorkflowStage } from "../../content";

/** Visual tone + icon key for each workflow stage id. */
const STAGE_VISUAL: Record<
  string,
  { tone: string; label: string }
> = {
  business: { tone: "gtm-stage--business", label: "Business" },
  discovery: { tone: "gtm-stage--discovery", label: "Discovery" },
  intelligence: { tone: "gtm-stage--intel", label: "Intelligence" },
  agents: { tone: "gtm-stage--agents", label: "Agents" },
  execution: { tone: "gtm-stage--outbound", label: "Outbound" },
  measure: { tone: "gtm-stage--measure", label: "Measure" },
};

/** Connected GTM workflow explorer. */
export default function GtmArchitecture() {
  const stages: readonly GtmWorkflowStage[] = homeGtm.workflow;
  const [activeId, setActiveId] = useState<string>(stages[0]?.id ?? "business");
  const active = stages.find((stage) => stage.id === activeId) ?? stages[0];
  const panelId = useId();
  const activeTone = STAGE_VISUAL[active?.id ?? ""]?.tone ?? "gtm-stage--business";

  return (
    <section
      id="gtm-architecture"
      className="site-shell page-section border-t border-rule scroll-mt-20"
      aria-labelledby="gtm-architecture-heading"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-ink-faint">Systems architecture</p>
        <h2
          id="gtm-architecture-heading"
          className="mt-2 font-display text-3xl text-ink md:text-4xl"
        >
          How a GTM system runs end to end
        </h2>
        <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">
          Six stages, connected. Open a stage to see the work, the tools, and what leaves that step.
          Consequential writes wait for a person.
        </p>
      </div>

      <div className="mt-10 hidden lg:block" role="tablist" aria-label="GTM workflow stages">
        <ol className="gtm-flow grid grid-cols-6 gap-2">
          {stages.map((stage, index) => {
            const visual = STAGE_VISUAL[stage.id] ?? STAGE_VISUAL.business;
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
                  className={`gtm-stage ${visual.tone} relative z-[1] w-full rounded-sm border px-2.5 py-3 text-left ${
                    selected ? "gtm-stage--active" : ""
                  }`}
                >
                  <span className="gtm-stage__icon" aria-hidden="true">
                    <StageIcon id={stage.id} />
                  </span>
                  <span className="mt-2 block font-mono text-[0.65rem] text-ink-faint">
                    {stage.number}
                  </span>
                  <span className="mt-1 block text-sm font-medium leading-snug text-ink">
                    {stage.title}
                  </span>
                  {stage.approvalGate && (
                    <span className="gtm-stage__gate mt-2 inline-flex items-center gap-1 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wide">
                      <span className="gtm-stage__gate-dot" aria-hidden="true" />
                      Approval
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 space-y-2 lg:hidden" role="list" aria-label="GTM workflow stages">
        {stages.map((stage) => (
          <StageCard
            key={stage.id}
            stage={stage}
            selected={active.id === stage.id}
            onSelect={() => setActiveId(stage.id)}
          />
        ))}
      </div>

      {active && (
        <div
          id={`${panelId}-panel`}
          role="tabpanel"
          aria-labelledby={`${panelId}-tab-${active.id}`}
          className={`gtm-stage-panel ${activeTone} mt-8 border p-6 md:p-8`}
        >
          <div className="flex flex-wrap items-start gap-4">
            <span className="gtm-stage__icon gtm-stage__icon--lg" aria-hidden="true">
              <StageIcon id={active.id} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-3">
                <p className="font-mono text-xs text-ink-faint">{active.number}</p>
                <h3 className="font-display text-2xl text-ink">{active.title}</h3>
                {active.approvalGate && (
                  <span className="gtm-stage__gate inline-flex items-center gap-1 px-2 py-0.5 font-mono text-xs">
                    <span className="gtm-stage__gate-dot" aria-hidden="true" />
                    Human approval before the next write
                  </span>
                )}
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
      )}
    </section>
  );
}

/** Compact stage button for the mobile stack. */
function StageCard({
  stage,
  selected,
  onSelect,
}: {
  stage: GtmWorkflowStage;
  selected: boolean;
  onSelect: () => void;
}) {
  const visual = STAGE_VISUAL[stage.id] ?? STAGE_VISUAL.business;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`gtm-stage ${visual.tone} flex w-full items-center gap-3 border px-4 py-3 text-left ${
        selected ? "gtm-stage--active" : ""
      }`}
      aria-pressed={selected}
    >
      <span className="gtm-stage__icon shrink-0" aria-hidden="true">
        <StageIcon id={stage.id} />
      </span>
      <span className="min-w-0">
        <span className="font-mono text-xs text-ink-faint">{stage.number}</span>
        <span className="ml-2 font-medium text-ink">{stage.title}</span>
        {stage.approvalGate && (
          <span className="gtm-stage__gate ml-2 inline-flex items-center gap-1 px-1.5 py-0.5 align-middle font-mono text-[0.6rem] uppercase tracking-wide">
            <span className="gtm-stage__gate-dot" aria-hidden="true" />
            Approval
          </span>
        )}
      </span>
    </button>
  );
}

/** Geometric icon for a workflow stage — CSS-colored via currentColor. */
function StageIcon({ id }: { id: string }): ReactNode {
  switch (id) {
    case "business":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <rect x="4" y="10" width="5" height="10" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="10" y="6" width="5" height="14" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="16" y="3" width="5" height="17" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "discovery":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "intelligence":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <path
            d="M6 18V9l6-4 6 4v9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M10 18v-5h4v5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="10" r="1.25" fill="currentColor" />
        </svg>
      );
    case "agents":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <rect x="7" y="8" width="10" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 5v3M9 17v2M15 17v2M5 12h2M17 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10" cy="12.5" r="1" fill="currentColor" />
          <circle cx="14" cy="12.5" r="1" fill="currentColor" />
        </svg>
      );
    case "execution":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <path
            d="M4 8h11l5 4-5 4H4V8z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M8 12h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "measure":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <path
            d="M4 16l5-5 3 3 6-7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15 7h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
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
