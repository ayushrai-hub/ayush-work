/**
 * Current focus for the /now page: what Ayush is working on, researching, learning, thinking about, reading and prioritizing.
 *
 * One `now` object with a date and six string lists. Update the date and the
 * bullets as reality changes. TODO comments mark bullets whose specifics
 * (papers, courses, reading list) are not yet confirmed.
 *
 * Connects to:
 * - NowPage renders every list; HomePage shows the first three `workingOn`
 *   items and the `lastUpdated` date; SiteFooter shows `lastUpdated`.
 * - Markdown twins: /now.md (all lists) and /index.md (first three
 *   `workingOn` items), also included in llms-full.txt.
 * - Uses `NowStatus` from types.ts.
 */
import type { NowStatus } from "../core/types";

/**
 * The current /now record. `lastUpdated` is the date shown as "Now section
 * updated"; the /now page's own Updated label comes from
 * `pageUpdatedAt("now")` in siteMeta.ts, which is maintained separately.
 */
export const now: NowStatus = {
  lastUpdated: "2026-12-14",
  workingOn: [
    "GTM engineering and revenue data systems: GTM-Strato (ICP Finder with deterministic 100-point fit scoring and Apollo/Sales Nav/Clay filters), AIworks lead qualification CLI, RevenueRoles, the Revenue Intelligence Engine, and the job intelligence and lead-generation pipeline",
    "Contract evaluation through Outlier: code, STEM, and dataset review for frontier-lab programs",
    "MedVoice: voice-assisted pharma wholesale billing. Speech proposes a line. Rules decide the medicine, the GST in paise, and whether the invoice posts",
    "AGENYRA: structured product data before any agent placement. The Open Framework: a civil-society coordination prototype",
  ],
  researching: [
    "Where deterministic rules must bound language models in revenue pipelines: separating scraped website facts from model hypotheses and keeping numerical scoring out of LLM prompts",
    "Cost-controlled enrichment waterfalls across public sources, Clay HTTP API columns, Apollo enrichment endpoints, and idempotent HubSpot CRM upserts",
    "Practical evaluation rubrics for code-oriented and tool-calling LLM outputs",
  ],
  learning: [
    "Clay waterfall design, credit accounting, and the boundary between spreadsheet orchestration and a typed Python/TypeScript backend",
    "HubSpot CRM object associations, domain-keyed deduplication, and conflict resolution between enrichment feeds and system-of-record fields",
    "CAN-SPAM, Google sender authentication guidelines, suppression lists, and why autonomous outbound without a human approval gate fails",
  ],
  thinking: [
    "Precision GTM: replacing high-volume sequence spam with evidence-backed account selection, field-level provenance, and transparent scoring",
    "An agent is a controller with state, tool schemas, and a person who approves the write. A prompt loop is not that.",
    "Keeping public engineering claims verifiable: every project states whether it is live, runs locally, or runs on synthetic demo data",
  ],
  reading: [
    "Clay GTM engineering infrastructure docs, waterfall mechanics, and HTTP API integration guides",
    "Apollo People Enrichment & Rate Limit specifications and HubSpot CRM v3 association docs",
    "DPDP-aligned consent, audit-trail design, and evaluation methodology notes",
  ],
  priorities: [
    "Ship verifiable GTM and revenue-engineering systems with test suites, provenance, and explicit boundaries",
    "Wire live enrichment (Apollo) and CRM sandbox sync (HubSpot) behind existing provider adapters while keeping synthetic mode runnable without keys",
    "Keep every page, Markdown twin, API endpoint, and MCP tool synchronized from one typed content source",
  ],
};
