/**
 * The GTM knowledge map: 12 domains organized from business fundamentals to technical execution.
 *
 * Single source of truth for the standalone `/gtm-knowledge-map` page, the knowledge map section
 * on `/gtm`, the homepage teaser, the Markdown twin `/gtm-knowledge-map.md`, and `/gtm.md`.
 * Every domain carries its 01–12 number, title, one-line summary, topic chips, progressive phase,
 * and visual stage tone so light and dark themes stay consistent with the Editorial Ledger system.
 *
 * Connects to:
 * - Re-exported by src/content/index.ts.
 * - Rendered by src/components/gtm/GtmKnowledgeMap.tsx, src/components/home/GtmKnowledgeMapTeaser.tsx,
 *   src/pages/gtm/GtmKnowledgeMapPage.tsx, and src/pages/gtm/GtmPage.tsx.
 * - Markdown twins: `renderGtmKnowledgeMapBody` in src/lib/agent/markdown.ts and `renderGtmBody`
 *   in src/content/domains/gtm.ts.
 */

/** Canonical route for the standalone GTM knowledge map page. */
export const GTM_KNOWLEDGE_MAP_PATH = "/gtm-knowledge-map";

/** Visual accent tone matching `.gtm-stage--*` styles in src/index.css. */
export type GtmKnowledgeTone =
  | "business"
  | "discovery"
  | "intel"
  | "outbound"
  | "agents"
  | "measure";

/** Progressive phase grouping from business fundamentals to technical execution. */
export type GtmKnowledgePhaseId =
  | "fundamentals"
  | "pipeline"
  | "operations"
  | "execution";

/** Icon identifier mapped to a Lucide icon in GtmKnowledgeMap.tsx. */
export type GtmKnowledgeIconKey =
  | "compass"
  | "target"
  | "users"
  | "megaphone"
  | "sparkles"
  | "send"
  | "inbox"
  | "handshake"
  | "git-branch"
  | "cpu"
  | "heart-handshake"
  | "bar-chart";

/** Metadata for one progressive phase in the 12-domain GTM map. */
export interface GtmKnowledgePhase {
  id: GtmKnowledgePhaseId;
  label: string;
  range: string;
  description: string;
  tone: GtmKnowledgeTone;
}

/** One domain in the 12-domain GTM knowledge map. */
export interface GtmKnowledgeDomain {
  number: string;
  slug: string;
  title: string;
  summary: string;
  topics: readonly string[];
  phase: GtmKnowledgePhaseId;
  tone: GtmKnowledgeTone;
  icon: GtmKnowledgeIconKey;
}

/** Top-level metadata and progression copy for the GTM knowledge map. */
export const gtmKnowledgeMapMeta = {
  path: GTM_KNOWLEDGE_MAP_PATH,
  label: "GTM knowledge map",
  title: "The GTM knowledge map",
  subtitle: "12 domains you must understand",
  dek: "Organized from business fundamentals to technical execution.",
  description:
    "The GTM knowledge map: 12 domains you must understand, organized from business fundamentals to technical execution — from GTM strategy and ICP research to RevOps, GTM engineering, retention, and analytics.",
} as const;

/** Four progressive bands across the 12 domains. */
export const gtmKnowledgePhases: readonly GtmKnowledgePhase[] = [
  {
    id: "fundamentals",
    label: "Business & market foundations",
    range: "01–03",
    description: "How revenue models work, who you sell to, and why customers buy.",
    tone: "business",
  },
  {
    id: "pipeline",
    label: "Positioning & demand creation",
    range: "04–06",
    description: "Crafting differentiation, generating awareness, and starting outbound conversations.",
    tone: "outbound",
  },
  {
    id: "operations",
    label: "Conversion & revenue operations",
    range: "07–09",
    description: "Qualifying demand, moving deals through stages, and connecting CRM lifecycle systems.",
    tone: "discovery",
  },
  {
    id: "execution",
    label: "Engineering, retention & analytics",
    range: "10–12",
    description: "Automating GTM infrastructure, expanding customers, and measuring what works.",
    tone: "agents",
  },
];

/** The 12 GTM knowledge map domains, ordered 01 through 12. */
export const gtmKnowledgeDomains: readonly GtmKnowledgeDomain[] = [
  {
    number: "01",
    slug: "gtm-fundamentals",
    title: "GTM Fundamentals",
    summary: "How companies go to market and generate revenue.",
    topics: [
      "GTM strategy",
      "business models",
      "revenue models",
      "GTM motions",
      "PLG vs SLG vs hybrid",
      "B2B vs B2C",
    ],
    phase: "fundamentals",
    tone: "business",
    icon: "compass",
  },
  {
    number: "02",
    slug: "market-research-icp",
    title: "Market Research & ICP",
    summary: "Understanding who you sell to and why.",
    topics: [
      "TAM, SAM, SOM",
      "ICP",
      "buyer personas",
      "customer segmentation",
      "firmographics",
      "technographics",
      "industry research",
      "market sizing",
    ],
    phase: "fundamentals",
    tone: "business",
    icon: "target",
  },
  {
    number: "03",
    slug: "customer-research",
    title: "Customer Research",
    summary: "Understanding customer problems and buying behaviour.",
    topics: [
      "Jobs to Be Done",
      "customer pain points",
      "buying triggers",
      "customer interviews",
      "buying committees",
      "customer journey",
      "Voice of Customer",
    ],
    phase: "fundamentals",
    tone: "business",
    icon: "users",
  },
  {
    number: "04",
    slug: "positioning-messaging",
    title: "Positioning & Messaging",
    summary: "Explaining why someone should buy your product.",
    topics: [
      "Value proposition",
      "positioning",
      "differentiation",
      "messaging frameworks",
      "competitive intelligence",
      "offer creation",
      "copywriting",
    ],
    phase: "pipeline",
    tone: "outbound",
    icon: "megaphone",
  },
  {
    number: "05",
    slug: "demand-generation",
    title: "Demand Generation",
    summary: "Creating awareness and generating demand.",
    topics: [
      "Inbound marketing",
      "outbound marketing",
      "SEO",
      "content marketing",
      "paid acquisition",
      "social selling",
      "community-led growth",
      "lead magnets",
    ],
    phase: "pipeline",
    tone: "outbound",
    icon: "sparkles",
  },
  {
    number: "06",
    slug: "outbound-sales",
    title: "Outbound Sales",
    summary: "Turning prospects into conversations and opportunities.",
    topics: [
      "Prospecting",
      "list building",
      "cold email",
      "cold calling",
      "LinkedIn outreach",
      "sequencing",
      "personalization",
      "objection handling",
      "discovery calls",
    ],
    phase: "pipeline",
    tone: "outbound",
    icon: "send",
  },
  {
    number: "07",
    slug: "inbound-lead-management",
    title: "Inbound & Lead Management",
    summary: "Converting incoming interest into revenue.",
    topics: [
      "Lead capture",
      "lead scoring",
      "qualification",
      "MQL",
      "SQL",
      "PQL",
      "routing",
      "follow-ups",
      "speed-to-lead",
    ],
    phase: "operations",
    tone: "discovery",
    icon: "inbox",
  },
  {
    number: "08",
    slug: "sales-process-enablement",
    title: "Sales Process & Enablement",
    summary: "Moving opportunities through the buying process.",
    topics: [
      "Sales pipeline",
      "sales stages",
      "discovery",
      "demos",
      "proposals",
      "negotiation",
      "closing",
      "sales playbooks",
      "MEDDIC",
      "BANT",
      "SPIN",
    ],
    phase: "operations",
    tone: "discovery",
    icon: "handshake",
  },
  {
    number: "09",
    slug: "revenue-operations",
    title: "Revenue Operations",
    summary: "Connecting marketing, sales and customer success.",
    topics: [
      "CRM architecture",
      "lifecycle stages",
      "pipeline management",
      "territory management",
      "forecasting",
      "attribution",
      "reporting",
      "data governance",
    ],
    phase: "operations",
    tone: "intel",
    icon: "git-branch",
  },
  {
    number: "10",
    slug: "gtm-engineering-automation",
    title: "GTM Engineering & Automation",
    summary: "Building the infrastructure that makes GTM scalable.",
    topics: [
      "Clay",
      "Apollo",
      "HubSpot",
      "APIs",
      "webhooks",
      "enrichment",
      "waterfall enrichment",
      "scraping",
      "data normalization",
      "deduplication",
      "n8n",
      "Make",
      "AI agents",
    ],
    phase: "execution",
    tone: "agents",
    icon: "cpu",
  },
  {
    number: "11",
    slug: "customer-success-retention",
    title: "Customer Success & Retention",
    summary: "Growing revenue after the initial sale.",
    topics: [
      "Onboarding",
      "activation",
      "adoption",
      "churn",
      "retention",
      "renewals",
      "expansion revenue",
      "upselling",
      "cross-selling",
      "customer health scores",
    ],
    phase: "execution",
    tone: "intel",
    icon: "heart-handshake",
  },
  {
    number: "12",
    slug: "gtm-analytics-experimentation",
    title: "GTM Analytics & Experimentation",
    summary: "Measuring what works and improving it.",
    topics: [
      "Conversion rates",
      "CAC",
      "LTV",
      "ARR",
      "MRR",
      "ACV",
      "pipeline velocity",
      "win rate",
      "sales cycle",
      "ROI",
      "cohort analysis",
      "A/B testing",
    ],
    phase: "execution",
    tone: "measure",
    icon: "bar-chart",
  },
];

/** Renders the 12-domain GTM knowledge map as Markdown for `/gtm-knowledge-map.md` and `/gtm.md`. */
export function renderGtmKnowledgeMapBody(headingLevel: "##" | "###" = "##"): string {
  const domainHeading = headingLevel === "##" ? "###" : "####";
  const blocks = gtmKnowledgeDomains.map(
    (domain) =>
      `${domainHeading} ${domain.number}. ${domain.title}\n\n${domain.summary}\n\nTopics: ${domain.topics.join(", ")}.`,
  );

  return [
    `${gtmKnowledgeMapMeta.subtitle}. ${gtmKnowledgeMapMeta.dek}`,
    "",
    blocks.join("\n\n"),
  ].join("\n");
}
