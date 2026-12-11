/**
 * Back-compat re-exports for the RevenueRoles workflow pilot path.
 *
 * Prefer importing from `./registry` or `../content` (`getWorkflowBySlug`).
 */
export { revenuerolesWorkflow } from "./definitions/revenueroles";
export { getWorkflowBySlug, workflowDocuments, workflowSlugs } from "./registry";
export type {
  WorkflowDocument,
  WorkflowStageNode,
  WorkflowStageEdge,
  WorkflowNodeKind,
} from "./types";
