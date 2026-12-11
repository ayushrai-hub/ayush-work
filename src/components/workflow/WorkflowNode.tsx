/**
 * Custom React Flow node for RevenueRoles (and future) workflow stages.
 *
 * Kind-specific chrome distinguishes sources, processing, decisions, storage,
 * and outputs while staying inside the paper/ink/accent system.
 *
 * Connects to:
 * - WorkflowCanvas nodeTypes
 * - WorkflowNodeKind from src/content/workflows/types.ts
 * - Styles: `.workflow-node*` in src/index.css
 */
import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { WorkflowNodeKind } from "../../content/workflows/types";

/** Data payload stored on each React Flow node. */
export interface WorkflowNodeData extends Record<string, unknown> {
  kind: WorkflowNodeKind;
  label: string;
  shortLabel: string;
  selected: boolean;
  dimmed: boolean;
}

const KIND_LABEL: Record<WorkflowNodeKind, string> = {
  source: "Source",
  process: "Process",
  llm: "AI / LLM",
  decision: "Decision",
  validation: "Validation",
  human: "Human",
  database: "Database",
  output: "Output",
};

/** Framed architecture node with left target / right source handles. */
function WorkflowNodeComponent({ data }: NodeProps) {
  const node = data as WorkflowNodeData;
  const className = [
    "workflow-node",
    `workflow-node--${node.kind}`,
    node.selected ? "workflow-node--selected" : "",
    node.dimmed ? "workflow-node--dimmed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className} aria-label={`${KIND_LABEL[node.kind]}: ${node.label}`}>
      <Handle type="target" position={Position.Left} className="workflow-node__handle" />
      <p className="workflow-node__kind">{KIND_LABEL[node.kind]}</p>
      <p className="workflow-node__label">{node.shortLabel}</p>
      <Handle type="source" position={Position.Right} className="workflow-node__handle" />
    </div>
  );
}

export default memo(WorkflowNodeComponent);
