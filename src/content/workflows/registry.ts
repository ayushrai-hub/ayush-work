/**
 * Registry of interactive workflows keyed by site slug.
 *
 * Every product and project slug on /products and /projects is registered.
 * Stages stay limited to verified public content — planned features are notes, not nodes.
 *
 * Connects to:
 * - WorkflowExploreButton / getWorkflowBySlug
 * - definitions/* modules
 */
import type { WorkflowDocument } from "./types";
import { jobIntelligencePipelineWorkflow } from "./definitions/jobIntelligencePipeline";
import { revenuerolesWorkflow } from "./definitions/revenueroles";
import { gtmStratoWorkflow } from "./definitions/gtmStrato";
import { revenueIntelligenceEngineWorkflow } from "./definitions/revenueIntelligenceEngine";
import { relationshipIntelligenceEngineWorkflow } from "./definitions/relationshipIntelligenceEngine";
import { aiworksLeadsWorkflow } from "./definitions/aiworksLeads";
import { spiderwebWorkflow } from "./definitions/spiderweb";
import { mailuWorkflow } from "./definitions/mailu";
import { medvoiceWorkflow } from "./definitions/medvoice";
import { theOpenFrameworkWorkflow } from "./definitions/theOpenFramework";
import { agenyraWorkflow } from "./definitions/agenyra";
import { overlayTextBoxWorkflow } from "./definitions/overlayTextBox";
import { personalPortfolioWorkflow } from "./definitions/personalPortfolio";
import { ayushmushroomsWorkflow } from "./definitions/ayushmushrooms";
import { expertOWorkflow } from "./definitions/expertO";
import { shikshaMitraWorkflow } from "./definitions/shikshaMitra";
import { ihaByHimaniWorkflow } from "./definitions/ihaByHimani";
import { prafulHWorkflow } from "./definitions/prafulH";
import { mylifeosWorkflow } from "./definitions/mylifeos";
import { superSiteArchiveWorkflow } from "./definitions/superSiteArchive";
import { notionPortfolioArchiveWorkflow } from "./definitions/notionPortfolioArchive";

/** All registered workflow documents. */
export const workflowDocuments: readonly WorkflowDocument[] = [
  jobIntelligencePipelineWorkflow,
  revenuerolesWorkflow,
  gtmStratoWorkflow,
  revenueIntelligenceEngineWorkflow,
  relationshipIntelligenceEngineWorkflow,
  aiworksLeadsWorkflow,
  spiderwebWorkflow,
  mailuWorkflow,
  medvoiceWorkflow,
  theOpenFrameworkWorkflow,
  agenyraWorkflow,
  overlayTextBoxWorkflow,
  personalPortfolioWorkflow,
  ayushmushroomsWorkflow,
  expertOWorkflow,
  shikshaMitraWorkflow,
  ihaByHimaniWorkflow,
  prafulHWorkflow,
  mylifeosWorkflow,
  superSiteArchiveWorkflow,
  notionPortfolioArchiveWorkflow,
] as const;

const bySlug = new Map(workflowDocuments.map((doc) => [doc.productSlug, doc]));

/** Look up a workflow by product / project / work slug. */
export function getWorkflowBySlug(slug: string): WorkflowDocument | undefined {
  return bySlug.get(slug);
}

/** Slugs that expose the Explore system workflow control. */
export function workflowSlugs(): readonly string[] {
  return workflowDocuments.map((doc) => doc.productSlug);
}
