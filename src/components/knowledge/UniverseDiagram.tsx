/**
 * Interactive stage-by-stage architecture / mental-model diagram for Knowledge Universes.
 *
 * Renders an editorial flow strip where clicking or focusing any stage inspects its
 * responsibilities and underlying mechanisms. Uses hairline borders and existing site
 * tokens so it works cleanly in light and dark themes without heavy dependencies.
 *
 * Connects to:
 * - `src/pages/KnowledgeUniversePage.tsx`
 * - `src/content/knowledgeUniverses.ts` (`UniverseDiagramStage`)
 */
import { useState } from "react";
import type { UniverseDiagramStage } from "../../content/universes/knowledgeUniverses";

/** Props for UniverseDiagram. */
export interface UniverseDiagramProps {
  title: string;
  caption: string;
  stages: readonly UniverseDiagramStage[];
}

/** Interactive architecture / lifecycle stage explorer. */
export default function UniverseDiagram({
  title,
  caption,
  stages,
}: UniverseDiagramProps) {
  const [selectedId, setSelectedId] = useState(stages[0]?.id ?? "");
  const active = stages.find((s) => s.id === selectedId) ?? stages[0];

  if (!active) return null;

  return (
    <div className="border border-rule bg-paper-elevated p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        <span className="font-mono text-xs text-ink-muted">
          Select a stage to inspect
        </span>
      </div>
      <p className="mt-1.5 max-w-measure text-sm text-ink/85">{caption}</p>

      <div
        className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5"
        role="group"
        aria-label={`${title} stages`}
      >
        {stages.map((stage) => {
          const isSelected = stage.id === active.id;
          return (
            <button
              key={stage.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(stage.id)}
              className={`flex flex-col items-start border p-3 text-left transition-colors ${
                isSelected
                  ? "border-ink bg-accent-soft/60 text-ink"
                  : "border-rule bg-paper text-ink-muted hover:border-ink-faint hover:text-ink"
              }`}
            >
              <span className="font-mono text-xs text-ink-muted">
                {stage.step}
              </span>
              <span className="mt-1 text-sm font-medium leading-snug text-ink">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 border-t border-rule pt-4"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-mono text-xs text-ink-muted">
            Stage {active.step}
          </span>
          <h4 className="font-display text-base font-semibold text-ink">
            {active.title}
          </h4>
        </div>
        <p className="mt-2 max-w-measure text-sm leading-relaxed text-ink/90 sm:text-base">
          {active.detail}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {active.mechanisms.map((item) => (
            <li
              key={item}
              className="border border-rule bg-paper px-2.5 py-1 font-mono text-xs text-ink-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
