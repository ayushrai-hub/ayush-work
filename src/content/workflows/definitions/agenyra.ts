/**
 * AGENYRA — implemented public site + waitlist only (matching/distribution planned, omitted).
 */
import type { WorkflowDocument } from "../types";

const REPO = "https://github.com/ayushrai-hub/AGENYRA_product";

/** Builder profile fields → taxonomy → waitlist store → public site. */
export const agenyraWorkflow: WorkflowDocument = {
  id: "agenyra",
  title: "AGENYRA system workflow",
  subtitle:
    "Implemented public surface: structured product stage vocabulary and an RLS-backed waitlist. Distribution and intent matching remain planned.",
  productSlug: "agenyra",
  githubUrl: REPO,
  liveUrl: "https://agenyra.space/",
  positions: {
    submit: { x: 0, y: 120 },
    profile: { x: 260, y: 120 },
    taxonomy: { x: 520, y: 120 },
    waitlist: { x: 780, y: 120 },
    site: { x: 1040, y: 120 },
  },
  nodes: [
    {
      id: "submit",
      kind: "source",
      label: "Builder submission",
      shortLabel: "Submission",
      purpose: "Builder enters waitlist / product interest on the public site.",
      inputs: ["Public form fields"],
      outputs: ["Waitlist submission"],
      implementation: ["Next.js public forms"],
      githubPaths: [],
    },
    {
      id: "profile",
      kind: "process",
      label: "Structured product profile",
      shortLabel: "Profile model",
      purpose:
        "Represents products with explicit fields such as task, inputs, outputs, runtime, cost, and verification state.",
      inputs: ["Builder-described product attributes"],
      outputs: ["Structured product representation"],
      implementation: ["Stage vocabulary: building, experimental, exploring, planned, research"],
      githubPaths: [],
    },
    {
      id: "taxonomy",
      kind: "process",
      label: "Shared taxonomy",
      shortLabel: "Taxonomy",
      purpose: "Classifies structured profiles for comparison on the experimental internal model.",
      inputs: ["Structured profiles"],
      outputs: ["Taxonomy labels"],
      implementation: ["Shared taxonomy classification"],
      githubPaths: [],
      note: "Structured field comparison is an experimental internal build.",
    },
    {
      id: "waitlist",
      kind: "database",
      label: "Supabase waitlist",
      shortLabel: "Waitlist DB",
      purpose: "RLS-backed waitlist storage for the public site.",
      inputs: ["Validated submissions"],
      outputs: ["Persisted waitlist rows"],
      implementation: ["Supabase with row-level security"],
      githubPaths: [],
    },
    {
      id: "site",
      kind: "output",
      label: "Public Next.js site",
      shortLabel: "agenyra.space",
      purpose: "Public Next.js surface explaining the stage model and capturing waitlist interest.",
      inputs: ["Content + waitlist API"],
      outputs: ["Public marketing / waitlist UI"],
      implementation: ["Next.js deployment"],
      githubPaths: [],
      note: "Distribution surfaces, intent matching, and agent placement are planned/research — not operational nodes here.",
    },
  ],
  edges: [
    { id: "e1", source: "submit", target: "profile", animated: true },
    { id: "e2", source: "profile", target: "taxonomy", animated: true },
    { id: "e3", source: "submit", target: "waitlist", animated: true },
    { id: "e4", source: "taxonomy", target: "site", animated: true },
    { id: "e5", source: "waitlist", target: "site", animated: true },
  ],
};
