/**
 * Interactive GTM systems architecture: stages from business understanding to measurement.
 *
 * Desktop shows a connected horizontal flow with approval gates. Mobile stacks the same
 * stages. Selecting a stage reveals activities, tools, and outputs. Motion is CSS-only and
 * respects reduced-motion.
 *
 * Connects to:
 * - homeGtm.workflow in src/content/homeGtm.ts
 * - HomePage section #gtm-architecture
 */
import { useId, useState } from "react";
import { homeGtm, type GtmWorkflowStage } from "../../content";

/** Connected GTM workflow explorer. */
export default function GtmArchitecture() {
  const stages: readonly GtmWorkflowStage[] = homeGtm.workflow;
  const [activeId, setActiveId] = useState<string>(stages[0]?.id ?? "business");
  const active = stages.find((stage) => stage.id === activeId) ?? stages[0];
  const panelId = useId();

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
        <ol className="grid grid-cols-6 gap-2">
          {stages.map((stage, index) => (
            <li key={stage.id} className="relative min-w-0">
              {index < stages.length - 1 && (
                <span
                  className="pointer-events-none absolute left-[calc(50%+1.1rem)] right-[-0.35rem] top-5 h-px bg-rule"
                  aria-hidden="true"
                />
              )}
              <button
                type="button"
                role="tab"
                id={`${panelId}-tab-${stage.id}`}
                aria-selected={active.id === stage.id}
                aria-controls={`${panelId}-panel`}
                onClick={() => setActiveId(stage.id)}
                className={`relative z-[1] w-full rounded-sm border px-2 py-3 text-left transition-colors ${
                  active.id === stage.id
                    ? "border-accent bg-accent-soft"
                    : "border-rule bg-paper-elevated hover:border-ink-faint"
                }`}
              >
                <span className="font-mono text-[0.65rem] text-ink-faint">{stage.number}</span>
                <span className="mt-1 block text-sm font-medium leading-snug text-ink">
                  {stage.title}
                </span>
                {stage.approvalGate && (
                  <span className="mt-2 inline-block border border-rule px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wide text-ink-muted">
                    Approval
                  </span>
                )}
              </button>
            </li>
          ))}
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
          className="mt-8 border border-rule bg-paper-elevated p-6 md:p-8"
        >
          <div className="flex flex-wrap items-baseline gap-3">
            <p className="font-mono text-xs text-ink-faint">{active.number}</p>
            <h3 className="font-display text-2xl text-ink">{active.title}</h3>
            {active.approvalGate && (
              <span className="border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent">
                Human approval before the next write
              </span>
            )}
          </div>
          <p className="mt-3 max-w-measure text-ink-muted leading-relaxed">{active.summary}</p>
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
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full border px-4 py-3 text-left transition-colors ${
        selected ? "border-accent bg-accent-soft" : "border-rule bg-paper-elevated"
      }`}
      aria-pressed={selected}
    >
      <span className="font-mono text-xs text-ink-faint">{stage.number}</span>
      <span className="ml-2 font-medium text-ink">{stage.title}</span>
    </button>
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
