/**
 * Visually appealing multi-step workflow: numbered nodes, arrows, optional gates.
 *
 * Pass steps as data; the board lays them out in a responsive row/column with
 * FlowArrow connectors. Use for GTM loops, product pipelines, and agent paths.
 *
 * Connects to:
 * - FlowArrow; DesignSystemPage; future homepage/POW diagrams
 */
import type { ReactNode } from "react";
import FlowArrow from "./FlowArrow";

/** One node in a FlowBoard. */
export interface FlowBoardStep {
  id: string;
  number?: string;
  title: string;
  body?: ReactNode;
  /** Marks a human approval gate after this step’s outgoing arrow. */
  approvalAfter?: boolean;
}

/** Props for FlowBoard. */
export interface FlowBoardProps {
  steps: readonly FlowBoardStep[];
  /** Accessible name for the flow. */
  label?: string;
  className?: string;
}

/** Editorial workflow board with arrows between steps. */
export default function FlowBoard({
  steps,
  label = "Workflow",
  className = "",
}: FlowBoardProps) {
  return (
    <ol
      aria-label={label}
      className={`flow-board ${className}`.trim()}
    >
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.id} className="flow-board__item">
            <article className="flow-board__node">
              <p className="font-mono text-xs text-ink-faint">
                {step.number ?? String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 font-display text-lg text-ink">{step.title}</h3>
              {step.body != null && (
                <div className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.body}
                </div>
              )}
            </article>
            {!isLast && (
              <FlowArrow
                label={`From ${step.title} to next step`}
                gate={Boolean(step.approvalAfter)}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
