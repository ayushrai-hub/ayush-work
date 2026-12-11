/**
 * Full-screen accessible explorer for a workflow document.
 *
 * Lazy-loaded. Locks body scroll, traps focus, closes on Escape / Close.
 * Canvas supports zoom, pan, fit, and reset; selecting a node opens a detail
 * panel with purpose, I/O, and GitHub paths.
 *
 * Connects to:
 * - WorkflowPreview / FeaturedProjectCard / ProductDetailPage
 * - WorkflowCanvas, WorkflowDocument
 */
import { lazy, Suspense, useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { WorkflowDocument, WorkflowStageNode } from "../../content/workflows/types";
import type { WorkflowCanvasHandle } from "./WorkflowCanvas";

const WorkflowCanvas = lazy(() => import("./WorkflowCanvas"));

/** Props for WorkflowExplorer. */
export interface WorkflowExplorerProps {
  open: boolean;
  onClose: () => void;
  workflow: WorkflowDocument;
}

/** Resolve a stage by id. */
function findStage(workflow: WorkflowDocument, id: string | null): WorkflowStageNode | undefined {
  if (!id) return undefined;
  return workflow.nodes.find((node) => node.id === id);
}

/** GitHub blob/tree URL for a path inside the RevenueRoles monorepo. */
function githubFileUrl(repoUrl: string, path: string): string {
  const clean = path.replace(/\/$/, "");
  const kind = path.endsWith("/") || !/\.[a-z0-9]+$/i.test(clean) ? "tree" : "blob";
  return `${repoUrl}/${kind}/main/${clean}`;
}

/** Full-screen workflow dialog. */
export default function WorkflowExplorer({ open, onClose, workflow }: WorkflowExplorerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<WorkflowCanvasHandle | null>(null);
  const titleId = useId();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = findStage(workflow, selectedId);

  useEffect(() => {
    if (!open) {
      setSelectedId(null);
      return;
    }
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      const target = returnFocusRef.current;
      if (target && target.isConnected) target.focus();
    };
  }, [open, onClose]);

  /** Keep Tab cycling inside the dialog. */
  function trapTab(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.hasAttribute("disabled"));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  const fit = useCallback(() => canvasRef.current?.fitView(), []);
  const zoomIn = useCallback(() => canvasRef.current?.zoomIn(), []);
  const zoomOut = useCallback(() => canvasRef.current?.zoomOut(), []);
  const reset = useCallback(() => canvasRef.current?.resetView(), []);

  if (!open) return null;

  return (
    <div
      className="workflow-explorer fixed inset-0 z-[110] flex items-stretch justify-center bg-ink/55 p-0 sm:p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="workflow-explorer__panel flex h-full w-full max-w-[min(100vw,90rem)] flex-col overflow-hidden border border-rule bg-paper sm:h-[min(92vh,56rem)] sm:rounded-sm"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={trapTab}
      >
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-rule px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
              System workflow
            </p>
            <h2 id={titleId} className="font-display text-xl text-ink sm:text-2xl">
              {workflow.title}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-ink-muted">{workflow.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {workflow.githubUrl ? (
              <a
                href={workflow.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-rule px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink"
              >
                GitHub ↗
              </a>
            ) : null}
            {workflow.liveUrl && (
              <a
                href={workflow.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-rule px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink"
              >
                Live ↗
              </a>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="border border-rule px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink"
              aria-label="Close workflow explorer"
            >
              Close
            </button>
          </div>
        </header>

        <div className="flex flex-wrap items-center gap-2 border-b border-rule px-4 py-2 sm:px-5">
          <ToolbarButton onClick={zoomIn} label="Zoom in" />
          <ToolbarButton onClick={zoomOut} label="Zoom out" />
          <ToolbarButton onClick={fit} label="Fit to screen" />
          <ToolbarButton onClick={reset} label="Reset view" />
          <span className="ml-auto hidden font-mono text-[0.65rem] text-ink-faint sm:inline">
            Click a node for implementation detail · Esc to close
          </span>
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)]">
          <div className="workflow-explorer__canvas relative min-h-[18rem] border-b border-rule lg:border-b-0 lg:border-r">
            <Suspense
              fallback={
                <p className="absolute inset-0 flex items-center justify-center font-mono text-xs text-ink-faint">
                  Loading diagram…
                </p>
              }
            >
              <WorkflowCanvas
                workflow={workflow}
                selectedId={selectedId}
                onSelect={setSelectedId}
                canvasRef={canvasRef}
              />
            </Suspense>
          </div>

          <aside className="workflow-explorer__detail overflow-y-auto p-4 sm:p-5" aria-live="polite">
            {selected ? (
              <StageDetail
                stage={selected}
                repoUrl={workflow.githubUrl}
                onClear={() => setSelectedId(null)}
              />
            ) : (
              <div>
                <p className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
                  Inspect a stage
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Select a node to see its purpose, inputs, outputs, and the repository paths that
                  implement it. Connected stages highlight on the canvas.
                </p>
              </div>
            )}
            <ol className="mt-5 space-y-1.5 border-t border-rule pt-4 font-mono text-xs text-ink-faint">
              {workflow.nodes.map((node) => (
                <li key={node.id}>
                  <button
                    type="button"
                    className={[
                      "text-left underline-offset-2 hover:text-accent hover:underline",
                      selectedId === node.id ? "text-accent" : "text-ink-muted",
                    ].join(" ")}
                    onClick={() => setSelectedId(node.id)}
                    aria-current={selectedId === node.id ? "true" : undefined}
                  >
                    {node.label}
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </div>
  );
}

/** Compact chrome control. */
function ToolbarButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border border-rule px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-ink-muted transition-colors hover:border-accent hover:text-ink"
    >
      {label}
    </button>
  );
}

/** Detail panel for one workflow stage. */
function StageDetail({
  stage,
  repoUrl,
  onClear,
}: {
  stage: WorkflowStageNode;
  repoUrl: string;
  onClear: () => void;
}) {
  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <p className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">{stage.kind}</p>
        <button
          type="button"
          onClick={onClear}
          className="font-mono text-[0.65rem] text-ink-faint underline-offset-2 hover:text-ink hover:underline"
        >
          Clear
        </button>
      </div>
      <h3 className="mt-1 font-display text-xl text-ink">{stage.label}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{stage.purpose}</p>

      <DetailList title="Inputs" items={stage.inputs} />
      <DetailList title="Outputs" items={stage.outputs} />
      <DetailList title="Implementation" items={stage.implementation} />

      {stage.note && (
        <p className="mt-4 border border-dashed border-rule bg-[color-mix(in_srgb,var(--accent)_6%,transparent)] p-3 text-xs leading-relaxed text-ink-muted">
          {stage.note}
        </p>
      )}

      {repoUrl && stage.githubPaths.length > 0 && (
        <div className="mt-5">
          <p className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">
            Source
          </p>
          <ul className="mt-2 space-y-1.5">
            {stage.githubPaths.map((path) => (
              <li key={path}>
                <a
                  href={githubFileUrl(repoUrl, path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-mono text-xs text-accent underline-offset-2 hover:underline"
                >
                  {path}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Labeled bullet list inside the detail panel. */
function DetailList({ title, items }: { title: string; items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-4">
      <p className="font-mono text-[0.65rem] uppercase tracking-wide text-ink-faint">{title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
