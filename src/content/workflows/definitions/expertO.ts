/**
 * Expert-O — studio / collective marketing site (no fabricated delivery metrics).
 */
import type { WorkflowDocument } from "../types";

/** Studio narrative → Next.js UI → motion/3D accents → Vercel. */
export const expertOWorkflow: WorkflowDocument = {
  id: "expert-o",
  title: "Expert-O system workflow",
  subtitle:
    "Studio presence site: mission, services, portfolio framing, and recruitment narrative. Motion and Three.js accents support hierarchy; no national-scale impact claims.",
  productSlug: "expert-o",
  githubUrl: "",
  liveUrl: "https://expert-o.vercel.app/",
  positions: {
    narrative: { x: 0, y: 120 },
    app: { x: 280, y: 120 },
    motion: { x: 560, y: 40 },
    three: { x: 560, y: 200 },
    deploy: { x: 840, y: 120 },
  },
  nodes: [
    {
      id: "narrative",
      kind: "source",
      label: "Studio narrative and services",
      shortLabel: "Narrative",
      purpose:
        "Mission, services, thought-leadership framing, and hiring copy for an interdisciplinary collective.",
      inputs: ["Studio positioning", "Service descriptions", "Recruitment narrative"],
      outputs: ["Page content model"],
      implementation: ["Editorial positioning (honest stage, no unverified speed claims)"],
      githubPaths: [],
    },
    {
      id: "app",
      kind: "process",
      label: "Next.js + React app",
      shortLabel: "Next.js",
      purpose: "TypeScript UI that hosts the studio operating-system style site.",
      inputs: ["Page content model"],
      outputs: ["Interactive site screens"],
      implementation: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      githubPaths: [],
    },
    {
      id: "motion",
      kind: "process",
      label: "Framer Motion accents",
      shortLabel: "Motion",
      purpose: "Motion used to reinforce hierarchy, not substitute for clarity.",
      inputs: ["UI screens"],
      outputs: ["Animated transitions"],
      implementation: ["Framer Motion"],
      githubPaths: [],
    },
    {
      id: "three",
      kind: "process",
      label: "Three.js accents",
      shortLabel: "Three.js",
      purpose: "Selective 3D accents where they earn their place in the layout.",
      inputs: ["UI screens"],
      outputs: ["3D visual accents"],
      implementation: ["Three.js"],
      githubPaths: [],
    },
    {
      id: "deploy",
      kind: "output",
      label: "Public studio site",
      shortLabel: "Vercel site",
      purpose: "Live collective / studio presence at expert-o.vercel.app.",
      inputs: ["App + visual layers"],
      outputs: ["Public marketing site"],
      implementation: ["Vercel hosting"],
      githubPaths: [],
      note: "Treat as studio presence, not proof of delivery multipliers or national-scale impact.",
    },
  ],
  edges: [
    { id: "e1", source: "narrative", target: "app", animated: true },
    { id: "e2", source: "app", target: "motion", animated: true },
    { id: "e3", source: "app", target: "three", animated: true },
    { id: "e4", source: "motion", target: "deploy", animated: true },
    { id: "e5", source: "three", target: "deploy", animated: true },
  ],
};
