/**
 * Shared types for interactive system workflow diagrams.
 *
 * Workflow data stays separate from React Flow rendering. Only stages verified
 * in published portfolio content and/or public repositories belong here.
 *
 * Connects to:
 * - Individual definitions under src/content/workflows/definitions/
 * - WorkflowCanvas, WorkflowNode, WorkflowExplorer
 */

/** Visual / semantic role of a workflow node. */
export type WorkflowNodeKind =
  | "source"
  | "process"
  | "llm"
  | "decision"
  | "validation"
  | "human"
  | "database"
  | "output";

/** One stage in a product or project pipeline. */
export interface WorkflowStageNode {
  id: string;
  kind: WorkflowNodeKind;
  label: string;
  shortLabel: string;
  purpose: string;
  inputs: readonly string[];
  outputs: readonly string[];
  implementation: readonly string[];
  /** Paths relative to the project's public GitHub repository root. */
  githubPaths: readonly string[];
  /** Honest limits or dual-implementation notes. */
  note?: string;
}

/** Directed edge between stages. */
export interface WorkflowStageEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
}

/** Full workflow document for one slug. */
export interface WorkflowDocument {
  id: string;
  title: string;
  subtitle: string;
  /** Matches product, project, or work slug used on the site. */
  productSlug: string;
  /** Public GitHub repo when one exists; empty string hides the source link. */
  githubUrl: string;
  liveUrl?: string;
  nodes: readonly WorkflowStageNode[];
  edges: readonly WorkflowStageEdge[];
  /** Canvas positions keyed by node id. */
  positions: Record<string, { x: number; y: number }>;
}
