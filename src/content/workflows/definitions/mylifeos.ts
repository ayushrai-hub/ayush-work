/**
 * MyLifeOS — personal life/systems site experiment (thin public surface).
 */
import type { WorkflowDocument } from "../types";

/** Personal systems content → web site → life.ayushrai.site. */
export const mylifeosWorkflow: WorkflowDocument = {
  id: "mylifeos",
  title: "MyLifeOS system workflow",
  subtitle:
    "Personal life/systems site experiment, separate from the main portfolio. Public documentation is intentionally thin; this diagram stays limited to what is published.",
  productSlug: "mylifeos",
  githubUrl: "",
  liveUrl: "https://life.ayushrai.site/",
  positions: {
    systems: { x: 0, y: 120 },
    site: { x: 280, y: 120 },
    live: { x: 560, y: 120 },
  },
  nodes: [
    {
      id: "systems",
      kind: "source",
      label: "Personal systems content",
      shortLabel: "Systems notes",
      purpose: "Personal life/systems material maintained outside the main portfolio SSOT.",
      inputs: ["Personal system notes"],
      outputs: ["Site-ready content"],
      implementation: ["Separate personal experiment (not the main portfolio content layer)"],
      githubPaths: [],
    },
    {
      id: "site",
      kind: "process",
      label: "Web site experiment",
      shortLabel: "Web app",
      purpose: "Hosts the life/systems experiment as a standalone web surface.",
      inputs: ["Site-ready content"],
      outputs: ["Rendered pages"],
      implementation: ["Web stack (published as generic Web technologies)"],
      githubPaths: [],
      note: "Deeper runtime architecture is not publicly documented on this portfolio.",
    },
    {
      id: "live",
      kind: "output",
      label: "life.ayushrai.site",
      shortLabel: "Live site",
      purpose: "Public personal systems site, distinct from ayushrai.site.",
      inputs: ["Rendered pages"],
      outputs: ["Public personal site"],
      implementation: ["Hosted at life.ayushrai.site"],
      githubPaths: [],
    },
  ],
  edges: [
    { id: "e1", source: "systems", target: "site", animated: true },
    { id: "e2", source: "site", target: "live", animated: true },
  ],
};
