/**
 * RevenueRoles DECV workflow — verified against portfolio SSOT and the public monorepo.
 *
 * Connects to: workflows/registry.ts
 */
import type { WorkflowDocument } from "../types";

const REPO = "https://github.com/ayushrai-hub/RevenueRoles";

/** Discover → extract → classify → verify → dedupe → publish. */
export const revenuerolesWorkflow: WorkflowDocument = {
  id: "revenueroles-decv",
  title: "RevenueRoles system workflow",
  subtitle:
    "DECV job pipeline: discover ATS postings, normalize, classify by work described, verify, deduplicate, and publish.",
  productSlug: "revenueroles",
  githubUrl: REPO,
  liveUrl: "https://revenueroles.in",
  positions: {
    greenhouse: { x: 0, y: 0 },
    lever: { x: 0, y: 100 },
    ashby: { x: 0, y: 200 },
    remoteok: { x: 0, y: 300 },
    discovery: { x: 260, y: 140 },
    normalize: { x: 520, y: 140 },
    extract: { x: 780, y: 40 },
    classify: { x: 780, y: 160 },
    verify: { x: 1040, y: 100 },
    dedupe: { x: 1300, y: 100 },
    supabase: { x: 1560, y: 100 },
    frontend: { x: 1820, y: 100 },
  },
  nodes: [
    {
      id: "greenhouse",
      kind: "source",
      label: "Greenhouse",
      shortLabel: "Greenhouse",
      purpose: "Employer ATS connector for configured Greenhouse boards.",
      inputs: ["Configured Greenhouse board tokens / company rows"],
      outputs: ["Raw discovered job payloads"],
      implementation: ["TypeScript connector with recorded fixture tests"],
      githubPaths: [
        "apps/api/lib/sources/greenhouse.ts",
        "apps/api/lib/sources/__fixtures__/greenhouse_stripe.json",
      ],
    },
    {
      id: "lever",
      kind: "source",
      label: "Lever",
      shortLabel: "Lever",
      purpose: "Employer ATS connector for Lever career boards.",
      inputs: ["Configured Lever company boards"],
      outputs: ["Raw discovered job payloads"],
      implementation: ["TypeScript connector with fixture coverage"],
      githubPaths: [
        "apps/api/lib/sources/lever.ts",
        "apps/api/lib/sources/__fixtures__/lever_ramp.json",
      ],
    },
    {
      id: "ashby",
      kind: "source",
      label: "Ashby",
      shortLabel: "Ashby",
      purpose: "Employer ATS connector for Ashby job boards.",
      inputs: ["Configured Ashby company boards"],
      outputs: ["Raw discovered job payloads"],
      implementation: ["TypeScript connector with fixture coverage"],
      githubPaths: [
        "apps/api/lib/sources/ashby.ts",
        "apps/api/lib/sources/__fixtures__/ashby_linear.json",
      ],
    },
    {
      id: "remoteok",
      kind: "source",
      label: "RemoteOK",
      shortLabel: "RemoteOK",
      purpose:
        "Public aggregator source. Dedup must not let aggregator rows overwrite the employer apply URL.",
      inputs: ["RemoteOK public feed"],
      outputs: ["Raw discovered job payloads"],
      implementation: ["TypeScript connector with fixture coverage"],
      githubPaths: [
        "apps/api/lib/sources/remoteok.ts",
        "apps/api/lib/sources/__fixtures__/remoteok.json",
      ],
    },
    {
      id: "discovery",
      kind: "process",
      label: "Scheduled discovery",
      shortLabel: "Discovery",
      purpose:
        "runAtsDiscovery iterates enabled companies and RemoteOK, acquires an overlap lock, fetches per source, and upserts jobs.",
      inputs: ["ATS connectors", "Company source configuration"],
      outputs: ["Upserted jobs", "raw_source_records", "discovery_run_locks"],
      implementation: [
        "Inngest cron when synced",
        "Vercel daily fallback → /api/discovery/run",
        "CLI apps/api/scripts/run-discovery.ts",
      ],
      githubPaths: [
        "apps/api/lib/sources/discovery-runner.ts",
        "apps/api/lib/inngest/client.ts",
        "docs/architecture/JOB_PIPELINE_ARCHITECTURE.md",
      ],
    },
    {
      id: "normalize",
      kind: "process",
      label: "Normalize & upsert",
      shortLabel: "Normalize",
      purpose: "Transforms ATS payloads into one posting schema before DECV.",
      inputs: ["RawDiscoveredJob payloads"],
      outputs: ["Normalized job rows"],
      implementation: ["normalizeJobPosting transformers", "upsertJobFromSource"],
      githubPaths: [
        "apps/api/lib/sources/transformers.ts",
        "apps/api/lib/sources/db.ts",
      ],
    },
    {
      id: "extract",
      kind: "process",
      label: "Extract fields",
      shortLabel: "Extract",
      purpose: "Pulls compensation, location, remote status, and application destination.",
      inputs: ["Normalized job row", "Optional raw source payload"],
      outputs: ["Extracted compensation and location fields"],
      implementation: ["DECV extract inside processJobThroughDECV"],
      githubPaths: [
        "apps/api/lib/sources/processor.ts",
        "services/ai-pipeline/src/decv/extraction.py",
      ],
    },
    {
      id: "classify",
      kind: "process",
      label: "Classify role family",
      shortLabel: "Classify",
      purpose:
        "Maps postings into the revenue-technical taxonomy from title terms plus responsibility and stack context.",
      inputs: ["Title", "Description / context terms"],
      outputs: ["role_taxonomy_tag", "classification_confidence", "needs_review"],
      implementation: [
        "Deterministic taxonomy rules",
        "Requires title-term evidence (not JD-only)",
      ],
      githubPaths: [
        "apps/api/lib/sources/processor.ts",
        "services/ai-pipeline/src/decv/classification.py",
      ],
      note:
        "Browse-path DECV runs in the Next.js API processor. The Python worker hosts the same DECV contract.",
    },
    {
      id: "verify",
      kind: "validation",
      label: "Verify publishability",
      shortLabel: "Verify",
      purpose:
        "Rule-based source audit decides active / needs_review / rejected from apply URL health and eligibility.",
      inputs: ["Classified job", "Application URL", "Source timestamps"],
      outputs: ["verification_status", "review_status"],
      implementation: ["method: rule_based_source_audit"],
      githubPaths: [
        "apps/api/lib/sources/processor.ts",
        "apps/api/lib/sources/application-url.ts",
      ],
    },
    {
      id: "dedupe",
      kind: "decision",
      label: "Deduplicate",
      shortLabel: "Dedupe",
      purpose:
        "Conservative entity resolution across ATS and aggregator copies. Never drops the canonical employer apply URL.",
      inputs: ["Verified job candidates"],
      outputs: ["canonical_job_id linkage"],
      implementation: ["Match on application_url or company + title + location"],
      githubPaths: [
        "apps/api/lib/sources/processor.ts",
        "services/ai-pipeline/src/decv/deduplication.py",
      ],
    },
    {
      id: "supabase",
      kind: "database",
      label: "Supabase Postgres",
      shortLabel: "Postgres",
      purpose: "Persists jobs, raw snapshots, discovery locks, and facets with RLS and pgvector.",
      inputs: ["Service-role writes from discovery and DECV"],
      outputs: ["RLS-scoped web reads", "Service-role API reads"],
      implementation: ["supabase/migrations", "pgvector extension"],
      githubPaths: ["supabase/migrations/"],
    },
    {
      id: "frontend",
      kind: "output",
      label: "Next.js listings",
      shortLabel: "Listings UI",
      purpose:
        "Public job surface at revenueroles.in with search and taxonomy / location / source / salary filters.",
      inputs: ["Published jobs via SSR RLS and GET /api/jobs"],
      outputs: ["Filterable verified listings", "Direct ATS application links"],
      implementation: ["apps/web job filters and query helpers"],
      githubPaths: [
        "apps/web/modules/jobs/lib/job-filters.ts",
        "apps/web/modules/jobs/lib/job-query.ts",
      ],
      note: "Saved jobs / applications remain incomplete on the product maturity record.",
    },
  ],
  edges: [
    { id: "e-gh-disc", source: "greenhouse", target: "discovery", label: "fetch", animated: true },
    { id: "e-lv-disc", source: "lever", target: "discovery", label: "fetch", animated: true },
    { id: "e-as-disc", source: "ashby", target: "discovery", label: "fetch", animated: true },
    { id: "e-ro-disc", source: "remoteok", target: "discovery", label: "fetch", animated: true },
    { id: "e-disc-norm", source: "discovery", target: "normalize", label: "upsert", animated: true },
    { id: "e-norm-ext", source: "normalize", target: "extract", label: "DECV", animated: true },
    { id: "e-ext-cls", source: "extract", target: "classify", animated: true },
    { id: "e-cls-ver", source: "classify", target: "verify", animated: true },
    { id: "e-ver-ded", source: "verify", target: "dedupe", label: "eligible", animated: true },
    { id: "e-ded-db", source: "dedupe", target: "supabase", label: "write", animated: true },
    { id: "e-db-ui", source: "supabase", target: "frontend", label: "RLS / API", animated: true },
  ],
};
