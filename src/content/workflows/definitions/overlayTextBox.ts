/**
 * Overlay Text Box — Manifest V3 Chrome extension input overlay.
 */
import type { WorkflowDocument } from "../types";

const REPO = "https://github.com/ayushrai-hub/overlay-text-box-extension";

/** Page field → overlay UI → controlled input injection. */
export const overlayTextBoxWorkflow: WorkflowDocument = {
  id: "overlay-text-box",
  title: "Overlay Text Box workflow",
  subtitle:
    "Chrome Manifest V3 extension for overlay typing into page fields during testing, demos, and controlled input.",
  productSlug: "overlay-text-box",
  githubUrl: REPO,
  positions: {
    page: { x: 0, y: 120 },
    content: { x: 280, y: 120 },
    overlay: { x: 560, y: 120 },
    inject: { x: 840, y: 120 },
  },
  nodes: [
    {
      id: "page",
      kind: "source",
      label: "Host page fields",
      shortLabel: "Page fields",
      purpose: "Target input elements on the active browser tab.",
      inputs: ["DOM input / editable fields"],
      outputs: ["Field references"],
      implementation: ["Content-script access to page DOM"],
      githubPaths: [],
    },
    {
      id: "content",
      kind: "process",
      label: "Content script",
      shortLabel: "Content script",
      purpose: "MV3 content script bridges the page and the extension overlay.",
      inputs: ["Field references", "Extension messages"],
      outputs: ["Overlay mount targets"],
      implementation: ["Chrome Extension Manifest V3"],
      githubPaths: [],
    },
    {
      id: "overlay",
      kind: "process",
      label: "Overlay text UI",
      shortLabel: "Overlay UI",
      purpose: "HTML/JS overlay for typing without depending on the page's native field UX.",
      inputs: ["User keystrokes"],
      outputs: ["Buffered overlay text"],
      implementation: ["JavaScript + HTML overlay"],
      githubPaths: [],
    },
    {
      id: "inject",
      kind: "output",
      label: "Controlled injection",
      shortLabel: "Inject text",
      purpose: "Writes overlay text into the selected page field for demos and controlled testing.",
      inputs: ["Buffered overlay text", "Target field"],
      outputs: ["Updated page field value"],
      implementation: ["Programmatic field updates"],
      githubPaths: [],
    },
  ],
  edges: [
    { id: "e1", source: "page", target: "content", animated: true },
    { id: "e2", source: "content", target: "overlay", animated: true },
    { id: "e3", source: "overlay", target: "inject", animated: true },
    { id: "e4", source: "content", target: "inject", label: "target", animated: true },
  ],
};
