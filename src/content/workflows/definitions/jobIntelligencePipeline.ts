/**
 * Job intelligence and lead-generation pipeline — stages from the published case study.
 *
 * No public repository is linked, so nodes carry no file paths. The diagram describes
 * the operating workflow on the case study, not a second product.
 *
 * Connects to: workflows/registry.ts
 */
import type { WorkflowDocument } from "../types";

/** Acquire → qualify → enrich → research → verify → prioritize. */
export const jobIntelligencePipelineWorkflow: WorkflowDocument = {
  id: "job-intelligence-pipeline",
  title: "Job intelligence pipeline",
  subtitle:
    "Turn multi-source job postings into ICP-qualified company records, decision-maker research, and a prioritized next action.",
  productSlug: "job-intelligence-pipeline",
  githubUrl: "",
  positions: {
    sources: { x: 0, y: 120 },
    acquire: { x: 280, y: 120 },
    icp: { x: 560, y: 120 },
    company: { x: 840, y: 40 },
    people: { x: 840, y: 220 },
    verify: { x: 1120, y: 120 },
    score: { x: 1400, y: 120 },
    pipeline: { x: 1680, y: 120 },
  },
  nodes: [
    {
      id: "sources",
      kind: "source",
      label: "Hiring platforms",
      shortLabel: "Sources",
      purpose:
        "Job opportunities from Greenhouse, Lever, Ashby, YC Jobs, and Himalayas.",
      inputs: ["Public hiring boards and platform APIs"],
      outputs: ["Raw job opportunities"],
      implementation: ["APIs, automated workflows, and custom scripts"],
      githubPaths: [],
      note: "A public repository URL is not published for this pipeline.",
    },
    {
      id: "acquire",
      kind: "process",
      label: "Multi-source acquisition",
      shortLabel: "Acquire",
      purpose: "Collects opportunities from the sources into one working table.",
      inputs: ["Raw postings"],
      outputs: ["Normalized opportunity rows"],
      implementation: ["Python and JavaScript collection steps", "Google Sheets as a working table"],
      githubPaths: [],
    },
    {
      id: "icp",
      kind: "validation",
      label: "ICP qualification",
      shortLabel: "ICP",
      purpose:
        "Checks role, technical skills, experience, compensation, and location against the Ideal Customer Profile before enrichment.",
      inputs: ["Opportunity rows", "ICP criteria"],
      outputs: ["Fit / pass decisions"],
      implementation: ["Qualification rules applied before company research"],
      githubPaths: [],
    },
    {
      id: "company",
      kind: "process",
      label: "Company enrichment",
      shortLabel: "Company",
      purpose:
        "Adds industry, employee size, funding stage, business context, technology stack, and the hiring requirement.",
      inputs: ["Qualified opportunities"],
      outputs: ["Enriched company fields"],
      implementation: ["Clay and AI-assisted research steps", "Grokbot for drafted research"],
      githubPaths: [],
    },
    {
      id: "people",
      kind: "process",
      label: "Decision-maker research",
      shortLabel: "People",
      purpose:
        "Identifies founders, hiring managers, and recruiters, plus engagement paths from LinkedIn, X, and available contact details.",
      inputs: ["Qualified companies"],
      outputs: ["Named people and contact paths"],
      implementation: ["Clay enrichment", "Email verification where a contact is present"],
      githubPaths: [],
    },
    {
      id: "verify",
      kind: "validation",
      label: "Verification tracking",
      shortLabel: "Verify",
      purpose:
        "Records source attribution, a last-verified time, and the validation method on enriched fields.",
      inputs: ["Company and people fields"],
      outputs: ["Attributed, dated fields"],
      implementation: ["Verification columns on the working records"],
      githubPaths: [],
    },
    {
      id: "score",
      kind: "decision",
      label: "Fit score and tier",
      shortLabel: "Prioritize",
      purpose: "Assigns a fit score, a priority tier, and a recommended next action.",
      inputs: ["Verified company and people records"],
      outputs: ["Ranked opportunities"],
      implementation: ["Priority fields on the pipeline table"],
      githubPaths: [],
    },
    {
      id: "pipeline",
      kind: "output",
      label: "Actionable pipeline",
      shortLabel: "Pipeline",
      purpose:
        "Holds the company and opportunity database used for B2B prospecting, recruitment intelligence, and account-based follow-up.",
      inputs: ["Scored records"],
      outputs: ["Prioritized pipeline in Google Sheets and HubSpot"],
      implementation: ["Sheets and HubSpot as the working system of record"],
      githubPaths: [],
      note: "Operating workflow. This site does not host the private dataset.",
    },
  ],
  edges: [
    { id: "e1", source: "sources", target: "acquire", animated: true },
    { id: "e2", source: "acquire", target: "icp", animated: true },
    { id: "e3", source: "icp", target: "company", animated: true },
    { id: "e4", source: "icp", target: "people", animated: true },
    { id: "e5", source: "company", target: "verify", animated: true },
    { id: "e6", source: "people", target: "verify", animated: true },
    { id: "e7", source: "verify", target: "score", animated: true },
    { id: "e8", source: "score", target: "pipeline", animated: true },
  ],
};
