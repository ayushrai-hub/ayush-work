/**
 * Barrel module that re-exports every content record, helper and type in src/content/.
 *
 * src/content is the single source of truth for public facts. Pages and
 * components import from here (as `../content` or `../../content`) instead of
 * hardcoding copy, so a change in a data module reaches the HTML pages, the
 * Markdown twins, llms.txt, search, the REST API and the MCP tools together.
 * Not every module's private constants are re-exported (for example
 * `productCategoryOrder` and `projectCategoryOrder`).
 *
 * Connects to:
 * - Pages in src/pages/ and components in src/components/site and
 *   src/components/editorial.
 * - Agent surfaces: src/lib/agent/markdown.ts (Markdown twins, llms.txt,
 *   llms-full.txt), src/lib/agent/search.ts (search API, MCP and WebMCP
 *   search), src/lib/agent/projectsQuery.ts (REST API and MCP project tools),
 *   plus openapi.ts, validate.ts, mcpCard.ts, apiCatalog.ts and apiError.ts.
 * - src/lib/publicRoutes.ts, src/lib/canonical.ts and
 *   src/components/editorial/UpdatedMeta.tsx import individual modules
 *   directly rather than through this barrel.
 * - Re-exports all of types.ts plus `PolicySection` from policies.ts.
 */

export * from "./core/types";

export { siteMeta, formatUpdated, pageUpdatedAt } from "./core/siteMeta";
export { person } from "./core/person";
export { now } from "./portfolio/now";
export { work, selectedWork, getWorkBySlug } from "./portfolio/work";
export { relatedRecordLinks } from "./core/relatedRecords";
export type { RelatedRecordLink } from "./core/relatedRecords";
export {
  products,
  getProductBySlug,
  featuredProducts,
  otherProductsByCategory,
  productCategoryLabels,
  productStageLabels,
} from "./portfolio/products";
export {
  projects,
  activeProjects,
  archivedProjects,
  getProjectBySlug,
  projectsByCategory,
  projectCategoryLabels,
  projectTypeLabels,
} from "./portfolio/projects";
export {
  research,
  researchAwardsNeedsConfirmation,
  researchFundingNeedsConfirmation,
  getResearchBySlug,
} from "./portfolio/research";
export { experience } from "./portfolio/experience";
export { practice } from "./core/practice";
export { education } from "./portfolio/education";
export { leadership, leadershipNeedsConfirmation } from "./portfolio/leadership";
export {
  recognition,
  featuredRecognition,
  archivedRecognition,
} from "./portfolio/recognition";
export { ideas } from "./portfolio/ideas";
export { principles } from "./portfolio/principles";
export { timeline } from "./portfolio/timeline";
export { writing, onSiteWriting } from "./portfolio/writing";
export { notes } from "./portfolio/notes";
export { uses } from "./portfolio/uses";
export {
  elsewhere,
  elsewhereProfiles,
  primaryElsewhere,
  archivedElsewhere,
} from "./portfolio/elsewhere";
export { archive } from "./portfolio/archive";
export { capabilities } from "./core/capabilities";
export {
  domains,
  childDomains,
  domainSkillStatusLabels,
  evidenceLevelLabels,
  getDomainByPath,
  homeDomains,
  renderDomainBody,
} from "./domains/domains";
export {
  aiEngineeringHome,
  aiEngineeringAbout,
  aiEngineeringNav,
  aiEngineeringUtilityNav,
  aiEngStats,
  aiEngDomainCards,
  aiEngProjects,
  aiEngMoreProjects,
  aiEngPowLabs,
  aiEngExperience,
  aiEngSkills,
  aiEngSkillDepthLabels,
  aiEngWorkflow,
  aiEngToolGroups,
} from "./domains/aiEngineeringHome";
export type {
  AiEngStat,
  AiEngDomainCard,
  AiEngProjectCard,
  AiEngSkillRow,
} from "./domains/aiEngineeringHome";
export {
  aiEngineeringExperience,
  aiExpEducation,
  openaiRlhfShowcaseCard,
  renderAiEngineeringExperienceBody,
} from "./domains/aiEngineeringExperience";
export type {
  AiExpHighlight,
  AiExpRole,
  AiExpThemeCard,
  AiExpCapabilityGroup,
} from "./domains/aiEngineeringExperience";
export type {
  DomainAgentAccess,
  DomainBenchmarkRow,
  DomainJourney,
  DomainLink,
  DomainRecord,
  DomainSection,
  DomainSkillRow,
  DomainSolution,
  DomainStat,
  DomainWalkthrough,
  EvidenceLevel,
} from "./domains/domains";
export {
  gtmPortfolio,
  gtmEvidenceLabels,
  gtmSkillLevelLabels,
  gtmProofs,
  gtmReadingProgress,
  loomEmbedUrl,
  videoEmbedUrl,
  renderGtmBody,
} from "./domains/gtm";
export {
  GTM_KNOWLEDGE_MAP_PATH,
  gtmKnowledgeMapMeta,
  gtmKnowledgePhases,
  gtmKnowledgeDomains,
  renderGtmKnowledgeMapBody,
} from "./domains/gtmKnowledgeMap";
export type {
  GtmKnowledgeTone,
  GtmKnowledgePhaseId,
  GtmKnowledgeIconKey,
  GtmKnowledgePhase,
  GtmKnowledgeDomain,
} from "./domains/gtmKnowledgeMap";
export {
  homeGtm,
  toolLogoUrl,
  homeFeaturedProofs,
  getLoomSlot,
} from "./domains/homeGtm";
export type {
  GtmWorkflowStage,
  GtmToolItem,
  GtmToolGroup,
  GtmCapabilityGroup,
  LoomSlot,
  FeaturedProjectImage,
  FeaturedProjectMeta,
  FeaturedProjectCard,
} from "./domains/homeGtm";
export {
  getWorkflowBySlug,
  workflowDocuments,
  workflowSlugs,
  revenuerolesWorkflow,
} from "./workflows/revenuerolesWorkflow";
export type {
  WorkflowDocument,
  WorkflowStageNode,
  WorkflowStageEdge,
  WorkflowNodeKind,
} from "./workflows/types";
export {
  powPages,
  powMenu,
  POW_PATH,
  powIndexTitle,
  powIndexDescription,
  renderPowIndexBody,
} from "./pow/powPages";
export type { PowPageLink, PowMenuLink } from "./pow/powPages";
export {
  engineeringDomains,
  powMicrositeDomains,
  getDomainByPathname,
  domainSwitcherLinks,
} from "./domains/engineeringDomains";
export type {
  EngineeringDomain,
  DomainNavItem,
  DomainLayoutKind,
} from "./domains/engineeringDomains";
export {
  domainPortfolios,
  getDomainPortfolio,
  renderDomainPortfolioMarkdown,
} from "./domains/domainPortfolios";
export type {
  DomainPortfolio,
  DomainProjectEntry,
  DomainCardEntry,
} from "./domains/domainPortfolios";
export {
  fromDomainProject,
  fromFeaturedProof,
  fromAiEngProject,
  fromProduct,
  fromProject,
  fromGtmProof,
  resolveWorkflowSlug,
  toneForIndex,
} from "./core/universalProject";
export type { UniversalProjectCard } from "./core/universalProject";
export {
  foundingEngineer,
  foundingCases,
  renderFoundingEngineerBody,
} from "./pow/foundingEngineer";
export {
  CLOUD_ENGINEER_PATH,
  cloudEngineerDescription,
  cloudPrinciples,
  cloudSections,
  cloudCaseStudies,
  cloudRoadmap,
  renderCloudEngineerBody,
} from "./pow/cloudEngineerPow";
export type { CloudEvidence } from "./pow/cloudEngineerPow";
export {
  DEVOPS_PATH,
  devopsDescription,
  devopsPow,
  devopsPrinciples,
  devopsSections,
  devopsLimits,
  deliveryFindings,
  renderDevopsBody,
} from "./pow/devopsPow";
export {
  PRODUCT_MANAGEMENT_PATH,
  productManagementDescription,
  renderProductManagementBody,
} from "./pow/productManagementPow";
export {
  AGENTIC_PATH,
  agenticPow,
  agenticPowDescription,
  agenticThesis,
  agenticLoop,
  agenticNodes,
  agenticDecisions,
  agenticSafeguards,
  agenticRoadmap,
  agenticRelatedWork,
  renderAgenticPowBody,
} from "./pow/agenticPow";
export {
  ML_ENGINEER_PATH,
  ML_HEADLINE,
  mlEngineerDescription,
  renderMlEngineerBody,
} from "./pow/mlEngineerPow";
export {
  AI_RESEARCH_PATH,
  aiResearchDescription,
  aiResearchTitle,
  renderAiResearchBody,
} from "./pow/aiResearchPow";
export {
  AI_DATA_SCIENTIST_PATH,
  aiDataScientistCases,
  aiDataScientistDescription,
  aiDataScientistProfiles,
  renderAiDataScientistBody,
} from "./pow/aiDataScientist";
export {
  benchmarkPage,
  benchmarkPrinciples,
  benchmarkPriorWork,
  benchmarkSpec,
  benchmarkStages,
  benchmarkTasks,
  auditFixtureTasks,
  demonstrationRun,
  renderBenchmarkBody,
} from "./pow/benchmarkEngineering";
export type {
  GtmAgentWorkflow,
  GtmCapabilityRow,
  GtmEvidence,
  GtmLayer,
  GtmPortfolio,
  GtmProof,
  GtmResource,
  GtmResourceGroup,
  GtmMotionRow,
  GtmSkill,
  GtmSkillGroup,
  GtmSkillLevel,
  GtmSkillStackRow,
  GtmStudyTopic,
  GtmThesisPillar,
} from "./domains/gtm";
export {
  FDE_PATH,
  FDE_RELAY_PATH,
  accountScore,
  fdeAccounts,
  fdeDecisions,
  fdeEvidenceLabels,
  fdeFailures,
  fdeLayers,
  fdePhaseStatusLabels,
  fdePortfolio,
  fdePow,
  fdePrinciples,
  fdeProblemSteps,
  fdeProcess,
  fdeProofs,
  fdeRelatedWork,
  fdeRoadmap,
  fdeSections,
  fdeShellViews,
  fdeSources,
  fdeStageKindLabels,
  fdeStages,
  renderFdeBody,
  renderFdeRelayBody,
} from "./pow/fde";
export type {
  FdeAccount,
  FdeDecision,
  FdeEvidence,
  FdeFailure,
  FdeLayer,
  FdePhaseStatus,
  FdePortfolioProject,
  FdePrinciple,
  FdeProblemStep,
  FdeProcessStep,
  FdeProofEvidence,
  FdeProofLink,
  FdeRelatedWork,
  FdeRoadmapPhase,
  FdeSection,
  FdeShellViewId,
  FdeSignal,
  FdeSoftSkillRow,
  FdeStage,
  FdeStageKind,
  FdeTechSkillRow,
  ResolvedFdeProject,
} from "./pow/fde";
export {
  REVOPS_PATH,
  REVOPS_TITLE,
  REVOPS_DESCRIPTION,
  renderRevopsBody,
} from "./pow/revopsPow";
export { privacySections, contactSections } from "./core/policies";
export type { PolicySection } from "./core/policies";
export { recordVisuals, getRecordVisuals } from "./core/visuals";
export type { VisualArtifact, RecordVisuals } from "./core/visuals";
export {
  HOW_I_WORK_PATH,
  howIWork,
  renderHowIWorkBody,
} from "./portfolio/howIWork";
export type {
  LearningStep,
  LiveWorkVideo,
  ReadingHabit,
  WorkingTrait,
} from "./portfolio/howIWork";
export { searchIndex, buildSearchIndex } from "./core/searchIndex";
