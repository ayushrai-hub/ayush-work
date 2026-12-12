/**
 * Interactive AI systems architecture — GTM workflow explorer twin.
 *
 * Reuses `.gtm-stage*` / `.gtm-flow*` CSS so AI Engineering matches the GTM
 * “How a GTM system runs end to end” visual language without forking styles.
 *
 * Connects to:
 * - aiEngWorkflow in src/content/aiEngineeringHome.ts
 * - AiEngineeringHomePage (#ai-architecture)
 */
import { useId, useState, type ReactNode } from "react";
import { aiEngWorkflow, type GtmWorkflowStage } from "../../content";

/** Visual tone + shared CSS class for each AI workflow stage. */
const STAGE_VISUAL: Record<string, { tone: string }> = {
  ingest: { tone: "gtm-stage--business" },
  retrieve: { tone: "gtm-stage--discovery" },
  generate: { tone: "gtm-stage--measure" },
  evaluate: { tone: "gtm-stage--intel" },
  orchestrate: { tone: "gtm-stage--outbound" },
  monitor: { tone: "gtm-stage--slate" },
};

/** Connected AI workflow explorer (GTM-parity chrome). */
export default function AiSystemArchitecture() {
  const stages: readonly GtmWorkflowStage[] = aiEngWorkflow;
  const [activeId, setActiveId] = useState<string>(stages[0]?.id ?? "ingest");
  const active = stages.find((stage) => stage.id === activeId) ?? stages[0];
  const panelId = useId();
  const activeTone = STAGE_VISUAL[active?.id ?? ""]?.tone ?? "gtm-stage--business";

  return (
    <section
      id="ai-architecture"
      className="mt-16 scroll-mt-24"
      aria-labelledby="ai-architecture-heading"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-ink-faint">Systems architecture</p>
        <h2
          id="ai-architecture-heading"
          className="mt-2 font-display text-3xl text-ink md:text-4xl"
        >
          How an AI system works end to end
        </h2>
        <p className="mt-4 max-w-measure text-ink-muted leading-relaxed">
          From raw inputs to verified outputs. Explore the stages, engineering decisions, tools,
          and safeguards behind reliable AI systems. Consequential writes wait for a person.
        </p>
      </div>

      <div className="mt-10 hidden lg:block" role="tablist" aria-label="AI workflow stages">
        <ol className="gtm-flow grid grid-cols-6 gap-2">
          {stages.map((stage, index) => {
            const visual = STAGE_VISUAL[stage.id] ?? STAGE_VISUAL.ingest;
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

      <div className="mt-8 space-y-2 lg:hidden" role="list" aria-label="AI workflow stages">
        {stages.map((stage) => {
          const visual = STAGE_VISUAL[stage.id] ?? STAGE_VISUAL.ingest;
          const selected = active.id === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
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
        })}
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

/** Geometric icon for an AI workflow stage. */
function StageIcon({ id }: { id: string }): ReactNode {
  switch (id) {
    case "ingest":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <path
            d="M4 7h10l6 5-6 5H4V7z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M8 12h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "retrieve":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "generate":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <path
            d="M12 4l1.8 4.8L19 10.5l-4.2 2.7L16.2 18 12 15.2 7.8 18l1.4-4.8L5 10.5l5.2-1.7L12 4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "evaluate":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <path
            d="M5 12l4 4 10-10"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "orchestrate":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <rect x="7" y="8" width="10" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 5v3M9 17v2M15 17v2M5 12h2M17 12h2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "monitor":
      return (
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden>
          <path
            d="M4 16l5-5 3 3 6-7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 7h4v4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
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
