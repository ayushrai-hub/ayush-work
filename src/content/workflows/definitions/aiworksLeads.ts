/**
 * AIworks Lead Qualification Pipeline — zero-dep CLI from gtm/project records.
 */
import type { WorkflowDocument } from "../types";

const REPO = "https://github.com/ayushrai-hub/leads";

/** CSV in → rules → identity → immutable run folder. */
export const aiworksLeadsWorkflow: WorkflowDocument = {
  id: "aiworks-leads",
  title: "AIworks Leads system workflow",
  subtitle:
    "Zero-dependency Python CLI that qualifies researched lead sheets with mandatory source URLs, phone hygiene, and cross-run deduplication.",
  productSlug: "aiworks-leads",
  githubUrl: REPO,
  positions: {
    csv: { x: 0, y: 120 },
    backup: { x: 260, y: 120 },
    schema: { x: 520, y: 120 },
    rules: { x: 780, y: 40 },
    phone: { x: 780, y: 200 },
    identity: { x: 1040, y: 120 },
    store: { x: 1300, y: 40 },
    export: { x: 1300, y: 200 },
  },
  nodes: [
    {
      id: "csv",
      kind: "source",
      label: "Researched CSV batch",
      shortLabel: "CSV batch",
      purpose:
        "Operator-supplied researched lead spreadsheet. Mandatory fields require public *_source_url columns.",
      inputs: ["CSV rows with source URL columns"],
      outputs: ["Candidate lead rows"],
      implementation: ["Does not crawl source URLs or ping SMTP"],
      githubPaths: [],
    },
    {
      id: "backup",
      kind: "process",
      label: "Pre-run SQLite backup",
      shortLabel: "Backup",
      purpose: "Backs up the observation database before every run.",
      inputs: ["Existing SQLite store"],
      outputs: ["Snapshot under data/backups/"],
      implementation: ["store.py automatic pre-run backup"],
      githubPaths: ["aiworks_leads/store.py"],
    },
    {
      id: "schema",
      kind: "validation",
      label: "Schema & column check",
      shortLabel: "Schema check",
      purpose: "Validates required columns and structure before qualification.",
      inputs: ["CSV batch", "Backup complete"],
      outputs: ["Rows eligible for rule evaluation"],
      implementation: ["Column checks before rules"],
      githubPaths: ["aiworks_leads/"],
    },
    {
      id: "rules",
      kind: "validation",
      label: "Qualification rules",
      shortLabel: "Rules",
      purpose:
        "Deterministic checks for seniority, industry scope, non-India geography, and corporate email domain match.",
      inputs: ["Validated rows"],
      outputs: ["Pass / research_only / reject decisions"],
      implementation: ["rules.py"],
      githubPaths: ["aiworks_leads/rules.py"],
    },
    {
      id: "phone",
      kind: "validation",
      label: "Direct-phone hygiene",
      shortLabel: "Phone check",
      purpose:
        "Distinguishes direct_business / mobile_business from company_switchboard; refuses a direct number identical to the switchboard.",
      inputs: ["Phone fields + switchboard"],
      outputs: ["Phone pass/fail evidence"],
      implementation: ["rules.py phone hygiene"],
      githubPaths: ["aiworks_leads/rules.py"],
    },
    {
      id: "identity",
      kind: "decision",
      label: "Cross-run identity",
      shortLabel: "lead_id",
      purpose:
        "lead_id = normalized name + company domain. Rejects prior deliveries; flags same-name/different-email collisions without merging.",
      inputs: ["Rule results", "SQLite history"],
      outputs: ["possible_duplicate_identity flags", "Accept/reject"],
      implementation: ["Identity collision safety"],
      githubPaths: ["aiworks_leads/store.py"],
    },
    {
      id: "store",
      kind: "database",
      label: "SQLite observation store",
      shortLabel: "SQLite",
      purpose: "Tracks delivered lead_ids and run state locally.",
      inputs: ["Accepted and flagged identities"],
      outputs: ["Updated observation DB"],
      implementation: ["Pure stdlib SQLite3"],
      githubPaths: ["aiworks_leads/store.py"],
    },
    {
      id: "export",
      kind: "output",
      label: "Immutable run folder",
      shortLabel: "Run export",
      purpose:
        "Writes accepted_leads.csv, research_only.csv, rejections.csv, and run_report.json.",
      inputs: ["Bucketed rows"],
      outputs: ["Timestamped run directory"],
      implementation: ["export.py"],
      githubPaths: ["aiworks_leads/export.py"],
      note: "Local CLI workflow; no direct CRM push.",
    },
  ],
  edges: [
    { id: "e1", source: "csv", target: "backup", animated: true },
    { id: "e2", source: "backup", target: "schema", animated: true },
    { id: "e3", source: "schema", target: "rules", animated: true },
    { id: "e4", source: "schema", target: "phone", animated: true },
    { id: "e5", source: "rules", target: "identity", animated: true },
    { id: "e6", source: "phone", target: "identity", animated: true },
    { id: "e7", source: "identity", target: "store", animated: true },
    { id: "e8", source: "identity", target: "export", animated: true },
  ],
};
