/**
 * Notion portfolio — archived Notion-based portfolio dump.
 */
import type { WorkflowDocument } from "../types";

/** Notes → Notion pages → public share → historical dump. */
export const notionPortfolioArchiveWorkflow: WorkflowDocument = {
  id: "notion-portfolio-archive",
  title: "Notion portfolio archive workflow",
  subtitle:
    "Earlier Notion-based portfolio kept as a historical content dump. No custom application runtime.",
  productSlug: "notion-portfolio-archive",
  githubUrl: "",
  liveUrl:
    "https://www.notion.so/Ayush-s-Portfolio-5d069b2fa8b64d7e8b939a0c9b946e7b",
  positions: {
    notes: { x: 0, y: 120 },
    notion: { x: 280, y: 120 },
    share: { x: 560, y: 120 },
    archive: { x: 840, y: 120 },
  },
  nodes: [
    {
      id: "notes",
      kind: "source",
      label: "Portfolio notes and case drafts",
      shortLabel: "Notes",
      purpose: "Early project write-ups and personal portfolio content authored in Notion.",
      inputs: ["Case drafts", "Bio and links"],
      outputs: ["Notion page content"],
      implementation: ["Manual writing in Notion"],
      githubPaths: [],
    },
    {
      id: "notion",
      kind: "process",
      label: "Notion workspace pages",
      shortLabel: "Notion",
      purpose: "Structures the portfolio as Notion database/pages.",
      inputs: ["Notes"],
      outputs: ["Notion portfolio structure"],
      implementation: ["Notion"],
      githubPaths: [],
    },
    {
      id: "share",
      kind: "output",
      label: "Public Notion share",
      shortLabel: "Shared page",
      purpose: "Publicly shared Notion portfolio URL for historical reference.",
      inputs: ["Notion portfolio structure"],
      outputs: ["Public Notion page"],
      implementation: ["Notion public share"],
      githubPaths: [],
    },
    {
      id: "archive",
      kind: "output",
      label: "Portfolio archive pointer",
      shortLabel: "Archive",
      purpose: "Listed on this site as an archived experiment / content dump.",
      inputs: ["Public Notion URL"],
      outputs: ["Archived project record"],
      implementation: ["projects.ts archive flag", "elsewhere / archive listings"],
      githubPaths: [],
    },
  ],
  edges: [
    { id: "e1", source: "notes", target: "notion", animated: true },
    { id: "e2", source: "notion", target: "share", animated: true },
    { id: "e3", source: "share", target: "archive", animated: true },
  ],
};
