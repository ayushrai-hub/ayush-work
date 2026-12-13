/**
 * React Flow canvas for a WorkflowDocument: custom nodes, labeled edges,
 * neighbor highlighting, and imperative fit/zoom/reset handles.
 *
 * Connects to:
 * - WorkflowExplorer
 * - WorkflowNode
 * - @xyflow/react
 */
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Edge,
  type Node,
  type NodeMouseHandler,
} from "@xyflow/react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  type MutableRefObject,
} from "react";
import type { WorkflowDocument } from "../../content/workflows/types";
import WorkflowNode, { type WorkflowNodeData } from "./WorkflowNode";
import "@xyflow/react/dist/style.css";

const nodeTypes = { workflow: WorkflowNode };

/** Imperative viewport controls exposed to the explorer chrome. */
export interface WorkflowCanvasHandle {
  fitView: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
}

/** Props for WorkflowCanvas. */
export interface WorkflowCanvasProps {
  workflow: WorkflowDocument;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  canvasRef?: MutableRefObject<WorkflowCanvasHandle | null>;
}

/** Build RF nodes from the content document and selection state. */
function buildNodes(
  workflow: WorkflowDocument,
  selectedId: string | null,
  neighborIds: Set<string>,
): Node[] {
  return workflow.nodes.map((stage) => {
    const position = workflow.positions[stage.id] ?? { x: 0, y: 0 };
    const selected = selectedId === stage.id;
    const dimmed = Boolean(selectedId) && !selected && !neighborIds.has(stage.id);
    const data: WorkflowNodeData = {
      kind: stage.kind,
      label: stage.label,
      shortLabel: stage.shortLabel,
      selected,
      dimmed,
    };
    return {
      id: stage.id,
      type: "workflow",
      position,
      data,
      selectable: true,
      draggable: false,
    };
  });
}

/** Build RF edges with optional emphasis for the selected path. */
function buildEdges(
  workflow: WorkflowDocument,
  selectedId: string | null,
  neighborIds: Set<string>,
): Edge[] {
  return workflow.edges.map((edge) => {
    const onPath =
      !selectedId ||
      edge.source === selectedId ||
      edge.target === selectedId ||
      (neighborIds.has(edge.source) && neighborIds.has(edge.target));
    return {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
      animated: edge.animated && onPath,
      className: onPath ? "workflow-edge" : "workflow-edge workflow-edge--dimmed",
      labelStyle: { fill: "var(--ink-muted)", fontSize: 10, fontFamily: "IBM Plex Mono, monospace" },
      labelBgStyle: { fill: "var(--bg-elevated)", fillOpacity: 0.92 },
      labelBgPadding: [4, 6] as [number, number],
      style: {
        stroke: onPath
          ? "color-mix(in srgb, var(--accent) 55%, var(--rule))"
          : "color-mix(in srgb, var(--rule) 70%, transparent)",
        strokeWidth: onPath ? 1.5 : 1,
      },
    };
  });
}

/** Neighbor set for the selected node (self + adjacent). */
function neighborsOf(workflow: WorkflowDocument, selectedId: string | null): Set<string> {
  const set = new Set<string>();
  if (!selectedId) return set;
  set.add(selectedId);
  for (const edge of workflow.edges) {
    if (edge.source === selectedId) set.add(edge.target);
    if (edge.target === selectedId) set.add(edge.source);
  }
  return set;
}

/** Inner canvas wired to React Flow instance methods. */
const WorkflowCanvasInner = forwardRef<WorkflowCanvasHandle, WorkflowCanvasProps>(
  function WorkflowCanvasInner({ workflow, selectedId, onSelect }, ref) {
    const { fitView, zoomIn, zoomOut, setViewport } = useReactFlow();
    const neighborIds = useMemo(() => neighborsOf(workflow, selectedId), [workflow, selectedId]);
    const [nodes, setNodes, onNodesChange] = useNodesState(
      buildNodes(workflow, selectedId, neighborIds),
    );
    const [edges, setEdges, onEdgesChange] = useEdgesState(
      buildEdges(workflow, selectedId, neighborIds),
    );

    useEffect(() => {
      setNodes(buildNodes(workflow, selectedId, neighborIds));
      setEdges(buildEdges(workflow, selectedId, neighborIds));
    }, [workflow, selectedId, neighborIds, setNodes, setEdges]);

    useImperativeHandle(
      ref,
      () => ({
        fitView: () => {
          void fitView({ padding: 0.18, duration: 200 });
        },
        zoomIn: () => {
          void zoomIn({ duration: 160 });
        },
        zoomOut: () => {
          void zoomOut({ duration: 160 });
        },
        resetView: () => {
          void setViewport({ x: 40, y: 40, zoom: 0.85 }, { duration: 200 });
        },
      }),
      [fitView, zoomIn, zoomOut, setViewport],
    );

    useEffect(() => {
      const id = window.setTimeout(() => {
        void fitView({ padding: 0.18, duration: 0 });
      }, 40);
      return () => window.clearTimeout(id);
    }, [fitView, workflow.id]);

    const onNodeClick: NodeMouseHandler = useCallback(
      (_event, node) => {
        onSelect(node.id === selectedId ? null : node.id);
      },
      [onSelect, selectedId],
    );

    const onPaneClick = useCallback(() => onSelect(null), [onSelect]);

    return (
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable
        panOnScroll
        zoomOnScroll
        minZoom={0.35}
        maxZoom={1.6}
        proOptions={{ hideAttribution: true }}
        className="workflow-canvas__flow"
      >
        <Background
          gap={18}
          size={1}
          color="color-mix(in srgb, var(--ink) 12%, transparent)"
        />
        <Controls showInteractive={false} className="workflow-canvas__controls" />
        <MiniMap
          pannable
          zoomable
          className="workflow-canvas__minimap"
          nodeColor={(n) => {
            const kind = (n.data as WorkflowNodeData | undefined)?.kind;
            const root = getComputedStyle(document.documentElement);
            const token = (name: string, fallback: string) => {
              const value = root.getPropertyValue(name).trim();
              return value || fallback;
            };
            if (kind === "source") return token("--workflow-minimap-source", "#c5d4e0");
            if (kind === "llm") return token("--workflow-minimap-llm", "#d4cce0");
            if (kind === "decision") return token("--workflow-minimap-decision", "#e4d4b8");
            if (kind === "validation") return token("--workflow-minimap-validation", "#c5d9c8");
            if (kind === "human") return token("--workflow-minimap-human", "#e6cfb8");
            if (kind === "database") return token("--workflow-minimap-database", "#c8c9cc");
            if (kind === "output") return token("--workflow-minimap-output", "#b7cfc0");
            return token("--bg-elevated", "#faf9f7");
          }}
        />
      </ReactFlow>
    );
  },
);

/** Provider-wrapped workflow canvas. */
export default function WorkflowCanvas({
  workflow,
  selectedId,
  onSelect,
  canvasRef,
}: WorkflowCanvasProps) {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner
        ref={canvasRef}
        workflow={workflow}
        selectedId={selectedId}
        onSelect={onSelect}
      />
    </ReactFlowProvider>
  );
}
