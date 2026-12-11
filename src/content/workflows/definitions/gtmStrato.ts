/**
 * GTM-Strato ICP Finder workflow — from published gtm/work/project records and visuals diagram.
 */
import type { WorkflowDocument } from "../types";

const REPO = "https://github.com/ayushrai-hub/GTM-Strato";

/** SSRF-safe extract → NVIDIA profile → deterministic score → platform filters. */
export const gtmStratoWorkflow: WorkflowDocument = {
  id: "gtm-strato-icp",
  title: "GTM-Strato system workflow",
  subtitle:
    "Local ICP Finder: SSRF-hardened website extraction, fact-vs-hypothesis grounding, deterministic fit scoring, and Apollo / Sales Nav / Clay filters.",
  productSlug: "gtm-strato",
  githubUrl: REPO,
  positions: {
    url: { x: 0, y: 120 },
    extract: { x: 260, y: 120 },
    nvidia: { x: 520, y: 40 },
    ground: { x: 520, y: 200 },
    score: { x: 780, y: 120 },
    filters: { x: 1040, y: 40 },
    sqlite: { x: 1040, y: 200 },
    ui: { x: 1300, y: 120 },
  },
  nodes: [
    {
      id: "url",
      kind: "source",
      label: "Company URL",
      shortLabel: "Company URL",
      purpose: "Public http/https company site on ports 80/443 only.",
      inputs: ["Operator-supplied company URL"],
      outputs: ["Candidate origin for extraction"],
      implementation: ["DNS resolution checked against private/loopback/reserved ranges"],
      githubPaths: ["icp-finder/website_extractor.py"],
    },
    {
      id: "extract",
      kind: "process",
      label: "Website extractor",
      shortLabel: "Extract pages",
      purpose:
        "Fetches up to five public pages with SSRF guards, respects robots.txt, does not execute JavaScript.",
      inputs: ["Verified public URL"],
      outputs: ["Delimited untrusted page text"],
      implementation: ["SSRF and DNS-rebinding guards", "No system proxy trust", "No JS execution"],
      githubPaths: ["icp-finder/website_extractor.py"],
    },
    {
      id: "nvidia",
      kind: "llm",
      label: "NVIDIA Build analysis",
      shortLabel: "NVIDIA Build",
      purpose:
        "Passes extracted text to NVIDIA Build to draft a company profile, ICP segments, and personas.",
      inputs: ["Delimited untrusted website text"],
      outputs: ["Draft profile fields", "Three ICP segments", "Buyer personas"],
      implementation: ["nvidia_client.py against integrate.api.nvidia.com"],
      githubPaths: ["icp-finder/nvidia_client.py"],
      note: "Requires a user-supplied NVIDIA_API_KEY for live inference.",
    },
    {
      id: "ground",
      kind: "validation",
      label: "Fact vs hypothesis",
      shortLabel: "Grounding",
      purpose:
        "Every profile field is labeled Website fact (with cited URL), Hypothesis, or Not found. Pricing is forced to Not found when no pricing text was extracted.",
      inputs: ["Model draft fields", "Extracted page evidence"],
      outputs: ["Grounded company profile"],
      implementation: ["Explicit evidence-state labels on every field"],
      githubPaths: ["icp-finder/"],
    },
    {
      id: "score",
      kind: "process",
      label: "Deterministic scorer",
      shortLabel: "Fit score",
      purpose:
        "Local 0–100 fit score: Evidence 30%, Problem Fit 25%, Buying Triggers 15%, Reachability 15%, Commercial Clarity 15%. Never produced by an LLM prompt.",
      inputs: ["Grounded profile", "ICP segment"],
      outputs: ["0–100 fit score with component breakdown"],
      implementation: ["scoring_engine.py"],
      githubPaths: ["icp-finder/scoring_engine.py"],
    },
    {
      id: "filters",
      kind: "output",
      label: "Platform filters",
      shortLabel: "Filters",
      purpose: "Generates ready-to-use prospecting filters for Apollo.io, LinkedIn Sales Navigator, and Clay.",
      inputs: ["Scored ICP segments"],
      outputs: ["Apollo / Sales Nav / Clay filter definitions"],
      implementation: ["Platform filter generators per run"],
      githubPaths: ["icp-finder/"],
    },
    {
      id: "sqlite",
      kind: "database",
      label: "SQLite run store",
      shortLabel: "SQLite",
      purpose: "Persists ICP Finder runs locally.",
      inputs: ["Run artifacts"],
      outputs: ["data/icp_finder.sqlite"],
      implementation: ["Local SQLite persistence"],
      githubPaths: ["icp-finder/data/"],
    },
    {
      id: "ui",
      kind: "output",
      label: "Streamlit workbench",
      shortLabel: "Streamlit UI",
      purpose: "Local operator UI for running extraction, review, scoring, and filter export.",
      inputs: ["Pipeline results"],
      outputs: ["Interactive local session"],
      implementation: ["Python 3.11+ Streamlit app"],
      githubPaths: ["icp-finder/"],
      note: "Local tool only; does not render client-side JS SPAs on target sites.",
    },
  ],
  edges: [
    { id: "e1", source: "url", target: "extract", animated: true },
    { id: "e2", source: "extract", target: "nvidia", label: "text", animated: true },
    { id: "e3", source: "extract", target: "ground", label: "evidence", animated: true },
    { id: "e4", source: "nvidia", target: "ground", animated: true },
    { id: "e5", source: "ground", target: "score", animated: true },
    { id: "e6", source: "score", target: "filters", animated: true },
    { id: "e7", source: "score", target: "sqlite", label: "persist", animated: true },
    { id: "e8", source: "filters", target: "ui", animated: true },
    { id: "e9", source: "sqlite", target: "ui", animated: true },
  ],
};
