/**
 * Shiksha-Mitra — peer learning platform (early; no scale/retention claims).
 */
import type { WorkflowDocument } from "../types";

const REPO = "https://github.com/ayushrai-hub/Shiksha-Mitra";

/** Peer resources → app → Firebase/MongoDB → acknowledgement UI. */
export const shikshaMitraWorkflow: WorkflowDocument = {
  id: "shiksha-mitra",
  title: "Shiksha-Mitra system workflow",
  subtitle:
    "Collaborative learning experiment: peers share resources and acknowledge progress. Not a full LMS; scale and retention are not claimed.",
  productSlug: "shiksha-mitra",
  githubUrl: REPO,
  liveUrl: "https://shiksha-mitra.vercel.app/",
  positions: {
    peers: { x: 0, y: 40 },
    resources: { x: 0, y: 200 },
    app: { x: 280, y: 120 },
    firebase: { x: 560, y: 40 },
    mongo: { x: 560, y: 200 },
    ui: { x: 840, y: 120 },
  },
  nodes: [
    {
      id: "peers",
      kind: "source",
      label: "Peer learners",
      shortLabel: "Peers",
      purpose: "Students and career learners who share and acknowledge progress.",
      inputs: ["Peer accounts / sessions"],
      outputs: ["Participation actions"],
      implementation: ["Community education experiment framing"],
      githubPaths: [],
    },
    {
      id: "resources",
      kind: "source",
      label: "Shared learning resources",
      shortLabel: "Resources",
      purpose: "Materials exchanged among peers without pretending to be a course catalog LMS.",
      inputs: ["Resource submissions"],
      outputs: ["Shared resource records"],
      implementation: ["Resource-sharing flows"],
      githubPaths: [],
    },
    {
      id: "app",
      kind: "process",
      label: "Next.js application",
      shortLabel: "Next.js",
      purpose: "Full-stack TypeScript UI for mentorship-friendly peer exchanges.",
      inputs: ["Peer actions", "Resources"],
      outputs: ["Application requests / screens"],
      implementation: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      githubPaths: [],
    },
    {
      id: "firebase",
      kind: "database",
      label: "Firebase backend pieces",
      shortLabel: "Firebase",
      purpose: "Backend services used in the early platform stack.",
      inputs: ["App writes / auth-oriented flows"],
      outputs: ["Persisted Firebase state"],
      implementation: ["Firebase"],
      githubPaths: [],
      note: "Exact Firebase product split is not over-specified beyond published stack.",
    },
    {
      id: "mongo",
      kind: "database",
      label: "MongoDB store",
      shortLabel: "MongoDB",
      purpose: "Document store for early platform data where used.",
      inputs: ["Structured peer / resource records"],
      outputs: ["Persisted documents"],
      implementation: ["MongoDB"],
      githubPaths: [],
    },
    {
      id: "ui",
      kind: "output",
      label: "Public peer platform UI",
      shortLabel: "Live app",
      purpose: "Early public app for acknowledgement and resource exchange.",
      inputs: ["App + stores"],
      outputs: ["Visitor/peer-facing UI"],
      implementation: ["Vercel deployment"],
      githubPaths: [],
      note: "Scale and retention claims are intentionally omitted.",
    },
  ],
  edges: [
    { id: "e1", source: "peers", target: "app", animated: true },
    { id: "e2", source: "resources", target: "app", animated: true },
    { id: "e3", source: "app", target: "firebase", animated: true },
    { id: "e4", source: "app", target: "mongo", animated: true },
    { id: "e5", source: "firebase", target: "ui", animated: true },
    { id: "e6", source: "mongo", target: "ui", animated: true },
  ],
};
