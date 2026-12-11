/**
 * Super.site personal page — archived no-code link home.
 */
import type { WorkflowDocument } from "../types";

/** Profile links → Super.site builder → public page → archive pointer. */
export const superSiteArchiveWorkflow: WorkflowDocument = {
  id: "super-site-archive",
  title: "Super.site archive workflow",
  subtitle:
    "Earlier personal site / link home on Super.site. Kept as an archive pointer — no custom application architecture.",
  productSlug: "super-site-archive",
  githubUrl: "",
  liveUrl: "https://ayush-rai.super.site/",
  positions: {
    links: { x: 0, y: 120 },
    builder: { x: 280, y: 120 },
    page: { x: 560, y: 120 },
    archive: { x: 840, y: 120 },
  },
  nodes: [
    {
      id: "links",
      kind: "source",
      label: "Personal links and bio",
      shortLabel: "Links",
      purpose: "Profile links and short bio for a personal landing page.",
      inputs: ["URLs", "Bio copy"],
      outputs: ["Link-home content"],
      implementation: ["Manual content curation"],
      githubPaths: [],
    },
    {
      id: "builder",
      kind: "process",
      label: "Super.site no-code builder",
      shortLabel: "Super.site",
      purpose: "No-code hosting and page composition on Super.site.",
      inputs: ["Link-home content"],
      outputs: ["Configured Super.site page"],
      implementation: ["No-code Super.site"],
      githubPaths: [],
    },
    {
      id: "page",
      kind: "output",
      label: "Public personal page",
      shortLabel: "Public page",
      purpose: "Earlier personal site at ayush-rai.super.site.",
      inputs: ["Configured page"],
      outputs: ["Public link home"],
      implementation: ["Super.site hosting"],
      githubPaths: [],
    },
    {
      id: "archive",
      kind: "output",
      label: "Portfolio archive pointer",
      shortLabel: "Archive",
      purpose: "Retained on this portfolio as a historical pointer, not an active product.",
      inputs: ["Public page URL"],
      outputs: ["Archived project record"],
      implementation: ["projects.ts archive flag", "elsewhere / archive listings"],
      githubPaths: [],
    },
  ],
  edges: [
    { id: "e1", source: "links", target: "builder", animated: true },
    { id: "e2", source: "builder", target: "page", animated: true },
    { id: "e3", source: "page", target: "archive", animated: true },
  ],
};
