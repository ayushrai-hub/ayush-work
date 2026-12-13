/**
 * Compact “Explore system workflow ↗” control for eligible project/product slugs.
 *
 * Renders nothing when no verified workflow exists. Lazy-loads the explorer modal
 * on first open so React Flow is not on the critical path.
 *
 * Connects to:
 * - FeaturedProjectCard, ProductDetailPage, WorkDetailPage, GtmPage
 * - getWorkflowBySlug from content/workflows/registry
 */
import { lazy, Suspense, useCallback, useState } from "react";
import { getWorkflowBySlug } from "../../content/workflows/registry";

const WorkflowExplorer = lazy(() => import("./WorkflowExplorer"));

/** Props for WorkflowExploreButton. */
export interface WorkflowExploreButtonProps {
  /** Product, project, or work slug. */
  slug: string;
  /** Extra classes (e.g. featured-case__action). */
  className?: string;
}

/** Single compact CTA that opens the shared workflow explorer. */
export default function WorkflowExploreButton({
  slug,
  className = "btn-action btn-architecture",
}: WorkflowExploreButtonProps) {
  const workflow = getWorkflowBySlug(slug);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  if (!workflow) return null;

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
        aria-label={`Explore system workflow for ${workflow.title}`}
      >
        Explore system workflow ↗
      </button>
      {open && (
        <Suspense fallback={null}>
          <WorkflowExplorer open={open} onClose={close} workflow={workflow} />
        </Suspense>
      )}
    </>
  );
}
